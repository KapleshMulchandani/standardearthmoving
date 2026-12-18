import type { ImageMetadata } from 'astro';

/**
 * Eagerly resolve every local image under src/assets/images to Astro's
 * ImageMetadata, so data files can reference images by a simple key like
 * "brands/komatsu.png" and still get build-time optimisation (WebP/AVIF,
 * responsive widths, dimensions and hashed filenames).
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

const imageMap = new Map<string, ImageMetadata>();
for (const [filePath, mod] of Object.entries(modules)) {
  const key = filePath.replace('/src/assets/images/', '');
  imageMap.set(key, mod.default);
}

export function getImage(key: string | undefined | null): ImageMetadata | undefined {
  if (!key) return undefined;
  return imageMap.get(key);
}

export function requireImage(key: string): ImageMetadata {
  const image = getImage(key);
  if (!image) throw new Error(`Image not found in src/assets/images: ${key}`);
  return image;
}
