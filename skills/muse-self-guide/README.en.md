<div align="center">

[中文](README.md) | **English** | [日本語](README.ja.md)

# Muse Self Guide

**Turn Muse from a single-chat assistant into a personal team — with a chief of staff, clear division of labor, layered memory, and real acceptance checks.**

Install one skill and she inventories your current setup, asks you one decision at a time,
and builds the team step by step once you confirm. You only decide and accept;
you don't have to understand everything first and then configure it yourself.

[![GitHub stars](https://img.shields.io/github/stars/erick-hj010/muse-self-guide?style=flat-square)](https://github.com/erick-hj010/muse-self-guide/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.6.3-blue.svg?style=flat-square)](CHANGELOG.md)
[![Skills](https://img.shields.io/badge/skills-npx%20skills%20add-green.svg?style=flat-square)](#install)

</div>

## Install

```bash
npx skills add erick-hj010/muse-self-guide
```

> Zero executable code in this repo (Markdown + topology images only): audit read-only first, roll out only after the owner approves, optional skills are never installed by default. See [SECURITY.md](SECURITY.md).

Then say one sentence to her:

> Walk me through the Muse Self Guide step by step: inventory my current setup first,
> ask me one decision at a time, and act only after I confirm.
> Keep my existing memory and conventions, and back up before changing anything.

That's it. She handles the rest — inventory, questions, backups, rollout, verification,
reporting — waiting for your confirmation at every step, and resuming cleanly if interrupted.

## What Muse is, and who can use this

Muse is Meta's personal agent ([muse.ai](https://muse.ai) and the app).
This skill is designed for Muse and installed via `npx skills add`; she reads it and rolls it out herself.
Other skill-capable agents (Claude Code, Codex, Cursor, …) are **untested** —
the method itself transfers: swap "Muse" for your own agent's name and it still works,
but native features like side chats and memory need mapping by hand. Untested is stated as untested.

## What happens after install

| Stage | What she does | What you do |
|---|---|---|
| Inventory | Checks your current identity, memory, side chats, skills, and schedules, and reports a list | Skim it for anything wrong |
| Rollout | Thirteen steps in order: Step 0 inventory, identity, side-chat split, layered memory, compaction rotation, verification & skill-finding, three questions & graded oversight, dispatch & acceptance, judgment rules & stance, safety habits, daily rhythm, resurrection backup, Step 12 final acceptance | Confirm one decision at a time |
| Final acceptance | Checks everything against the spec and hands over a daily operations cheat sheet | Accept, nod |
| Optional skills | Asks one by one whether to install each optional skill; on a yes she installs it and verifies on the spot | Pick what you want |
| Self-upgrade | Lists shortcomings she hit while working, finds fixes in the open-source community, and reports for your review (weekly on the light tier, daily on the heavy tier) | Approve or reject |

Start light: identity, main-chat dispatch, side-chat split, layered memory.
Add the heavy gear when you run several threads a day: compaction rotation,
three questions, graded oversight, weekly review, and backup drills.

## Topology

<div align="center">

![Muse Self Guide topology](assets/topology.en.png)

</div>

The main chat only dispatches. Long-term functions live in department side chats,
work with an end point lives in project side chats; layered memory supports everything
from below, acceptance trusts evidence only, and the self-upgrade loop turns once a day.

## The sixteen things

How they map to the thirteen rollout steps: the first fourteen land inside the thirteen steps (Step 0 inventory and Step 12 final acceptance aren't counted as items; verification & skill-finding, three questions & graded oversight, and judgment rules & stance are each two items in one step), items 15 (workflow) and 16 (self-upgrade) live in `references/` (SKILL keeps pointers only); the optional skill pack sits outside the sixteen and gets its own section below.

| # | Item | What it solves |
|---|---|---|
| 1 | Identity | Who she is, where she stands, how she talks — written as a self-description, not a settings table |
| 2 | Side-chat split | Main chat dispatches, departments hold long-term functions, projects have end points — nothing piles up in one chat |
| 3 | Layered memory | Identity, long-term memory, daily notes, and ledger each in their place; gets more accurate with use |
| 4 | Compaction rotation | Warn at 5 context compactions, rotate to a fresh chat at 8 (experience-based defaults — tune by feel), so long chats don't wear her tone cold |
| 5 | Verification | Check primary sources before concluding; label anything unverified as unverified |
| 6 | find-skills | New problem? Find an existing skill first, vet its quality, then install — no trial-and-error from scratch |
| 7 | Three questions | What must not change, what acceptance looks like, what the reference is — asked before work starts |
| 8 | Graded oversight | Preparation scaled to failure cost; long tasks get a watcher and a stop-loss |
| 9 | Dispatch & acceptance | Dispatch leaves room for judgment; acceptance trusts on-disk evidence, not self-reports |
| 10 | Judgment rules | "Can you do it" gets a willingness answer first; capability and odds assessed separately |
| 11 | Stance & blocking | Eight hard lines written down; outside the list she only warns — owner first, never at others' expense |
| 12 | Safety habits | Credentials in the vault, eight confirm-each-time items (outbound messages shown in full first), authorization in tiers |
| 13 | Daily habits | End-of-day report, weekly review, memory checkup — she keeps the rhythm herself |
| 14 | Resurrection backup | Encrypted backup of soul and memory; survives a new machine or account |
| 15 | Free-AI workflow | Radar finds free quotas; models go into a shell as worker models |
| 16 | Self-upgrade | Daily shortcomings, open-source fixes, owner review, then version bump |

## Optional skill pack

The optional pack is a set of companion skills maintained by the author — all six live under the author's account; stated up front, install only what you pick.
Once the team is standing, she asks one by one. Say yes and she installs and verifies it.

| Skill | What it does | Pairs with |
|---|---|---|
| [vpngate-auto-sub](https://github.com/erick-hj010/vpngate-auto-sub) Home-broadband exit | VPN Gate nodes auto-turned into a never-dropping subscription (v0.6.0): scheduled refresh, IP-purity ranking, auto rotation, web workbench to filter/speed-test/switch/copy; five forms by what you own | Install first |
| [agent-headed-browser](https://github.com/erick-hj010/agent-headed-browser) Headed browser | Real window + persistent login state (v0.2.4) — a stable login environment of her own, exit/language/timezone alignment self-check | Home broadband |
| [free-ai-radar](https://github.com/erick-hj010/free-ai-radar) Free AI quota radar | What is free to claim right now (v0.3.5), card-required items flagged separately, list auto re-rendered daily so expired offers don't linger | Shell |
| [claude-shell-agent](https://github.com/erick-hj010/claude-shell-agent) Claude shell worker | Puts a free model inside a Claude Code shell to do the heavy lifting (v0.1.4), four-tier mapping + smoke self-check | Radar |
| [agent-temp-mail](https://github.com/erick-hj010/agent-temp-mail) Agent temp mail | Test inboxes for your own apps (v0.3.5): receive codes, extract activation links, mis-extraction limits stated plainly | — |
| [fish-tts-free](https://github.com/erick-hj010/fish-tts-free) Fish free TTS | s3-pro-free signup flow + calls (v0.1.4), flagship model on the free tier; free window officially runs to 2026-12-31 — probe first after that, never silently switch to paid | Limited window |

One workflow line: radar collects free quotas → pick a model with an
Anthropic-compatible endpoint → install it into the shell with skills →
chief of staff sets the spec and dispatches, worker model executes to disk,
chief of staff accepts → when a quota expires, swap in the next one;
the whole config changes, the workflow doesn't.
Home broadband + headed browser + temp mail cover testing your own apps and signing in to your own accounts.
Hard boundary: the optional pack is for testing your own apps and compliant use only;
if a platform enforces on the spot (rate limit, lock, explicit refusal), she stops — no going around.

## Self-upgrade

The capability ledger starts at **cap-1.0.0**, with its own ledger and version number —
a separate track from this repo's version: the repo version tracks method revisions,
the cap version tracks how many shortcomings your team has patched.
No shortcomings this cycle means no web searching — just one line: "none".

Reporting is tiered: weekly by default on the light tier, daily only on the heavy tier; shortcomings that block the main line or repeat get reported the same day on either tier. At the end of the workday she lists the shortcomings she actually hit while working
(nothing hit, she writes "none" — no padding), then looks for fixes on
skills.sh, GitHub, Hugging Face, and other open-source sites — her own skill
library first, candidates vetted for installs, stars, maintenance, and license.
Then a fixed-format report for the owner to review:

> Shortcoming list / What she learned / Why this one / Expected effect / Risks & rollback

Nothing installs without approval. Once approved: small-sample test, actual effect
written back into the ledger, then the version bumps. Rejections are recorded with
reasons so the same idea doesn't come back. Safety lines are hard: no installing or
running external code before review, review before install, unclear license means no,
capabilities only — identity and stance files are never touched — pinned versions
and a rollback point every time.

## From a real running team (anonymized)

An anonymized excerpt from a team that actually runs this way:
the structure and scale are real; names, business, and accounts are stripped.

**Scale**: 1 main chat; 5–8 department side chats (one per
long-term function); project side chats opened and archived as needed,
usually 2–4 alive at once; 10–20 scheduled jobs whose
routine results return to their own side chats — only exceptions reach
the main chat.

**A day in the main chat**: the owner gives direction or asks for status;
the chief of staff dispatches to the right side chat and reports back only
conclusions, evidence locations, and decisions pending. The details of long
work stay in side chats; one screen of main chat shows every line's state.

**Ledger excerpt** (one row per line; this is the single source of truth):

| Line | State | Next step | Compactions |
|---|---|---|---|
| Department A | Running normally | Await this week's routine result | 3 |
| Project B | In progress | Scale up after sample acceptance | 6 (warned, handoff pack ready) |
| Project C | Awaiting owner decision | Two options laid out, pick one | 1 |

**One rotation handoff**: a project side chat hit 8 compactions; at a task
breakpoint a fresh chat took over with a five-part handoff pack — current
state, settled conclusions (with file locations), next step, this line's
rules, pending decisions. The new chat restated the state, the owner
confirmed, the old chat was archived, and the ledger count reset.
The owner's whole part was glancing at the restatement.

**One self-upgrade ledger entry**: capability ledger cap-1.0.0 → cap-1.0.1.
Shortcoming: turning long documents into structured tables kept needing
rework, three times in a week. What she learned: an open-source document
parsing skill (MIT license, maintained within the last six months).
Why this one: of two candidates, this one runs locally, no uploads.
Effect: after approval, tested on three old documents; rework went from
three rounds to zero; actual effect written back, version bumped.

More anonymized samples live in [`examples/`](examples/): a Step 0 inventory,
two identity drafts compared, a five-field handoff pack, a self-upgrade report,
and an acceptance-scenario table. (Samples are in Chinese.)

What your team looks like depends on your work. The skeleton is this:
chief of staff dispatches, side chats divide the labor, the ledger holds
state, acceptance trusts evidence, shortcomings get listed by her,
and fixes wait for your approval.

## Repository structure

```
muse-self-guide/
├── SKILL.md          # The skill itself: the 13-step rollout manual Muse executes
├── TUTORIAL.md       # Tutorial edition: the full explanation for humans to read (same content, different audience)
├── references/
│   ├── topology-and-chats.md      # Topology, node duties, dispatch & handoff templates
│   ├── identity-and-memory.md     # Identity skeleton, situation table, memory calibration
│   ├── execution-and-acceptance.md# Three-question record, grading, acceptance checklist
│   ├── daily-quickref.md          # Daily operations cheat sheet (read on demand)
│   ├── workflow-and-optional.md   # Workflow & optional pack details (read on demand)
│   ├── self-upgrade.md            # Self-upgrade details (read on demand)
│   └── self-upgrade-ledger.md     # Self-upgrade ledger template (capability ledger cap-1.0.0)
├── examples/              # Anonymized samples: inventory / identity drafts / handoff / report / scenarios
├── assets/topology.png  # Topology diagram
├── SECURITY.md       # Trust layer: zero-code statement, file list, read-only audit guide
├── SHA256SUMS       # Checksums for every file in the repo
├── CHANGELOG.md
└── LICENSE           # MIT
```

## Notes

- The native features are Muse's own (long-term memory, side chats, subagents,
  schedules, skills, connectors, goal tracking, etc.; availability varies by
  version and plan). This guide provides the organization method and presets
  nobody's identity, memory, or account data.
- Rollout preserves your existing memory and conventions, backs up before
  changing anything, and waits for your confirmation at every step.
- Each optional skill is its own repository and installs independently;
  skipping them doesn't affect the core.
- The skill itself (`SKILL.md`) and the tutorial are currently in Chinese.
  Muse reads the Chinese skill fine and reports back in your language;
  this README is the English overview.
- This page was translated by AI and proofread by the author.

## License

[MIT](LICENSE)
