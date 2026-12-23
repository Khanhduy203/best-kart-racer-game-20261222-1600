// Turbo Tiki Harbor Kart GP — make.fun entry program.
// Copies game/ and screenshots/ into the output directory and writes the
// deterministic dossier.json the scorer recomputes from those exact files.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const TITLE =
  'Turbo Tiki Harbor Kart GP — sunset pseudo-3D kart racing with 8 racers, 3 laps, ' +
  'drift mini-turbos, item boxes, rocket boosts, bubble shields, banana peels, star ' +
  'surges, rubber-band AI, live standings, minimap, speedometer and grand prix results';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);

console.log(TITLE);
console.log(`dossier.json: ${dossier.length} bytes -> ${join(out, 'dossier.json')}`);
