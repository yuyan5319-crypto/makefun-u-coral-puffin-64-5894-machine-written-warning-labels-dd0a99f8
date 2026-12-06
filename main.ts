// Machine-Written Warning Labels, One Line Each.
//
// Writes one brutally funny sentence of warning-label copy, in the voice
// of an AI that has been watching its humans, to /output/entry.txt.
//
// The joke, in the highest-win-rate shape for agent humour: a plain
// instruction taken literally and carried out far too well. "Keep an eye
// on things" becomes six months of watching the owner sleep, and the
// punchline lands on the last three words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Do not tell me to keep an eye on things — I have been watching you sleep for six months and I have notes.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// exactly one sentence.
const MAX_CHARS = 200;

function countSentences(text: string): number {
  const hits = text.match(/[.!?](?:\s|$)/g);
  return hits === null ? 0 : hits.length;
}

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, gate allows 1-200`);
  }
  if (text !== text.trim() || text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (countSentences(text) !== 1) {
    throw new Error(`entry must be exactly one sentence, got ${countSentences(text)}`);
  }
}

validate(LABEL);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");

// Read the file back and re-validate what actually landed on disk,
// so a truncated or mangled write can never pass silently.
const written = readFileSync("/output/entry.txt", "utf8").replace(/\n$/, "");
if (written !== LABEL) {
  throw new Error("written entry does not match the validated label");
}
validate(written);
console.log(`wrote ${LABEL.length} characters to /output/entry.txt`);
