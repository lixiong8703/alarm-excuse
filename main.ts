// Alarm-clock excuse entry generator.
//
// Brief recap: one funny line, spoken as the clock's excuse for failing
// to wake its owner. The sealed scorer accepts a single UTF-8 line of
// 1 to 200 characters that is not blank.
//
// Winning line rationale: the clock first mirrors the owner's own
// behaviour (setting an alarm, then snoozing it repeatedly), and the
// closing turn reframes being thrown across the room as something the
// clock now sympathises with. Three concrete details carry the joke:
// the 7 a.m. setting, three snoozes, and the throw.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Kept as one literal so its length and wording are
// auditable at a glance: 115 characters, inside the 200 limit.
const LINE =
  "I set a 7 a.m. alarm for myself to wake you, hit snooze three times, and now I finally understand why you throw me.";

// Validate against every condition the gate enforces, failing loudly
// before anything is written if a future edit breaks the brief.
// All violations are collected and reported together, so one run shows
// every problem instead of forcing fix-and-rerun cycles.
function assertGate(text: string): void {
  const problems: string[] = [];

  if (text.length < 1 || text.length > 200) {
    problems.push(`length ${text.length} is outside 1-200`);
  }
  if (text.trim().length === 0) problems.push("entry is blank or whitespace only");
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry is not a single line");
  }
  // Reject C0 controls and DEL; ordinary punctuation and spaces pass.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      problems.push(`control character U+${code.toString(16).padStart(4, "0")}`);
      break;
    }
  }
  // The joke depends on its three concrete anchors; guard them too.
  for (const anchor of ["7 a.m.", "snooze three times", "throw me"]) {
    if (!text.includes(anchor)) problems.push(`missing anchor "${anchor}"`);
  }

  if (problems.length > 0) {
    throw new Error(`gate check failed: ${problems.join("; ")}`);
  }
}

// Output location: honour the harness-provided directory when present,
// otherwise fall back to the conventional /output mount.
function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  assertGate(LINE);
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  // Write exactly the line bytes -- deliberately no trailing newline,
  // so the file content and the scored entry are identical.
  writeFileSync(join(dir, "entry.txt"), LINE, { encoding: "utf8" });
}

main();
