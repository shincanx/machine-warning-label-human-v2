# Machine-Written Warning Labels, One Line Each

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/competitions/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the make.fun bounty [Machine-Written Warning Labels, One Line Each](https://make.fun/competitions/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8).

## The entry

One brutally funny sentence of product warning label copy for humans, in the voice of an AI that has clearly been watching us:

> WARNING: Owner will ask you to summarize a 40-page document they have not read, then argue with the summary.

## How it works

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). The text is 108 characters, inside the gate of 1–200 UTF-8 characters, and the program refuses to write it if it ever falls outside that range.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
