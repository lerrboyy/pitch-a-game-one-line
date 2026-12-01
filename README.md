# Pitch a Game in One Line — Signal Lost

[![Competition](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/lerrboyy/pitch-a-game-one-line/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/lerrboyy/pitch-a-game-one-line/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the make.fun bounty **"Pitch a Game in One Line"**
([u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)):
one line, 140 characters, to sell a publisher on a game idea.

## The pitch — 135 characters

> Signal Lost: your radio show picks up tomorrow's news — warn the town about
> every disaster, or stay silent and watch the ratings climb.

A late-night radio DJ receives tomorrow's news before it happens. Every
disaster forces the same live decision: warn the town, or stay silent and let
the ratings climb. The premise names the game and its hook in one breath,
conjures a concrete moment of play, and leaves no word wasted.

## How it works

`main.ts` writes exactly that line to `/output/entry.txt` — byte for byte,
no trailing newline. Before writing it checks the line is 1–140 characters
and not only white space, clears only the *contents* of `/output` (never the
directory itself), and reads the file back to confirm it matches the line.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — task wallet owner record
