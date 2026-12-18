/**
 * Asset maintenance script.
 *
 * Photography and brand logos in src/assets/images are curated source files
 * (see src/data/credits.ts and `logoSource` in src/data/brands.ts); Astro's
 * `astro:assets` pipeline generates responsive WebP/AVIF variants at build
 * time. This script validates that every required source asset is present,
 * copies the company's own logo files into public/, and regenerates the
 * social share card (public/og-image.jpg) from the hero photo using the
 * navy-blue + industrial-yellow palette.
 *
 * Usage: npm run assets
 */
import { access, copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGES = path.resolve('src/assets/images');
const PUBLIC = path.resolve('public');
const REF_DIR = path.resolve('references/old website/images');

await mkdir(path.join(PUBLIC, 'images'), { recursive: true });

// --- Validate curated source assets -----------------------------------------
const required = [
  'hero-construction.jpg',
  'excavator-loading.jpg',
  'parts-flatlay.jpg',
  'engine-kit.jpg',
  'engine-kit-6cyl.jpg',
  'water-pump.jpg',
  'piston-rings.jpg',
  'engine-valves.jpg',
  'brands/komatsu.png',
  'brands/caterpillar.png',
  'brands/cummins.png',
  'brands/volvo.png',
  'brands/isuzu.png',
  'brands/fp-diesel.png',
  'brands/ks.png',
  'brands/ctp.png',
  'brands/kmp-brand.png',
  'brands/rik.png',
  'brands/matto.png',
  'brands/mahle.png',
  'brands/jinford.png',
  'brands/elring.png',
];
for (const file of required) {
  await access(path.join(IMAGES, file));
}

// --- Company logo (own artwork, supplied in the company references) ---------
const secLogo = path.join(REF_DIR, 'SECLogo.svg');
await copyFile(secLogo, path.join(PUBLIC, 'images', 'sec-logo.svg'));
await copyFile(secLogo, path.join(PUBLIC, 'favicon.svg'));

// --- Social share card -------------------------------------------------------
// Hero photo with a navy scrim, yellow accent bar and brand lock-up.
const ogSvg = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#071426" stop-opacity="0.94"/>
      <stop offset="0.6" stop-color="#0b1d33" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#0b1d33" stop-opacity="0.3"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="72" y="88" width="64" height="6" fill="#f2b705"/>
  <text x="72" y="176" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="700" fill="#ffffff">Standard Earthmoving</text>
  <text x="72" y="246" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="700" fill="#ffffff">Company</text>
  <text x="72" y="322" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#c5d1e0">Earthmoving machinery &amp; engine parts · Since 1976</text>
  <text x="72" y="546" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#f2b705">Komatsu · Caterpillar · Cummins · Volvo · Isuzu</text>
</svg>`);

await sharp(path.join(IMAGES, 'hero-construction.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.78 })
  .composite([{ input: ogSvg }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(PUBLIC, 'og-image.jpg'));

console.log('Assets validated; logo/favicon copied; public/og-image.jpg regenerated.');
