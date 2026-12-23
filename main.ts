// The Resolution I Already Broke: One Funny Line
// Gate: UTF-8 text, 1-160 chars, not only whitespace.
// Judge brief order: (1) names a broken New Year's resolution and how,
// (2) instant laugh, (3) punchiness / killer last word,
// (4) relatability, (5) originality (no familiar joke / obvious cliche).
//
// 10 candidates, scored /5 per brief criterion (subject, laugh, punch, relatable, original):
// A "I resolved to wake at 5 a.m. — by Jan 2 my alarm was snoozed so often it filed for overtime." 5/3/4/4/3
// B "Resolution: no phone in bed. Jan 1, 12:04 a.m.: I was googling 'how to keep resolutions' under the blanket." 5/4/4/5/3
// C "I swore off sugar, then ate my nephew's birthday cake while telling him sharing builds character." 5/4/4/4/4
// D "My resolution was to save money; on Jan 3 I bought a $90 planner to track the savings." 5/4/5/4/3
// E "I resolved to argue less with my mother-in-law, then corrected her gravy recipe before the toast ended." 5/3/3/4/4
// F "No more doomscrolling, I said, then read 214 comments about a stranger's airport sandwich at 2 a.m." 5/4/4/5/4
// G "I promised to floss daily; my dentist now knows my New Year started with popcorn on Jan 1." 5/3/3/4/4
// H "I resolved to cook at home; by Friday I knew the delivery driver's kids' names, his custody schedule, and why his ex left." 5/5/5/5/4
// I "I vowed to stop procrastinating, so I scheduled starting tomorrow in three different apps." 5/3/4/5/2
// J "I resolved to be patient in traffic, then honked at a funeral procession for merging too slowly." 5/3/4/2/4
//
// Position-swapped duels, top 4 (H, B, F, D) — winner same in both orders:
// H vs B / B vs H: H wins both — B is relatable but the googling twist is familiar;
//   H escalates in threes to a killer last word ("left").
// F vs D / D vs F: F wins both — 214 comments / airport sandwich is more vivid
//   than the planner gag, which reads as a stock saver joke.
// H vs F / F vs H: H wins both — F is absurd-funny, H is absurd AND ordinary-life
//   true, and lands harder on the final beat.
// Winner: H (122 chars) — concrete, vivid, no stock joke.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I resolved to cook at home; by Friday I knew the delivery driver's kids' names, his custody schedule, and why his ex left.";
const MAX_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read-back guard: fail loudly if what landed on disk differs.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
validate(written);
console.log(`wrote ${[...written].length} chars to ${OUTPUT_PATH}`);
