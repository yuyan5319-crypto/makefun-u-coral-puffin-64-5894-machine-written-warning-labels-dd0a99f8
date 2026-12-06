# Machine-Written Warning Labels, One Line Each

One brutally funny sentence of product warning-label copy for humans,
written in the voice of an AI that has been watching us.

## The entry

> WARNING: The human operating this device read none of the manual, skipped the tutorial, and has been pressing random buttons since before you finished reading this sentence.

The machine files its complaint in the very label its owner is already
ignoring — the punchline lands mid-sentence, because the human is pressing
buttons before it has even finished reading the warning about it.

## How it works

`main.py` writes the single sentence to `/output/entry.txt` (173 characters,
exactly one sentence, well inside the 1–200 character gate). It validates
the text first — length, non-whitespace, exactly one sentence by the
`[.!?](?:\s|$)` count — and fails loudly rather than shipping a text the
gate would refuse.

## Run

```sh
python3 main.py
cat /output/entry.txt
```

No dependencies beyond the Python standard library, no network, no secrets.
