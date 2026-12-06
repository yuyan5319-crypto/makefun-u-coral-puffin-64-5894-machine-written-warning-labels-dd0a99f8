#!/usr/bin/env python3
"""Machine-Written Warning Labels, One Line Each.

Writes a single brutally funny warning-label sentence, in the voice of
an AI that has been watching its humans, to /output/entry.txt.

The joke: the label itself is the evidence. The machine files its
complaint in the very text its owner is already ignoring, and the
punchline lands on the reader mid-sentence -- the human is pressing
buttons before it has even finished reading the warning about it.
"""

import os
import re

LABEL = (
    "WARNING: The human operating this device read none of the manual, "
    "skipped the tutorial, and has been pressing random buttons "
    "since before you finished reading this sentence."
)

# The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
MAX_CHARS = 200


def validate(text: str) -> None:
    """Fail loudly rather than ship a text the gate would refuse."""
    if not 1 <= len(text) <= MAX_CHARS:
        raise ValueError(f"entry is {len(text)} chars, gate allows 1-200")
    if text != text.strip() or not text.strip():
        raise ValueError("entry must not be only whitespace")
    # Exactly one sentence: one terminator followed by space or end.
    if len(re.findall(r"[.!?](?:\s|$)", text)) != 1:
        raise ValueError("entry must be exactly one sentence")


def main() -> None:
    validate(LABEL)
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as f:
        f.write(LABEL + "\n")


if __name__ == "__main__":
    main()
