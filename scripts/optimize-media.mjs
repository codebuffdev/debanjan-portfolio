// Generates the light files the site actually loads:
//   public/covers/web/  resized WebP versions of every cover
//   public/papers/web/  one WebP image (plus a thumbnail) per PDF page
//   src/media.json      what was generated, read by the React components
// Run `npm run optimize` after adding or replacing a cover or PDF.
// Pass file names to redo only those, e.g. `npm run optimize 10-aranya`.
import { readdir, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import sharp from 'sharp';
import { createCanvas } from '@napi-rs/canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const COVER_WIDTHS = [480, 800, 1200, 1600];
const PAGE_MAX_W = 2000;
const PAGE_MAX_H = 1800;
const only = process.argv.slice(2);
const wanted = (name) => !only.length || only.includes(name);
const pdfjsDir = path.dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'));

const media = { covers: {}, papers: {} };
if (only.length && existsSync('src/media.json')) Object.assign(media, JSON.parse(await readFile('src/media.json', 'utf8')));

await mkdir('public/covers/web', { recursive: true });
for (const file of (await readdir('public/covers')).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
  const { name } = path.parse(file);
  if (!wanted(name)) continue;
  const src = `public/covers/${file}`;
  const { width, height } = await sharp(src).metadata();
  const widths = [...new Set(COVER_WIDTHS.map((w) => Math.min(w, width)))];
  for (const w of widths) await sharp(src).rotate().resize(w).webp({ quality: 80 }).toFile(`public/covers/web/${name}-${w}.webp`);
  media.covers[`/covers/${file}`] = { widths, ratio: +(width / height).toFixed(3) };
  console.log('cover', name, widths.join(' '));
}

for (const file of (await readdir('public/papers')).filter((f) => /\.pdf$/i.test(f))) {
  const { name } = path.parse(file);
  if (!wanted(name)) continue;
  const out = `public/papers/web/${name}`;
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  const task = getDocument({
    data: new Uint8Array(await readFile(`public/papers/${file}`)),
    standardFontDataUrl: `${pdfjsDir}/standard_fonts/`,
    cMapUrl: `${pdfjsDir}/cmaps/`,
    wasmUrl: `${pdfjsDir}/wasm/`,
    iccUrl: `${pdfjsDir}/iccs/`,
    verbosity: 0,
  });
  const doc = await task.promise;
  let ratio;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const base = page.getViewport({ scale: 1 });
    ratio ??= +(base.width / base.height).toFixed(4);
    const viewport = page.getViewport({ scale: Math.min(PAGE_MAX_W / base.width, PAGE_MAX_H / base.height) });
    const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
    await page.render({ canvas, viewport }).promise;
    const png = sharp(canvas.data(), { raw: { width: canvas.width, height: canvas.height, channels: 4 } }).removeAlpha();
    const id = String(n).padStart(2, '0');
    await Promise.all([
      png.clone().webp({ quality: 82 }).toFile(`${out}/${id}.webp`),
      png.clone().resize(240).webp({ quality: 70 }).toFile(`${out}/${id}-thumb.webp`),
    ]);
    page.cleanup();
  }
  media.papers[`/papers/${file}`] = { pages: doc.numPages, ratio };
  console.log('paper', name, doc.numPages, 'pages');
  await task.destroy();
}

await writeFile('src/media.json', JSON.stringify(media, null, 2) + '\n');
