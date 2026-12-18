/**
 * Catalogue data model.
 *
 * Products live in plain TypeScript/JSON-compatible data files and are
 * validated at build time (see src/data/products/index.ts). Adding a new
 * product is a matter of appending one record to a product file — routes,
 * cards, search/filter indexes, related products, sitemap entries and
 * structured data are all generated from this data.
 */

/** Where a piece of product / brand information came from. */
export interface SourceRef {
  /** Human-readable label shown on the product page. */
  label: string;
  kind: 'company-reference' | 'reference-image' | 'manufacturer' | 'brand-official' | 'industry-reference';
  /** Public URL when the source is online (http/https). */
  url?: string;
  /** Path inside the supplied references folder for offline company material. */
  reference?: string;
}

/**
 * Verification status of a product record:
 * - `verified`: the product itself was confirmed against an official manufacturer/brand source.
 * - `reference-listed`: identifiable in the company's supplied references; part number and
 *   exact fitment are confirmed on enquiry.
 * - `unverified`: listed for enquiry only, with no supporting source.
 */
export type VerificationStatus = 'verified' | 'reference-listed' | 'unverified';

/** A brand we deal in. `engine` brands are the machinery manufacturers. */
export interface Brand {
  /** URL-safe identifier, used as /brands/[slug] and in filters. */
  id: string;
  name: string;
  /** "engine" = machinery/engine manufacturer, "component" = parts brand. */
  group: 'engine' | 'component';
  /** Path under src/assets/images (resolved through src/lib/images.ts). */
  logo?: string;
  /** Where the logo file was obtained (official site or supplied brand reference). */
  logoSource?: SourceRef;
  /** Official brand or manufacturer website. */
  officialWebsite?: string;
  /** Short, factual description of what we offer under this brand. */
  summary: string;
  /**
   * Engine series verified from the supplied company references.
   * Only populate where the company explicitly lists the series.
   */
  engineSeries?: string[];
  /** Optional link to the manufacturer, not required. */
  notes?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Product {
  /** URL-safe identifier, used as /products/[slug]. */
  slug: string;
  name: string;
  /**
   * Verified part number. Use `null` when a part number has not been
   * verified — never invent or guess one. The UI shows "On enquiry" and
   * asks the customer for their engine/model details instead.
   */
  partNumber: string | null;
  /**
   * References Brand.id. `null` when the brand is not identifiable from
   * the company's references (for example generic engine overhaul kits).
   */
  brand: string | null;
  /** References Category.id */
  category: string;
  /** Short description shown on cards and in meta descriptions. */
  description: string;
  /** Longer, optional detail shown on the product page. */
  details?: string;
  /**
   * Verified compatible engine series or machinery models. Empty when the
   * fitment is confirmed per enquiry.
   */
  compatibility: string[];
  /** Clarifying note about fitment / how compatibility is confirmed. */
  compatibilityNote?: string;
  /**
   * Optional product photo path (under src/assets/images). When omitted,
   * the brand logo is shown as a visual placeholder.
   */
  image?: string;
  imageAlt?: string;
  /** Highlight on the homepage. */
  featured?: boolean;
  /** Optional explicit related product slugs; falls back to same brand/category. */
  related?: string[];
  /** Extra search keywords (e.g. common abbreviations). */
  keywords?: string[];
  /** Sources that support this product record (company references, manufacturer sites). */
  sources: SourceRef[];
  /** How well this product is verified — displayed on the product page. */
  verification: VerificationStatus;
}
