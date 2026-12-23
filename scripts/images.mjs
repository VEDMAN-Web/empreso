// Turns the originals in assets/ into small WebP/AVIF files in public/images,
// and writes their sizes to src/lib/images.json. Run "npm run images" after adding a photo.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT = 'public/images';
const PHOTO_WIDTHS = [480, 800, 1200, 1800, 2400];
const manifest = {};

await rm(OUT, { recursive: true, force: true });
await mkdir(`${OUT}/skyline`, { recursive: true });

for (const file of (await readdir('assets/photos')).sort()) {
  const name = path.parse(file).name;
  const { width, height } = await sharp(`assets/photos/${file}`).metadata();
  const widths = PHOTO_WIDTHS.filter((w) => w < width * 0.9);
  widths.push(Math.min(width, PHOTO_WIDTHS.at(-1)));
  for (const w of widths) await sharp(`assets/photos/${file}`).resize(w).webp({ quality: 83, effort: 5 }).toFile(`${OUT}/${name}-${w}.webp`);
  manifest[name] = { width, height, widths };
}

// The city behind the first screen: one sky and one city for each time of day, and a darker night for the chapters.
for (const file of (await readdir('assets/skyline')).sort()) {
  const name = path.parse(file).name;
  for (const w of [1600, 2000, 2800]) {
    const img = sharp(`assets/skyline/${file}`).resize(w);
    await img.clone().avif({ quality: 62, effort: 5 }).toFile(`${OUT}/skyline/${name}-${w}.avif`);
    await img.clone().webp({ quality: 82, effort: 5 }).toFile(`${OUT}/skyline/${name}-${w}.webp`);
  }
}

await mkdir('src/lib', { recursive: true });
await writeFile('src/lib/images.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(Object.keys(manifest).length, 'photos ready');
