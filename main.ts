import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = `Kitchen Perfume - inspired-by Libre (not the original formula). One 50.0g bottle.
Top: lavender, mandarin, blackcurrant, petitgrain. Heart: lavender, orange blossom, jasmine. Base: musk, vanilla, cedar, ambergris.
Weigh (0.1g scale): lavender oil 2.0g, mandarin oil 1.2g, blackcurrant absolute 0.3g, petitgrain oil 0.6g, orange blossom absolute 1.4g, jasmine absolute 1.0g, musk oil 1.2g, vanilla absolute 0.8g, cedarwood oil 0.9g, ambergris accord (ambroxan) 0.6g. Concentrate 10.0g + perfumer's alcohol 40.0g = 50.0g.
Add base, then heart, then top to a glass bottle, add alcohol, shake. Macerate dark 2 weeks, shake daily week 1. Filter if cloudy.
Patch test: dab inner elbow, wait 24h; stop if irritation.`;

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(scriptDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
