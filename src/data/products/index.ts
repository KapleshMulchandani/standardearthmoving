import type { Product } from '../types';
import { brands } from '../brands';
import { categories } from '../categories';
import { engineBrandProducts } from './engine-brands';

/**
 * Single aggregated product list. To add products, add a data file next to
 * this one (one file per brand/range keeps large catalogues maintainable)
 * and spread it into this array.
 */
export const products: Product[] = [...engineBrandProducts];

// --- Build-time integrity checks ---------------------------------------------
// Fail the build early if catalogue data is inconsistent, rather than shipping
// broken links or filter values.
const brandIds = new Set(brands.map((b) => b.id));
const categoryIds = new Set(categories.map((c) => c.id));
const slugs = new Set<string>();
const errors: string[] = [];

for (const product of products) {
  if (slugs.has(product.slug)) errors.push(`Duplicate product slug: ${product.slug}`);
  slugs.add(product.slug);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug)) {
    errors.push(`Product slug is not URL-safe: ${product.slug}`);
  }
  if (product.brand !== null && !brandIds.has(product.brand)) {
    errors.push(`Product "${product.slug}" references unknown brand "${product.brand}"`);
  }
  if (!categoryIds.has(product.category)) {
    errors.push(`Product "${product.slug}" references unknown category "${product.category}"`);
  }
  if (!product.name.trim() || !product.description.trim()) {
    errors.push(`Product "${product.slug}" is missing a name or description`);
  }
  if (!['verified', 'reference-listed', 'unverified'].includes(product.verification)) {
    errors.push(`Product "${product.slug}" has an invalid verification status`);
  }
  if (!Array.isArray(product.sources) || product.sources.length === 0) {
    errors.push(`Product "${product.slug}" must cite at least one source`);
  } else {
    for (const source of product.sources) {
      if (!source.label?.trim()) {
        errors.push(`Product "${product.slug}" has a source without a label`);
      }
      if (!source.url && !source.reference) {
        errors.push(`Product "${product.slug}" source "${source.label}" has neither a URL nor a reference`);
      }
      if (source.url && !/^https?:\/\//.test(source.url)) {
        errors.push(`Product "${product.slug}" source "${source.label}" has an invalid URL`);
      }
    }
  }
}

for (const product of products) {
  for (const relatedSlug of product.related ?? []) {
    if (!slugs.has(relatedSlug)) {
      errors.push(`Product "${product.slug}" lists unknown related product "${relatedSlug}"`);
    }
  }
}

if (errors.length > 0) {
  throw new Error(`Product catalogue validation failed:\n- ${errors.join('\n- ')}`);
}
