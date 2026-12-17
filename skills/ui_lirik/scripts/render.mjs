#!/usr/bin/env node
// Deterministic 1080x1080 lyric-video renderer for the ui_lirik skill.
// Drives headless Chrome over CDP (Node built-in WebSocket, no npm deps),
// calls window.setTime(t) per frame, pipes JPEG frames into ffmpeg.
//
// Full render:
//   node render.mjs --html index.html --duration 30 --fps 60 --workers 4 \
//     --audio song.mp3 --out ui-lirik.mp4
// Preview grid (one frame per scene):
//   node render.mjs --html index.html --preview preview.png \
//     --preview-times 2,6,10,14,18,22,26,29
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) args[a.slice(2)] = process.argv[++i];
}
const htmlPath = resolve(args.html || 'index.html');
const fps = Number(args.fps || 60);
const duration = Number(args.duration || 0);
const workers = Math.max(1, Number(args.workers || 4));
const chromeBin = args.chrome || [
  join(process.env.HOME, 'workspace/nodriver-test/chrome-linux64/chrome'),
  '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
].find(p => existsSync(p));
if (!chromeBin) { console.error('No Chrome binary found. Pass --chrome <path>.'); process.exit(1); }
if (!existsSync(htmlPath)) { console.error(`HTML not found: ${htmlPath}`); process.exit(1); }

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function cleanup(proc, profile) {
  proc.kill();
  await Promise.race([new Promise(r => proc.once('close', r)), sleep(3000)]);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }); } catch {}
}

class CDP {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pending = new Map();
    ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: res, reject: rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { resolve: res, reject: rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
}

async function launchPage() {
  const profile = mkdtempSync(join(tmpdir(), 'ui-lirik-chrome-'));
  const proc = spawn(chromeBin, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1', '--window-size=1080,1080',
    '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'ignore'] });
  let port = null;
  for (let i = 0; i < 100 && !port; i++) {
    await sleep(100);
    const f = join(profile, 'DevToolsActivePort');
    if (existsSync(f)) port = readFileSync(f, 'utf8').split('\n')[0].trim();
  }
  if (!port) { proc.kill(); throw new Error('Chrome DevTools port never appeared'); }
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res); ws.addEventListener('error', rej); });
  const cdp = new CDP(ws);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride',
    { width: 1080, height: 1080, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Page.navigate', { url: pathToFileURL(htmlPath).href });
  for (let i = 0; i < 100; i++) {
    const r = await cdp.send('Runtime.evaluate',
      { expression: 'document.readyState + ":" + typeof window.setTime', returnByValue: true });
    if (r.result.value === 'complete:function') break;
    if (i === 99) throw new Error('Page never exposed window.setTime(t)');
    await sleep(100);
  }
  return { cdp, proc, profile };
}

async function captureAt(cdp, t, format) {
  await cdp.send('Runtime.evaluate', {
    expression: `window.setTime(${t}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`,
    awaitPromise: true,
  });
  const shot = await cdp.send('Page.captureScreenshot',
    { format, quality: format === 'jpeg' ? 94 : undefined, captureBeyondViewport: false, fromSurface: true });
  return Buffer.from(shot.data, 'base64');
}

function run(cmd, cmdArgs, stdinProc = null) {
  return new Promise((res, rej) => {
    const p = spawn(cmd, cmdArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
    p.on('error', rej);
    p.on('close', code => code === 0 ? res() : rej(new Error(`${cmd} exited ${code}`)));
    if (stdinProc) stdinProc(p); else p.stdin.end();
  });
}

async function renderChunk(startFrame, endFrame, segPath) {
  const { cdp, proc, profile } = await launchPage();
  try {
    await run('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(fps),
      '-i', '-', '-an', '-vf', 'scale=in_range=full:out_range=limited,format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '16',
      '-pix_fmt', 'yuv420p', '-r', String(fps), segPath], async ff => {
      for (let f = startFrame; f < endFrame; f++) {
        const buf = await captureAt(cdp, f / fps, 'jpeg');
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      }
      ff.stdin.end();
    });
  } finally { await cleanup(proc, profile); }
}

async function preview() {
  const times = (args['preview-times'] || '').split(',').map(Number).filter(n => !Number.isNaN(n));
  if (!times.length) { console.error('--preview needs --preview-times t1,t2,...'); process.exit(1); }
  const out = resolve(args.preview);
  const dir = mkdtempSync(join(tmpdir(), 'ui-lirik-preview-'));
  const { cdp, proc, profile } = await launchPage();
  try {
    for (let i = 0; i < times.length; i++) {
      writeFileSync(join(dir, `frame-${String(i).padStart(2, '0')}.png`),
        await captureAt(cdp, times[i], 'png'));
    }
  } finally { await cleanup(proc, profile); }
  const cols = Math.min(4, times.length);
  const rows = Math.ceil(times.length / cols);
  await run('ffmpeg', ['-y', '-v', 'error', '-i', join(dir, 'frame-%02d.png'),
    '-filter_complex', `scale=540:540,tile=${cols}x${rows}:margin=8:padding=8`,
    '-frames:v', '1', out]);
  rmSync(dir, { recursive: true, force: true });
  console.log(`Preview grid (${times.length} frames, ${cols}x${rows}): ${out}`);
}

async function render() {
  if (!duration) { console.error('--duration <seconds> is required for a full render'); process.exit(1); }
  const out = resolve(args.out || 'ui-lirik.mp4');
  const totalFrames = Math.round(fps * duration);
  const dir = mkdtempSync(join(tmpdir(), 'ui-lirik-render-'));
  const chunks = [];
  const per = Math.ceil(totalFrames / workers);
  for (let w = 0; w < workers; w++) {
    const start = w * per, end = Math.min(totalFrames, start + per);
    if (start < end) chunks.push({ start, end, seg: join(dir, `seg-${w}.mp4`) });
  }
  console.log(`Rendering ${totalFrames} frames (${duration}s @ ${fps}fps) with ${chunks.length} workers...`);
  await Promise.all(chunks.map(c => renderChunk(c.start, c.end, c.seg)));
  const listFile = join(dir, 'concat.txt');
  writeFileSync(listFile, chunks.map(c => `file '${c.seg}'`).join('\n'));
  const silent = join(dir, 'silent.mp4');
  await run('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listFile,
    '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-pix_fmt', 'yuv420p', silent]);
  if (args.audio) {
    const fadeStart = Math.max(0, duration - 1.5).toFixed(3);
    await run('ffmpeg', ['-y', '-v', 'error', '-i', silent, '-i', resolve(args.audio), '-t', String(duration),
      '-filter_complex', `[1:a]afade=t=out:st=${fadeStart}:d=1.5[a]`,
      '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
      '-movflags', '+faststart', out]);
  } else {
    await run('ffmpeg', ['-y', '-v', 'error', '-i', silent, '-c', 'copy', '-movflags', '+faststart', out]);
  }
  rmSync(dir, { recursive: true, force: true });
  console.log(`Done: ${out}`);
}

(args.preview ? preview() : render()).catch(e => { console.error(e.message); process.exit(1); });
