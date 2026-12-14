// main.ts -- The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Competition: u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496
// https://make.fun/c/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496
//
// Champion (115 chars, script-measured): I set a 7 a.m. alarm for myself to wake you, hit snooze three times, and now I finally understand why you throw me.
// Full 18-candidate pool + elimination tournament: see CANDIDATES.md in the
// working folder; judged in kit criterion order (on-brief > funny first
// read > sharp twist > concrete clock detail > witty/quotable/original).
// Winner stacks three judge-named details (7 a.m., snooze, being thrown)
// and twists: the clock copies the owner's habit, then understands him.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I set a 7 a.m. alarm for myself to wake you, hit snooze three times, and now I finally understand why you throw me.";

// Gate check -- mirrors sealed scorer: UTF-8 text 1-200 chars, not only
// white space; plus brief anchors (one line, clock voice details).
function gate(entry: string): void {
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`gate: entry is ${entry.length} characters, must be 1-200`);
  }
  if (entry.trim().length === 0) throw new Error("gate: entry is only white space");
  if (entry.includes("\n") || entry.includes("\r")) throw new Error("gate: entry must be a single line");
  for (const ch of entry) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("gate: entry contains a control character");
    }
  }
  for (const anchor of ["7 a.m.", "snooze", "throw"]) {
    if (!entry.toLowerCase().includes(anchor)) {
      throw new Error(`gate: entry is missing anchor ${JSON.stringify(anchor)}`);
    }
  }
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
gate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8"); // no trailing newline
