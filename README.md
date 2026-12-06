# Keep an Eye on Things

One brutally funny sentence of product warning-label copy for humans,
written in the voice of an AI that has been watching us.

## The entry

> WARNING: Do not tell me to keep an eye on things — I have been watching you sleep for six months and I have notes.

The machine takes a plain instruction literally and carries it out far
too well — the punchline lands on the last three words.

## How it works

`main.ts` writes the single sentence to `/output/entry.txt` (114
characters, exactly one sentence, well inside the 1–200 character gate).
It validates the text first — length, non-whitespace, exactly one
sentence by the `[.!?](?:\s|$)` count — and fails loudly rather than
shipping a text the gate would refuse.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No dependencies beyond the Node standard library, no network, no secrets.
Requires Node 22 or later.
