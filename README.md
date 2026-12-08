# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun · u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/h05meigames/ai-shorts-formula-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/h05meigames/ai-shorts-formula-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A compact, repeatable formula for AI Shorts — a hook template for the
first two seconds, a caption system, a second-by-second retention beat
map and a tool chain with exact settings — applied beat by beat to the
example Short "I Let My AI Farm a Testnet While I Slept", written for
the [Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The formula

> HOOK 0-2s: alarm 6am, balance up; 'My AI earned as I slept.'
> Loop:'One trade nearly killed it.' CAPS: word-by-word Anton, $/time
> yellow. BEATS: 3-10 2:00/3:30/5:00; 11-18 fail; 19-26 balance; 27-30
> next Q. TOOLS: Runway/ElevenLabs/CapCut 9:16/30. SERIES: same
> alarm+caps, new #.

## How it runs

`main.ts` (Node 22, no dependencies) writes the formula to
`/output/entry.txt` — UTF-8 text of 278 characters, inside the
bounty's 1–280 character gate — and prints it to stdout:

```sh
node main.ts
```
