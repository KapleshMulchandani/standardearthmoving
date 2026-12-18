import { brands } from '../data/brands';
import { categories } from '../data/categories';
import { products } from '../data/products';
import type { Brand, Category, Product } from '../data/types';

export { brands, categories, products };

const brandById = new Map(brands.map((brand) => [brand.id, brand]));
const categoryById = new Map(categories.map((category) => [category.id, category]));
const productBySlug = new Map(products.map((product) => [product.slug, product]));

export function getBrand(id: string): Brand {
  const brand = brandById.get(id);
  if (!brand) throw new Error(`Unknown brand: ${id}`);
  return brand;
}

/** Brand for a product, or null for unbranded kit records. */
export function getProductBrand(product: Pick<Product, 'brand'>): Brand | null {
  return product.brand ? getBrand(product.brand) : null;
}

export function getCategory(id: string): Category {
  const category = categoryById.get(id);
  if (!category) throw new Error(`Unknown category: ${id}`);
  return category;
}

export function getProduct(slug: string): Product | undefined {
  return productBySlug.get(slug);
}

export function getProductOrThrow(slug: string): Product {
  const product = productBySlug.get(slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
}

export function getEngineBrands(): Brand[] {
  return brands.filter((brand) => brand.group === 'engine');
}

export function getComponentBrands(): Brand[] {
  return brands.filter((brand) => brand.group === 'component');
}

/** Products belonging to a brand (engine or component). */
export function getProductsByBrand(brandId: string): Product[] {
  return products.filter((product) => product.brand === brandId);
}

/** Products in a category. */
export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((product) => product.category === categoryId);
}

/** Categories and brands that actually have products (used by filters). */
export function getFilterBrands(): Brand[] {
  const ids = new Set(products.map((product) => product.brand).filter((id): id is string => id !== null));
  return brands.filter((brand) => ids.has(brand.id));
}

export function getFilterCategories(): Category[] {
  const ids = new Set(products.map((product) => product.category));
  return categories.filter((category) => ids.has(category.id));
}

export function countProductsByBrand(brandId: string): number {
  return getProductsByBrand(brandId).length;
}

export function countProductsByCategory(categoryId: string): number {
  return getProductsByCategory(categoryId).length;
}

export function countProductsByBrandAndCategory(brandId: string, categoryId: string): number {
  return products.filter((p) => p.brand === brandId && p.category === categoryId).length;
}

/**
 * Related products: explicit `related` slugs first, then same brand, then
 * same category, never including the product itself.
 */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const result: Product[] = [];
  const seen = new Set<string>([product.slug]);

  const add = (candidate: Product | undefined) => {
    if (!candidate || seen.has(candidate.slug) || result.length >= limit) return;
    seen.add(candidate.slug);
    result.push(candidate);
  };

  for (const slug of product.related ?? []) add(getProduct(slug));
  for (const candidate of products) {
    if (product.brand && candidate.brand === product.brand) add(candidate);
  }
  for (const candidate of products) {
    if (candidate.category === product.category) add(candidate);
  }
  return result;
}

/** Lower-case search haystack for a product (name, part number, brand, etc.). */
export function getSearchText(product: Product): string {
  const brand = getProductBrand(product)?.name ?? '';
  const category = getCategory(product.category).name;
  return [
    product.name,
    product.partNumber ?? '',
    brand,
    category,
    ...product.compatibility,
    ...(product.keywords ?? []),
  ]
    .join(' ')
    .toLowerCase();
}
