// Paper Kite Post — entry program for the make.fun flight-game bounty
// (best-flight-game-20261220-1200). Revision: staged screenshot scenes
// (?shot=start|play|drop|land) and distance-gated ground labels so the
// ring, parcel-drop and home-strip moments read clearly in renders.
//
// The playable game lives in game/ as static files. Running this program
// assembles the hand-in under the grader's output directory: it copies
// game/ and screenshots/ across, writes dossier.json from the vendored
// dossier builder, and then exits promptly.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');

function clearContents(dir: string): void {
  // Empty the directory without removing it: the grader mounts /output,
  // so deleting the directory itself would break the run.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);

  for (const part of ['game', 'screenshots']) {
    const src = join(here, part);
    if (!existsSync(src)) throw new Error('missing entry folder: ' + part);
    cpSync(src, join(outDir, part), { recursive: true });
  }

  const dossier = buildDossier(outDir, { text_max_bytes: 163840 });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('Paper Kite Post hand-in assembled in ' + outDir);
}

main();
