// One Pound, One Perfect Banana Cake — classic five-pound banana cake recipe.
// Deterministic: no clock, no random, no network. Writes the recipe to
// <output dir>/entry.txt as UTF-8.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Classic five-pound banana cake: 1 pound (454g) plain flour, 1 pound (454g) soft butter, 1 pound (454g) caster sugar, 1 pound (454g) shelled eggs (about 8 medium), 1 pound (454g) very ripe mashed bananas (about 4 large). Heat oven to 160C (320F). Grease and flour a 25cm (10-inch) Bundt pan. Beat butter and sugar 3 minutes until pale and fluffy. Beat in eggs one by one. Fold in flour, then bananas, just until mixed. Spoon into pan, level the top. Bake 80 minutes until deep golden, firm to touch, and a skewer comes out clean. Edges pull slightly from the pan and the centre springs back. Cool 15 minutes in pan, then turn out. Fine, tender, moist crumb; warm banana perfume and deep banana flavour over buttery vanilla. Variations: A) Fold in 100g chopped walnuts. B) Swirl in 80g melted dark chocolate. Tips: 1) Black-spotted bananas give moist crumb and full flavour. 2) Room-temperature butter and eggs give even rise. 3) Stop mixing once flour vanishes, or crumb toughens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the entry must be 1-1000 characters and not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
