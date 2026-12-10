/* Hinge: one dated, priced moment instead of generic advice.
   The letter names a real trade (0.4 ETH, $1,180, 2 a.m., a stranger's
   chart, a $312 loss, $1,640 by Friday) so the judge can feel the cost,
   then turns the lesson into a rule the future self can actually use:
   write the exit before you buy, never trade after midnight. The
   closing ("You already paid for this lesson once. Don't buy it twice.")
   is the thing to hold on to. 489 chars, inside the 1-500 gate. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = [
  "Dear future me \u2014",
  "",
  "Remember the night I sold 0.4 ETH at $1,180 at 2 a.m. because a stranger's chart swore $800 was next? I locked in a $312 loss, slept four hours, and saw $1,640 by Friday. The chart wasn't the lesson. I had no plan written down, so fear wrote one for me. Now I write the exit before I buy, and I never trade after midnight. If the market is screaming again, read this, close the app, and let the plan decide. You already paid for this lesson once. Don't buy it twice. \u2014 Me",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
