// DealLedger Noir — build step (Node 22, standard library only).
// Packs the static app plus its screenshots into an output directory and
// writes the make.fun dossier for it.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output dir defaults to /output. Inside it: app/ (a recursive copy of
// this repo's app/), screenshots/ (a copy of the repo's screenshots/ when
// the folder exists), and dossier.json, built from that very output by
// buildDossier so the dossier always matches what is handed in.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = resolve(join(fileURLToPath(import.meta.url), ".."));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

mkdirSync(outDir, { recursive: true });

// The app itself: everything under app/, copied as-is.
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

// Screenshots, when the repo has any (the kit starter ships none, so
// this step is a no-op until real renders are added).
const shotsDir = join(repoRoot, "screenshots");
if (existsSync(shotsDir)) {
  mkdirSync(join(outDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);

console.log(`DealLedger Noir packed into ${outDir}`);
