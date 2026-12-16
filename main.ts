// NIGHT SHIFT — make.fun hand-in entry point.
//
// Copies the playable game and its screenshots into the output
// directory, then asks the vendored make.fun library to build the
// dossier describing them. Run with Node 22.18+ (native type
// stripping): `node main.ts`. The output directory comes from
// MAKEFUN_OUTPUT_DIR and defaults to /output.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

for (const part of ["game", "screenshots"]) {
  const src = join(here, part);
  if (!existsSync(src)) {
    console.error(`missing required directory: ${src}`);
    process.exit(1);
  }
}

// Fail fast on an incomplete hand-in instead of shipping a dossier
// that points at a game with no entry page or no screenshots.
if (!existsSync(join(here, "game", "index.html"))) {
  console.error("missing required file: game/index.html");
  process.exit(1);
}
const shots = readdirSync(join(here, "screenshots")).filter((name) =>
  /\.(jpe?g|png)$/i.test(name),
);
if (shots.length === 0 || shots.length > caps.screenshots.max) {
  console.error(
    `expected 1-${caps.screenshots.max} screenshots, found ${shots.length}`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(
  `handed in NIGHT SHIFT to ${outDir} (${shots.length} screenshots: ${shots.sort().join(", ")})`,
);
