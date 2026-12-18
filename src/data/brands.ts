import type { Brand, SourceRef } from './types';

const referenceBrands: SourceRef = {
  kind: 'reference-image',
  label: 'Brand logo supplied in company references (Brands we deal)',
  reference: 'references/old website/Screenshot 2026-12-18 010705.png',
};

/**
 * Brands taken from the supplied references.
 * - Engine manufacturers and their engine series come from the old website's
 *   "Our Products" section (screenshot 010700).
 * - Component brands come from the "Brands we deal" section (screenshot 010705).
 * - Logos are sourced from each brand's official website where a usable asset
 *   could be confirmed; otherwise the genuine logo from the company references
 *   is retained and the source is recorded in `logoSource`.
 */
export const brands: Brand[] = [
  // --- Engine manufacturers -------------------------------------------------
  {
    id: 'komatsu',
    name: 'Komatsu',
    group: 'engine',
    logo: 'brands/komatsu.png',
    logoSource: {
      kind: 'brand-official',
      label: 'Komatsu official logo (komatsu.com)',
      url: 'https://www.komatsu.com/',
    },
    officialWebsite: 'https://www.komatsu.com/',
    summary:
      'Quality engine parts for Komatsu earthmoving engines, covering the series listed below.',
    engineSeries: [
      'S4D95',
      'S6D95',
      'S6D107',
      'S6D114',
      'S6D125',
      'S6D125E3',
      'S6D125E5',
      'S6D140',
      'S6D140E3',
      'S6D140E5',
      'S6D170',
      'S6D170E3',
      'S6D170E5',
    ],
  },
  {
    id: 'caterpillar',
    name: 'Caterpillar',
    group: 'engine',
    logo: 'brands/caterpillar.png',
    logoSource: referenceBrands,
    officialWebsite: 'https://www.caterpillar.com/',
    summary:
      'Quality engine parts for Caterpillar (CAT) engines, covering the series listed below.',
    engineSeries: [
      'C4.2',
      'C4.4',
      'C6.4',
      'C6.6',
      'C7',
      'C7.1',
      'C9',
      'C11',
      'C13',
      'C15',
      'C18',
      'C27',
      '3300 Series',
      '3400 Series',
      '3500 Series',
    ],
  },
  {
    id: 'cummins',
    name: 'Cummins',
    group: 'engine',
    logo: 'brands/cummins.png',
    logoSource: referenceBrands,
    officialWebsite: 'https://www.cummins.com/',
    summary:
      'Quality engine parts for Cummins diesel engines, covering the series listed below.',
    engineSeries: [
      'QSC8.3',
      'QSL9',
      'QSL9.3',
      'QSM11',
      'QSN14',
      'QSK23',
      'QST30',
      'KT Series',
      'NT Series',
    ],
  },
  {
    id: 'volvo',
    name: 'Volvo',
    group: 'engine',
    logo: 'brands/volvo.png',
    logoSource: referenceBrands,
    officialWebsite: 'https://www.volvo.com/',
    summary:
      'Quality engine parts for Volvo engines and machines, covering the series listed below.',
    engineSeries: [
      'D4D',
      'D4E',
      'D6D',
      'D6E',
      'D7D',
      'D7E',
      'D12D',
      'D13A',
      'D13F',
      'D13K',
      'D16D',
      'TAD Series',
      'TWD Series',
    ],
  },
  {
    id: 'isuzu',
    name: 'Isuzu',
    group: 'engine',
    logo: 'brands/isuzu.png',
    logoSource: {
      kind: 'brand-official',
      label: 'Isuzu wordmark logo (official brand site)',
      url: 'https://www.isuzu.co.jp/world/',
    },
    officialWebsite: 'https://www.isuzu.co.jp/world/',
    summary:
      'Quality engine parts for Isuzu diesel engines, covering the series listed below.',
    engineSeries: ['4BG1', '6BG1', '4HK1', '6HK1', '6SD1', '6WG1'],
  },

  // --- Component brands -----------------------------------------------------
  {
    id: 'fp-diesel',
    name: 'FP Diesel',
    group: 'component',
    logo: 'brands/fp-diesel.png',
    logoSource: referenceBrands,
    summary:
      'FP Diesel engine components for diesel applications. Share your requirement and we will confirm availability.',
  },
  {
    id: 'ks',
    name: 'KS',
    group: 'component',
    logo: 'brands/ks.png',
    logoSource: referenceBrands,
    officialWebsite: 'https://www.kolbenschmidt.com/',
    summary:
      'KS (Kolbenschmidt) engine components. Share your engine details or part number and we will confirm availability.',
  },
  {
    id: 'ctp',
    name: 'CTP',
    group: 'component',
    logo: 'brands/ctp.png',
    logoSource: referenceBrands,
    officialWebsite: 'https://www.costex.com/',
    summary:
      'CTP Quality Products replacement parts. Share your requirement and we will confirm availability.',
  },
  {
    id: 'kmp-brand',
    name: 'KMP Brand',
    group: 'component',
    logo: 'brands/kmp-brand.png',
    logoSource: {
      kind: 'brand-official',
      label: 'KMP Brand official logo (kmpbrand.com)',
      url: 'https://www.kmpbrand.com/',
    },
    officialWebsite: 'https://www.kmpbrand.com/',
    summary:
      'KMP Brand engine components and overhaul kits for diesel engines. Share your requirement and we will confirm availability.',
  },
  {
    id: 'rik',
    name: 'RIK',
    group: 'component',
    logo: 'brands/rik.png',
    logoSource: referenceBrands,
    summary:
      'RIK engine components. Share your requirement and we will confirm availability.',
  },
  {
    id: 'matto',
    name: 'Matto',
    group: 'component',
    logo: 'brands/matto.png',
    logoSource: referenceBrands,
    summary:
      'Matto engine components. Share your requirement and we will confirm availability.',
  },
  {
    id: 'mahle',
    name: 'MAHLE',
    group: 'component',
    logo: 'brands/mahle.png',
    logoSource: {
      kind: 'brand-official',
      label: 'MAHLE official logo (mahle.com)',
      url: 'https://www.mahle.com/',
    },
    officialWebsite: 'https://www.mahle.com/',
    summary:
      'MAHLE engine components. Share your requirement and we will confirm availability.',
  },
  {
    id: 'jinford',
    name: 'Jinford',
    group: 'component',
    logo: 'brands/jinford.png',
    logoSource: referenceBrands,
    summary:
      'Jinford engine components. Share your requirement and we will confirm availability.',
  },
  {
    id: 'elring',
    name: 'Elring',
    group: 'component',
    logo: 'brands/elring.png',
    logoSource: {
      kind: 'brand-official',
      label: 'Elring official logo (elring.com)',
      url: 'https://www.elring.com/',
    },
    officialWebsite: 'https://www.elring.com/',
    summary:
      'Elring engine gaskets and sealing components. Share your requirement and we will confirm availability.',
  },
];
