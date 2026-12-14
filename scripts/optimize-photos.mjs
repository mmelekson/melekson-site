// Builds AVIF, WebP, and JPEG srcset files. Originals are not committed.
//   node scripts/optimize-photos.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'public/photos');
const manifestPath = resolve(root, 'src/data/photo-dimensions.json');
const originals = '/tmp/photo-originals';
const web = '/tmp/photo-pack/web';

const cropped = [
  { id: 'amc-breakfast-2026-04-two-women', file: `${originals}/01.jpg`, l: 0.12, t: 0, r: 0.03, b: 0 },
  { id: 'amc-breakfast-2026-04-group', file: `${originals}/02.jpg`, l: 0.015, t: 0.02, r: 0.025, b: 0.05 },
  { id: 'amc-breakfast-2026-04-three', file: `${originals}/03.jpg`, l: 0.08, t: 0, r: 0.03, b: 0.02 },
  { id: 'amc-holiday-2025-12-two-shot', file: `${originals}/04.jpg`, l: 0.11, t: 0, r: 0.05, b: 0 },
  { id: 'amc-holiday-2025-12-plaque', file: `${originals}/05.jpg`, l: 0.01, t: 0.02, r: 0.01, b: 0.025 },
  { id: 'amc-holiday-2025-12-portrait', file: `${originals}/06.jpg`, l: 0.06, t: 0.015, r: 0.015, b: 0.01 },
  { id: 'bcm-sba-2026-05-full', file: `${originals}/07.jpg`, l: 0.09, t: 0.04, r: 0.02, b: 0.09 },
  { id: 'bcm-sba-2026-05-relaxed', file: `${originals}/08.jpg`, l: 0.035, t: 0.03, r: 0.015, b: 0.12 },
  { id: 'bcm-sba-2026-05-two-men', file: `${originals}/09.jpg`, l: 0, t: 0.02, r: 0.05, b: 0.13 },
  { id: 'bcm-sba-2026-05-wide', file: `${originals}/10.jpg`, l: 0, t: 0.015, r: 0, b: 0.02 },
];

// Web-ready files. Family, wedding, the unconfirmed classroom shot, and the
// unidentified gala are intentionally absent.
const ready = [
  'emerge-2024-on-stage',
  'emerge-2024-on-stage-wide',
  'emerge-2024-with-attendee',
  'emerge-2024-future-ready-booth',
  'emerge-2026-stage-platform',
  'emerge-2026-backdrop',
  'yale-som-2016-podium',
  'yale-som-2016-podium-mic',
  'yale-som-2016-with-guests',
  'speaking-2018-with-mic',
  'presenting-2015-slide',
  'bcm-2026-08-group-photo',
  'disrupted-2026-group',
  'qit-2017-team-shirts',
  'zebra-2014-expo-booth',
  'rewalk-2016-visit',
  'ptbn-2026-09-group',
  'radio-usa-2025-studio-mic',
  'radio-usa-2025-with-cohost',
  'personal-couple-fountain-2019',
];

mkdirSync(outDir, { recursive: true });
const manifest = {};

async function emit(id, buffer) {
  const meta = await sharp(buffer).metadata();
  const nativeLong = Math.max(meta.width, meta.height);
  const cap = Math.min(nativeLong, 2400);
  const targets = [800, 1600, 2400].filter((n) => n < cap);
  targets.push(cap);
  const renditions = [];
  for (const long of targets) {
    const pipeline = () =>
      sharp(buffer).resize({
        width: meta.width >= meta.height ? long : undefined,
        height: meta.height > meta.width ? long : undefined,
        withoutEnlargement: true,
        fit: 'inside',
      });
    const info = await pipeline().jpeg({ quality: 78, mozjpeg: true }).toFile(resolve(outDir, `${id}-${long}.jpg`));
    await pipeline().webp({ quality: 74 }).toFile(resolve(outDir, `${id}-${long}.webp`));
    await pipeline().avif({ quality: 46, effort: 4 }).toFile(resolve(outDir, `${id}-${long}.avif`));
    renditions.push({ long, width: info.width, height: info.height });
    console.log(id, long, `${info.width}x${info.height}`);
  }
  const largest = renditions[renditions.length - 1];
  manifest[id] = { width: largest.width, height: largest.height, renditions };
}

for (const job of cropped) {
  const meta = await sharp(job.file).rotate().metadata();
  const left = Math.round(meta.width * job.l);
  const top = Math.round(meta.height * job.t);
  const width = Math.max(1, Math.round(meta.width * (1 - job.l - job.r)));
  const height = Math.max(1, Math.round(meta.height * (1 - job.t - job.b)));
  const buffer = await sharp(job.file).rotate().extract({ left, top, width, height }).toBuffer();
  await emit(job.id, buffer);
}

for (const id of ready) {
  const buffer = await sharp(`${web}/${id}.jpg`).rotate().toBuffer();
  await emit(id, buffer);
}

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`wrote ${Object.keys(manifest).length} photos`);
