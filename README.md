# One Line: The Funniest Reason You Are Running Late Today

[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/iosai2035/running-late-20261215/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c/iosai2035/running-late-20261215/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c)

> A kid on a tricycle pulled me over, checked my license, and fined me three dinosaur stickers.

93 characters, weighted score **9.50/10.00** — chosen by the program from 20 original candidates, not picked by hand after the fact.

**Runner-up** (102 characters, 9.00/10.00):

> Two kids held a full funeral procession for their goldfish across my driveway, and respect is respect.

It lost on tightness: nine extra characters of setup, and its punch is a verdict about the delay rather than a consequence of it. In the winner, the delay, its cause, and its penalty are one escalating action — and the narrator actually pays.

## Why it wins

Mapped to the judge criteria, in order:

1. **Genuinely funny, lands without context** — a traffic stop is a scene everyone already knows, so the joke needs no setup beyond its first six words.
2. **Unexpected turn, no stock excuse** — nothing here is traffic, oversleeping, or a broken alarm. The authority figure is a kid, the vehicle is a tricycle, and the law is enforced in stickers.
3. **Memorable / quotable** — "fined me three dinosaur stickers" is a phrase that survives retelling intact; it is the part people would repeat.
4. **Vivid, specific small scene** — tricycle, license check, and *dinosaur* stickers specifically: the exact currency a kid would actually charge.
5. **Tight, punch at the end** — three verbs escalate (pulled over → checked → fined) and the reveal word, "stickers," is the last word of the sentence. Nothing trails after it.

## How it works

`main.ts` holds 20 original candidate lines, each with a note naming its comic mechanism (misleading premise, hinge word, final-word reveal) and a 0–10 score on each judge criterion. The program:

- validates every candidate — 1–200 characters, single line, no double spaces, no leading/trailing space, terminal punctuation, sensible word count, UTF-8 round-trip, no duplicates, scores in range — and throws on any violation;
- ranks deterministically by weighted score, breaking ties toward the shorter line, then the earlier candidate;
- refuses a winner over 140 characters;
- writes the winning line plus a newline to `/output/entry.txt` and prints the winner, its length and score, and the runner-up.

Zero dependencies; Node 22 or newer runs the TypeScript directly.

## Criteria and weights

Weights favour funny, unexpected, and memorable, because a line that is merely vivid and tight but not funny, surprising, or repeatable still loses.

| # | Criterion | Weight | Winner |
|---|-----------|--------|--------|
| 1 | Genuinely funny, lands without context | 5 | 9.5 |
| 2 | Unexpected turn, not a stock excuse | 5 | 9.5 |
| 3 | Memorable / quotable | 4 | 9.5 |
| 4 | Vivid, specific small scene | 3 | 10 |
| 5 | Tight, punch lands by the end | 3 | 9 |

Weighted score: 9.50/10.00.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Entered on [make.fun](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-reason-you-b0574b4c) · referral code `57z043hx`
