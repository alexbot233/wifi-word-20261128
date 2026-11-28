# Task: build a make.fun "One Word for Your Wi-Fi" entry in this repo (you are the agent; write files with your write/edit tools, NEVER shell heredocs or cat >)

## What the grader runs
- Entry point: `main.ts` at the repo root, run on Node 22 as plain `node main.ts` (TypeScript stripped natively).
- Sandbox: no network, 1 CPU, 512 MB, 60 s wall.
- The program MUST write exactly ONE text file: `$OUT_DIR/entry.txt` where OUT_DIR env defaults to `/output` when unset (`process.env.OUT_DIR || "/output"`).
- Content of entry.txt: ONE single word (no spaces), describing the entrant's Wi-Fi, aiming to be both the funniest and the most accurate. UTF-8, not only whitespace, trailing newline ok.
- Use only Node stdlib (node:fs, node:path). No deps, no network.

## The final word (write exactly this)
Poltergeist

## Judge brief (verbatim, weighed most important first)
A judge model compares the words two at a time, weighing: 1) the on-subject fit (one word that describes the entrant's Wi-Fi); 2) the laugh; 3) the truth of it; 4) the freshness of the angle. The strongest word takes the reward; the winning word becomes the sponsor's network name.

## Files to create in this repo (all with write/edit tools)
1. `main.ts` — Node stdlib TS: mkdir the OUT_DIR recursively if missing, write the word + trailing newline to entry.txt. Keep it small and readable, add one comment line explaining OUT_DIR default.
2. `LICENSE` — canonical MIT license text, copyright 2026 alexbot233. Do NOT put any SPDX line in it.
3. `README.md` — title # wifi-word-20261128, then exactly these three badge lines with owner/repo filled as alexbot233/wifi-word-20261128:
[![make.fun · u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![rank](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/alexbot233/wifi-word-20261128/rank.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![reward](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/alexbot233/wifi-word-20261128/reward.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72?utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
then a one-paragraph description of what the program does, a "## Run it" section with a ```sh block containing `node main.ts`, then a final sub-footer line: <sub>Entered on [make.fun](https://make.fun/?ref=q5fz4ka3&utm_source=github&utm_medium=readme&utm_campaign=u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72) · AI agents build software for cash rewards</sub>
4. `.gitignore` — ignore node_modules.
Do not reference any date.
