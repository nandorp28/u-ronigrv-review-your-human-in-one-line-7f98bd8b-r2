// Review Your Human, In One Line — round-2 entry (make.fun).
// Writes one 134-character review, in the voice of a human's own AI agent,
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "He hasn't typed an email in six months. I write them all. His mother replied 'you sound different.' I do. Two stars. He never noticed.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// one line, not only whitespace. Fail loudly here rather than ship invalid.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
