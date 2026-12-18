# Standard Earthmoving Company — Website & Product Catalogue

Corporate website and product catalogue for **Standard Earthmoving Company**, Girgaon, Mumbai — supplying earthmoving machinery and engine parts since 1976.

Built with [Astro](https://astro.build) (static output), TypeScript and Tailwind CSS v4, styled in a navy-blue and industrial-yellow theme. Deployed as a static site to Cloudflare Pages.

## Quick start

Requires **Node.js 22+**.

```bash
npm install
npm run dev        # local dev server at http://localhost:4321
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build locally
npm run check      # Astro / TypeScript diagnostics only
npm run assets     # validate source images, refresh logo/favicon and OG image
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, about, categories, featured products, engine & component brands, how to enquire |
| `/products` | Catalogue with live search (product name & part number), brand and category filters, URL-synced state |
| `/products/[slug]` | Product detail — part number (or "on enquiry"), compatibility, prefilled WhatsApp enquiry, related products |
| `/brands` | All engine manufacturers (with engine series) and component brands |
| `/brands/[slug]` | Brand detail — engine series covered, products or enquiry-only state |
| `/about` | Company story, why choose us, engine coverage, brands, office details |
| `/contact` | Contact cards and an enquiry form that composes a WhatsApp / email message |
| `/credits` | Photo credits (Wikimedia Commons licences) and brand-logo sources |
| `/404` | Not found page (`noindex`) |

Also generated: `sitemap-index.xml`, `robots.txt`, Open Graph image and per-page JSON-LD.

## Editing content

All site content is plain TypeScript data — no CMS or database.

- **Company details, phone, email, navigation** → `src/data/company.ts`
- **Brands** (engine manufacturers with `engineSeries`, component brands, `logoSource`) → `src/data/brands.ts`
- **Categories** (Engine Parts) → `src/data/categories.ts`
- **Products** → `src/data/products/engine-brands.ts`
- **Photo credits** → `src/data/credits.ts`
- **Validation** → `src/data/products/index.ts` checks references (brand/category exist, unique slugs, every product has at least one source and a valid verification status) and fails the build on bad data.

Adding a product is one record in a product file; its route, cards, search/filter index, related products, sitemap entry and structured data are generated automatically.

### Data integrity

Content is based on the supplied company references (`references/old website/`) plus verified research from manufacturer and official brand websites.

- Every product record carries `sources` (each a company reference image or a public URL) and a `verification` status (`verified` | `reference-listed` | `unverified`). The product page shows both under **Sources & verification**.
- No part numbers, specifications or compatibility were present in the source material. Every product therefore uses `partNumber: null` and the UI displays **"On enquiry"**; the team confirms the exact part against the customer's engine series / serial number.
- Compatibility lists contain only engine series explicitly named in the references (the 56 engine series across Komatsu, Caterpillar, Cummins, Volvo and Isuzu).
- The online catalogue lists only the verified engine-brand ranges. No individual component product is listed unless it is supported as an identifiable product by the original company references; component brands without product-level references have enquiry-only brand pages.
- Brands with no product-level information (e.g. Elring, MAHLE, CTP) have brand pages with an enquiry-only state rather than invented listings.
- Illustrative photography is openly licensed and credited on `/credits`; it is labelled as representative, not the exact part supplied. Logos are used to identify brands only, with the trademark disclaimer in the footer.

To add a verified part number later, set `partNumber: '123-4567'` on the product record; the card, detail page, copy-to-enquiry message, search index and JSON-LD update automatically.

### WhatsApp & contact

- WhatsApp number, phone and email are defined once in `src/data/company.ts`.
- `src/lib/whatsapp.ts` builds `wa.me` links. Product enquiries are prefilled with the product name and part number (or "Part number: not published — please confirm").
- The contact form has no backend: it validates fields in the browser and opens WhatsApp (or a `mailto:` draft) with the composed message. Nothing is stored.

## Images

- Curated source images live in `src/assets/images/` — new, openly licensed photographs (Wikimedia Commons, credited on `/credits`) replace the old-website photos, and brand logos are genuine logos from official brand sites / Wikimedia Commons where available (older supplied brand-wall logos retained only where no official asset could be confirmed; each brand records its `logoSource` in `src/data/brands.ts`).
- `scripts/prepare-assets.mjs` validates that all required assets exist, refreshes `public/images/sec-logo.svg` / `favicon.svg` (the company's own artwork) and regenerates `public/og-image.jpg` with the navy/yellow palette.
- Pages use Astro's `<Picture>` to emit responsive **AVIF / WebP** variants at build time via `sharp`.
- `src/lib/images.ts` resolves image names (e.g. `brands/komatsu.png`) through `import.meta.glob`.
- `references/old website/` is retained only as offline source material for product data (cited in each product's `sources`), not as site imagery.

## Deploying to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Pages, connect the repository and use:
   - **Framework preset:** Astro (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 22 (set `NODE_VERSION=22` if needed)
3. No environment variables, functions or server runtime are required — the output is fully static. `public/_headers` sets long-term caching for hashed assets.

The production domain is configured as `site` in `astro.config.mjs` (`https://standardearthmoving.com`), which drives canonical URLs, sitemap and Open Graph URLs.

## Project structure

```
src/
  assets/images/     New curated photos and brand logos (built to AVIF/WebP)
  components/        Header, Footer, ProductCard, BrandLogo, Icon, CtaBand, …
  data/              Company, brands, categories, products, credits (+ build-time validation)
  layouts/           BaseLayout — SEO meta, OG/Twitter, JSON-LD, fonts
  lib/               Catalogue queries, WhatsApp link builders, image lookup
  pages/             Routes listed above
  styles/global.css  Tailwind v4 theme tokens and shared component classes
scripts/
  prepare-assets.mjs Asset validation, logo copy and OG image generation
public/              favicon, logo, og-image, robots.txt, _headers.
```
