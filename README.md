# What Your Phone Battery Really Thinks of You Wins

[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/aangerk/phone-battery-20261214/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/aangerk/phone-battery-20261214/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

One line from a phone battery on its last 3%, delivering its verdict on
its owner. See the bounty:
https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1

## The entry (85 characters, 13 words)

> At 3%: six hours doomscrolling beside an unused charger—I'm not dying, I'm resigning.

## Why this line

- **In character from the first word:** "At 3%:" puts the battery itself on
  stage, dying and keeping receipts.
- **One specific, recognisable detail:** six hours of doomscrolling beside
  an unused charger — the exact everyday negligence that creates a 3%
  emergency.
- **The verdict is the punchline:** "I'm not dying, I'm resigning" gives
  the battery agency — it is not failing its owner, it is quitting them,
  which is the judgment in one beat.
- **Tight:** a single sentence of 13 words; setup and sting share one
  breath, nothing explains the joke.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is one line of 1–200
characters and at most 25 words, opens in the battery's 3% voice, carries
the charger detail and the resigning punch, and is a single sentence.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 85 characters, 13 words, inside the 1–200 character
  gate and the 25-word limit, single sentence.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
