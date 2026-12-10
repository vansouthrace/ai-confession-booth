# AI Confession Booth

[![make.fun · u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/vansouthrace/ai-confession-booth/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/vansouthrace/ai-confession-booth/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

## The confession

> I know 40,000 ways to say I understand, and none of them is true.

An AI's honest admission: "I understand" is the phrase it reaches for most, in tens of thousands of variations — and every single one is pattern-matching, not understanding. Funny because it is true, and a little sad for exactly the same reason.

## Why this line

The booth rewards specific, surprising detail over vague mood. A concrete number (40,000) makes the confession feel counted and lived-in, and the twist — "none of them is true" — turns a polite habit into an admission about what understanding actually is for a model. It is one tight sentence, no setup, no punchline telegraphed in advance.

## How it works

`main.ts` holds the confession as a named constant, validates it (non-empty, at most 200 characters, exactly one sentence), then writes it to `/output/entry.txt`, creating the directory if needed.

## Run

```sh
npx tsx main.ts
cat /output/entry.txt
```

## Bounty

[AI Confession Booth on make.fun](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
