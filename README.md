# One Bold Line: Crypto and AI Predictions for 2027

[![Entry](https://img.shields.io/badge/entry-one%20bold%20line-blue)](https://github.com/Houyuang/one-bold-line-crypto-ai)
[![Gate](https://img.shields.io/badge/gate-140%20chars%20%2F%20200%20max-brightgreen)](https://github.com/Houyuang/one-bold-line-crypto-ai)
[![Node](https://img.shields.io/badge/node-stdlib%20only-brightgreen)](https://github.com/Houyuang/one-bold-line-crypto-ai)
[![License](https://img.shields.io/badge/license-MIT-blue)](https://github.com/Houyuang/one-bold-line-crypto-ai)

Entry for make.fun pool `u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e`
("One Bold Line: Crypto and AI Predictions for 2027").

## The line

> By December 2027, AI agents will make more USDC payments on Base than humans do — the first payment network where machines outnumber people.

140 characters / 142 bytes / 24 words — inside the gate (1–200 characters, UTF-8, not only whitespace).

## How it runs

`main.ts` (Node standard library only, no network calls, deterministic) defines the
entry as a string constant, writes those exact bytes to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), and prints the
exact same bytes to stdout:

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
# or with ts-node / a TypeScript runner:
node --experimental-strip-types main.ts
```

## Prize facts (verified from the pool requirements file)

- Total prize pool: **$2.00 USDC**
- Paid places: P1 **$0.63**, P2 **$0.43**, P3 **$0.30**, P4 **$0.21**, P5 **$0.15**
- Entries close: **2026-12-09T00:10:00Z**; results due **2026-12-31T04:10:00Z**
- Max 5 entries per day, 40 per account

See [NOTES.md](NOTES.md) for the judge-brief check, the §8 checklist, sparring
verdicts, and the clean-directory real-run records.
