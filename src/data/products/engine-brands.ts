import type { Product, SourceRef } from '../types';

/**
 * Engine parts ranges for the five engine manufacturers.
 *
 * Engine series lists are taken verbatim from the old website's product
 * section (supplied screenshot). No part numbers are published there, so
 * `partNumber` is null and the exact part number is confirmed against the
 * customer's engine details. Each record cites the company reference and the
 * manufacturer's official website.
 */

const oldWebsiteRef: SourceRef = {
  kind: 'company-reference',
  label: 'Standard Earthmoving Company — old website "Our Products" section (supplied screenshot)',
  reference: 'references/old website/Screenshot 2026-12-18 010700.png',
};

export const engineBrandProducts: Product[] = [
  {
    slug: 'komatsu-engine-parts',
    name: 'Komatsu Engine Parts',
    partNumber: null,
    brand: 'komatsu',
    category: 'engine-parts',
    featured: true,
    verification: 'reference-listed',
    sources: [
      oldWebsiteRef,
      {
        kind: 'manufacturer',
        label: 'Komatsu official website',
        url: 'https://www.komatsu.com/',
      },
    ],
    description:
      'Quality engine parts for Komatsu earthmoving engines, including pistons, rings, liners, bearings, gaskets and valves.',
    details:
      'Standard Earthmoving Company supplies quality engine parts for Komatsu engines. Engine overhaul kits and individual components can be arranged for the series listed below. Share your engine series, serial number and the parts you need so we can confirm the exact part numbers and availability.',
    compatibility: [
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
    compatibilityNote:
      'Engine series covered by our Komatsu engine parts range, as listed on the company\'s previous website. Share your engine series and serial number to confirm the exact parts for your machine.',
    keywords: ['Komatsu', 'engine parts', 'overhaul kit', 'S4D95', 'S6D95', 'S6D107', 'S6D114', 'S6D125', 'S6D140', 'S6D170'],
    related: ['caterpillar-engine-parts', 'cummins-engine-parts', 'volvo-engine-parts'],
  },
  {
    slug: 'caterpillar-engine-parts',
    name: 'Caterpillar Engine Parts',
    partNumber: null,
    brand: 'caterpillar',
    category: 'engine-parts',
    featured: true,
    verification: 'reference-listed',
    sources: [
      oldWebsiteRef,
      {
        kind: 'manufacturer',
        label: 'Caterpillar official website',
        url: 'https://www.caterpillar.com/',
      },
    ],
    description:
      'Quality engine parts for Caterpillar (CAT) engines, including pistons, rings, liners, bearings, gaskets and valves.',
    details:
      'Standard Earthmoving Company supplies quality engine parts for Caterpillar (CAT) engines. Engine overhaul kits and individual components can be arranged for the series listed below. Share your engine series, serial number and the parts you need so we can confirm the exact part numbers and availability.',
    compatibility: [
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
    compatibilityNote:
      'Engine series covered by our Caterpillar engine parts range, as listed on the company\'s previous website. Share your engine series and serial number to confirm the exact parts for your machine.',
    keywords: ['Caterpillar', 'CAT', 'engine parts', 'overhaul kit', 'C4.4', 'C6.6', 'C7', 'C9', 'C11', 'C13', 'C15', 'C18', 'C27', '3300', '3400', '3500'],
    related: ['komatsu-engine-parts', 'cummins-engine-parts', 'isuzu-engine-parts'],
  },
  {
    slug: 'cummins-engine-parts',
    name: 'Cummins Engine Parts',
    partNumber: null,
    brand: 'cummins',
    category: 'engine-parts',
    featured: true,
    verification: 'reference-listed',
    sources: [
      oldWebsiteRef,
      {
        kind: 'manufacturer',
        label: 'Cummins official website',
        url: 'https://www.cummins.com/',
      },
    ],
    description:
      'Quality engine parts for Cummins diesel engines, including pistons, rings, liners, bearings, gaskets and valves.',
    details:
      'Standard Earthmoving Company supplies quality engine parts for Cummins engines. Engine overhaul kits and individual components can be arranged for the series listed below. Share your engine series, serial number and the parts you need so we can confirm the exact part numbers and availability.',
    compatibility: [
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
    compatibilityNote:
      'Engine series covered by our Cummins engine parts range, as listed on the company\'s previous website. Share your engine series and serial number to confirm the exact parts for your machine.',
    keywords: ['Cummins', 'engine parts', 'overhaul kit', 'QSC8.3', 'QSL9', 'QSM11', 'QSN14', 'QSK23', 'QST30', 'KT', 'NT'],
    related: ['komatsu-engine-parts', 'caterpillar-engine-parts', 'isuzu-engine-parts'],
  },
  {
    slug: 'volvo-engine-parts',
    name: 'Volvo Engine Parts',
    partNumber: null,
    brand: 'volvo',
    category: 'engine-parts',
    featured: true,
    verification: 'reference-listed',
    sources: [
      oldWebsiteRef,
      {
        kind: 'manufacturer',
        label: 'Volvo official website',
        url: 'https://www.volvo.com/',
      },
    ],
    description:
      'Quality engine parts for Volvo engines, including pistons, rings, liners, bearings, gaskets and valves.',
    details:
      'Standard Earthmoving Company supplies quality engine parts for Volvo engines. Engine overhaul kits and individual components can be arranged for the series listed below. Share your engine series, serial number and the parts you need so we can confirm the exact part numbers and availability.',
    compatibility: [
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
    compatibilityNote:
      'Engine series covered by our Volvo engine parts range, as listed on the company\'s previous website. Share your engine series and serial number to confirm the exact parts for your machine.',
    keywords: ['Volvo', 'engine parts', 'overhaul kit', 'D4D', 'D6D', 'D7D', 'D12D', 'D13', 'D16D', 'TAD', 'TWD'],
    related: ['komatsu-engine-parts', 'caterpillar-engine-parts', 'isuzu-engine-parts'],
  },
  {
    slug: 'isuzu-engine-parts',
    name: 'Isuzu Engine Parts',
    partNumber: null,
    brand: 'isuzu',
    category: 'engine-parts',
    featured: true,
    verification: 'reference-listed',
    sources: [
      oldWebsiteRef,
      {
        kind: 'manufacturer',
        label: 'Isuzu official website',
        url: 'https://www.isuzu.co.jp/world/',
      },
    ],
    description:
      'Quality engine parts for Isuzu diesel engines, including pistons, rings, liners, bearings, gaskets and valves.',
    details:
      'Standard Earthmoving Company supplies quality engine parts for Isuzu engines. Engine overhaul kits and individual components can be arranged for the series listed below. Share your engine series, serial number and the parts you need so we can confirm the exact part numbers and availability.',
    compatibility: ['4BG1', '6BG1', '4HK1', '6HK1', '6SD1', '6WG1'],
    compatibilityNote:
      'Engine series covered by our Isuzu engine parts range, as listed on the company\'s previous website. Share your engine series and serial number to confirm the exact parts for your machine.',
    keywords: ['Isuzu', 'engine parts', 'overhaul kit', '4BG1', '6BG1', '4HK1', '6HK1', '6SD1', '6WG1'],
    related: ['komatsu-engine-parts', 'cummins-engine-parts', 'caterpillar-engine-parts'],
  },
];
