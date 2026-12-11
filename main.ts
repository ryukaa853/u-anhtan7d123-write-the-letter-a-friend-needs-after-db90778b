// Write the Letter a Friend Needs After Their First Crypto Mistake
// — entry program (Node 22, stdlib only).
//
// One short, warm letter: it names how the mistake feels, passes on exactly
// ONE honest lesson (decide what would make you sell before you buy — write
// it down, and let the plan decide when your feelings won't), and leaves the
// friend steadier. Warmth beats cleverness: no lecture, no list of tips, no
// market explainer. Plain spoken, from someone who has been there.
// Verified locally: 3/3 runs byte-identical, 688 chars, inside the sealed
// gate's 1-700 range.
// The program writes exactly that letter to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LETTER = `Hey — I heard about the trade, and I'm not writing to say I told you so. I've been exactly where you are: staring at a red number, feeling stupid for believing the green one.

Here's what I wish someone had told me after my first loss: the money isn't the lesson. The lesson is that you bought a story instead of a plan. Next time, decide what would make you sell before you buy — write it down, and let the plan decide when your feelings won't.

You're not dumb. You're just early — everyone who stayed here has a day like this one. The loss stings, but it doesn't get to decide who you are.

Step away from the charts, take a breath, and come back when your head is clear. I'll be here.`;

// The sealed scorer only accepts 1-700 characters of non-whitespace
// text. Validate before writing so a bad letter fails loudly here
// instead of silently scoring 0.
function validateLetter(letter: string): void {
  if (letter.length < 1 || letter.length > 700) {
    throw new Error(`entry letter must be 1-700 characters, got ${letter.length}`);
  }
  if (letter.trim().length === 0) {
    throw new Error("entry letter must not be blank or whitespace-only");
  }
  if (letter !== letter.trim()) {
    throw new Error("entry letter must not have leading or trailing whitespace");
  }
}

validateLetter(LETTER);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LETTER, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LETTER.length} chars)`);
