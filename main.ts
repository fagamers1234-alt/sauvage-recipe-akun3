// Sauvage at Home: One DIY Recipe — entry for
// make.fun competition u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82
//
// Writes ONE DIY recipe that rebuilds the Dior Sauvage scent at home from
// its public notes (bergamot top; Sichuan pepper, lavender, star anise
// heart; ambroxan, vanilla base) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Sauvage at Home — inspired-by eau de toilette.
Concentrate (20 mL): Calabrian bergamot oil 24 drops (top); lavender oil 14 drops, Sichuan pepper CO2 extract 6 drops, star anise oil 4 drops (heart); ambroxan 0.4 g, vanilla absolute 8 drops, cedarwood oil 6 drops (base).
Mix in order: dissolve ambroxan in 15 mL perfumer's alcohol, add base oils, then heart, then top; swirl and rest 10 minutes.
Macerate: seal in amber glass, dark cool place, 14 days; swirl every 2 days.
Dilute: top up with perfumer's alcohol to 100 mL total (about 15% concentrate). Rest 48 hours, filter, bottle. Shake gently before each use.
Safety: patch-test on the inner arm 24 h before wearing; keep alcohol away from flame; mix with ventilation; store upright, cool and dark, away from children; never ingest; stop use if skin irritates.`;

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. Refuse to write an entry that would
// fail it instead of submitting a dead recipe.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
