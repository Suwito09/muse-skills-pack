# UI Edit Lyric Video

Create smooth 1:1 app interface lyric videos at 1080x1080 and 60 FPS, synced to a user provided audio track, with full screen 2D cinematic camera motion, non choppy kinetic typography, and a diegetic text watermark woven cleanly into each app UI. Deliver the finished MP4 in chat as an attachment.

## When to use

- Use this skill when the user uploads an audio track and lyrics for a UI Edit or App Interface lyric video.

- Use this skill when the user asks for a lyric video across modern or retro app screens such as Maps, Spotify, Settings, Chat, X, a video editor, WordPad or Apple Music.

- Use this skill when the user references `ui-lirik`, `ui-edit-lyric`, "animasi lirik UI", "gaya V6" or "versi 6".

## Set up the workspace and check the tools

- Work in `~/workspace/ui-lirik/<project>/` and keep the HTML, assets, preview grid and final MP4 there so a later turn can revise the same project.

- Check the render tools at the start of every session with `muse.exec`, because the Muse VM can be replaced and installs outside `~/workspace/` do not survive. Confirm `ffmpeg`, `ffprobe`, `node` and a Chrome binary before promising a render.

- Prefer the Chrome for Testing binary at `~/workspace/nodriver-test/chrome-linux64/chrome` when it exists. Fall back to a system Chromium or Chrome, or download Chrome for Testing into `~/workspace/` when none exists.

- Render with the bundled helper at `~/workspace/custom-skills/ui_lirik/scripts/render.mjs`. It drives headless Chrome over CDP with the Node built in WebSocket client, so it needs no npm install.

- Keep the page fully self contained. Use local system fonts such as Noto Sans and relative `assets/...` paths for images, and load nothing from a CDN, so rendering stays deterministic and works without network access.

## Gather inputs and sync timing

- Read the uploaded audio duration and energy or beat profile with `ffprobe` plus `ffmpeg` decoding to WAV and Python `scipy.signal` or `numpy` for onset and energy analysis. The `pydub` package is not installed in this environment, so do not depend on it.

- Honor a user specified clip duration or fade out point exactly, for example a 30 second clip.

- Use the user provided lyrics verbatim and never invent or alter words. Split the lyrics into 6 to 8 short phrases of about 3 to 4.5 seconds each, aligned to vocal entrances.

- Ask for the raw lyric lines before building when the user did not provide lyrics, so spelling and punctuation stay exact.

- Use the diegetic text watermark `Azumi Zen` by default, unless the user explicitly requests different watermark text or uploads a logo image to pair with it.

## Design the 8 scene app UI sequence

- Build one self contained HTML, CSS, SVG and JS file at a 1080x1080 canvas size, driven by a deterministic `window.setTime(t)` function. Use no `requestAnimationFrame` driven animation and no CSS transitions for scene motion, so frame capture is 100 percent deterministic.

- Map the lyric segments across varied dark and retro app interfaces in this order, adapting only when the user asks for different screens.

- Scene 1 is Google Maps dark mode, with a search bar lyric reveal, floating category pills, a glowing route line with a red pin, and a bottom sheet.

- Scene 2 is the Spotify player and synced lyrics, with a brief album player header scrolling smoothly down into the synced lyrics card with word by word glow.

- Scene 3 is iOS Settings dark mode, with a profile row and a Wi-Fi status row carrying the lyric lines, paired with an animated green toggle switch.

- Scene 4 is Chat or DM dark mode, with incoming and outgoing dark chat bubbles popping in with `easeOutBack` and a heart reaction pop.

- Scene 5 is X or Twitter dark mode, with a search bar and a local Trending list highlighting the lyric phrase.

- Scene 6 is a video editor and spline graph, with a dark editor layout, a `MediaOut1` lyric preview, Inspector values, an animated cyan spline curve, a live timecode, and a moving red playhead.

- Scene 7 is retro WordPad on a modern desktop, with a classic WordPad or Notepad window floating over a soft modern wallpaper, typing the lyric smoothly on a white page with a ruler.

- Scene 8 is deep crimson Apple Music lyrics, with bold glowing synced lyrics over a rich crimson backdrop and a progress bar, ending in a smooth 1.5 second visual black overlay and audio fade out.

## Apply smooth 2D cinematic camera and transitions

- Keep every app UI clean and full screen using 2D cinematic camera transforms of the form `translate3d(tx, ty, 0) scale(sc) rotateZ(rz)`. Avoid extreme 3D `rotateY` or `rotateX` oscillation, because rapid perspective tilting distorts UI legibility and makes viewers dizzy.

- Use `smootherstep` interpolation between keyframe pairs so camera motion starts and settles organically.

- Zoom directly in with `scale` from 1.18 to 1.48 onto the active lyric area while it is sung, glide smoothly to the next line, and zoom out briefly with `scale` from 1.02 to 1.08 to show the full UI before exiting. Keep `rotateZ` subtle, within plus or minus 1.0 to 2.5 degrees.

- Overlap adjacent scenes by 0.35 to 0.40 seconds using `smootherstep` cross dissolve opacity paired with a light transition blur, from `0px` at hold up to `6px` at transition edges, with matching directional movement.

## Animate kinetic typography smoothly

- Never use choppy instant character popping. For typed or UI field lyrics, wrap each word in `<span style="display:inline-block;white-space:nowrap">` containing per character spans so words never split mid word across lines, then animate each character with `easeOutCubic` over 0.30 to 0.36 seconds, with opacity from 0 to 1, an upward rise from 12px to 16px down to 0, and scale from 0.88 to 1.0.

- For music player and editor lyrics in Spotify, the video editor and Apple Music, animate word by word with `easeOutCubic` brightness and glow plus a subtle `easeOutBack` vertical pop, rising from 14px to 0 with scale from 0.94 to 1.0.

## Integrate the diegetic text watermark

- Integrate the text watermark `Azumi Zen`, plus an optional circular PNG logo when the user uploads one, naturally into UI slots. Use a Maps pill, the Spotify header as `Lirik - Azumi Zen`, the iOS Settings profile name, the Chat contact header, an X Trending item, the video editor project filename `Azumi_Zen_ui_edit.drp`, the WordPad window titlebar, and the Apple Music footer.

- Never place floating semi transparent overlays on top of active lyrics.

## Verify framing with a preview grid before the full render

- Render an 8 frame preview grid, one key lyric frame per scene, before the full render. Run the helper in preview mode, which captures through headless Chrome CDP with `Emulation.setDeviceMetricsOverride` at 1080x1080 and `deviceScaleFactor: 1`.

- Inspect the preview grid image yourself with `muse.read` before launching the full render.

- Confirm zero left or right text clipping during zoom in, clean spacing, intact watermark integration, and crisp readability. Fix the HTML and re-render the preview until all four pass.

## Render the 60 FPS MP4 and verify the output

- Render all `int(round(60 * duration))` frames in parallel with 4 headless Chrome CDP workers piping JPEG frames at quality 94 directly into `ffmpeg` with `-c:v libx264 -preset fast -crf 16 -pix_fmt yuv420p`. The bundled helper does this chunking, concatenation and muxing for you.

- Run the helper with `muse.exec`, for example `node ~/workspace/custom-skills/ui_lirik/scripts/render.mjs --html ~/workspace/ui-lirik/<project>/index.html --duration <seconds> --fps 60 --workers 4 --audio <audio file> --out ~/workspace/ui-lirik/<project>/ui-lirik.mp4`.

- Mux the audio with a 1.5 second fade out using `afade=t=out:st=<duration-1.5>:d=1.5`, `-c:a aac -b:a 192k` and `-movflags +faststart`.

- Verify the final MP4 with `ffprobe` for 1080x1080, `60/1` fps, exact duration, and `h264` plus `aac` streams. Report the verified values, not the intended ones.

- Present the MP4 to the user as an attachment on its own line in the same message that says it is ready, and keep the project HTML beside it for revisions.

## Gotchas

- Watch left edge text clipping on zoom in. When zooming into left aligned UI elements with `scale` above 1.25, negative or zero `tx` pushes the left edge off screen, so keep `tx` positive enough or reduce `scale` to 1.15 to 1.26 so the first word always has comfortable margin.

- Avoid mid word line breaks. Animating raw character spans without a per word `white-space: nowrap` wrapper causes words to break awkwardly across lines, so always nest character spans inside word wrappers.

- Keep asset paths portable. When packaging the project for the user to download, convert any absolute sandbox paths to relative `assets/...` paths so the HTML works locally.

- Expect headless Chrome in this VM to need `--no-sandbox` and a writable `--user-data-dir` under the project or `/tmp`. The bundled helper already passes both.

- Treat a failed preview or render as a blocker to fix and rerun, not as a result to present. Say plainly what failed when a render cannot complete.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
