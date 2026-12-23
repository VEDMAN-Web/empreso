// Turns the originals in assets/ into small WebP/AVIF files in public/images,
// and writes their sizes to src/lib/images.json. Run "npm run images" after adding a photo.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT = 'public/images';
const PHOTO_WIDTHS = [480, 800, 1200, 1600];
const manifest = {};

await rm(OUT, { recursive: true, force: true });
await mkdir(`${OUT}/skyline`, { recursive: true });

for (const file of (await readdir('assets/photos')).sort()) {
  const name = path.parse(file).name;
  const { width, height } = await sharp(`assets/photos/${file}`).metadata();
  const widths = PHOTO_WIDTHS.filter((w) => w < width * 0.9);
  widths.push(Math.min(width, PHOTO_WIDTHS.at(-1)));
  for (const w of widths) await sharp(`assets/photos/${file}`).resize(w).webp({ quality: 78, effort: 6 }).toFile(`${OUT}/${name}-${w}.webp`);
  manifest[name] = { width, height, widths };
}

// The skyline is a stack of see-through layers. The day version is baked here,
// because a live CSS filter on layers this large makes phones stutter.
const SKYLINE_WIDTHS = [1200, 2000];
for (const file of (await readdir('assets/skyline')).sort()) {
  const name = path.parse(file).name;
  const variants = [[name, null]];
  if (['far', 'mid', 'near'].includes(name)) variants.push([`${name}-day`, dayLight]);
  for (const [out, light] of variants)
    for (const w of SKYLINE_WIDTHS) {
      let img = sharp(`assets/skyline/${file}`).resize(w);
      if (light) img = await light(img);
      await img.clone().avif({ quality: 52, effort: 6 }).toFile(`${OUT}/skyline/${out}-${w}.avif`);
      await img.clone().webp({ quality: 76, effort: 6 }).toFile(`${OUT}/skyline/${out}-${w}.webp`);
    }
}

// Same maths as the design's CSS: grayscale(.68) brightness(1.14) contrast(1.06)
async function dayLight(img) {
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const g = 1 - 0.68;
  for (let i = 0; i < data.length; i += 4) {
    const [r, gr, b] = [data[i], data[i + 1], data[i + 2]];
    const mix = [
      (0.2126 + 0.7874 * g) * r + (0.7152 - 0.7152 * g) * gr + (0.0722 - 0.0722 * g) * b,
      (0.2126 - 0.2126 * g) * r + (0.7152 + 0.2848 * g) * gr + (0.0722 - 0.0722 * g) * b,
      (0.2126 - 0.2126 * g) * r + (0.7152 - 0.7152 * g) * gr + (0.0722 + 0.9278 * g) * b,
    ];
    for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, (Math.min(255, mix[c] * 1.14) - 127.5) * 1.06 + 127.5));
  }
  return sharp(data, { raw: info });
}

await mkdir('src/lib', { recursive: true });
await writeFile('src/lib/images.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(Object.keys(manifest).length, 'photos ready');
