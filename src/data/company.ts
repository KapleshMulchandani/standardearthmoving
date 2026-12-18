/**
 * Company details taken from the supplied reference material (old website).
 * Keep this as the single source of truth for contact information.
 */
export const company = {
  name: 'Standard Earthmoving Company',
  shortName: 'SEC',
  foundedYear: 1976,
  tagline: 'Earthmoving machinery & engine parts',
  description:
    'Since 1976, Standard Earthmoving Company has specialised in supplying quality machinery and engine parts for earthmoving and construction equipment.',
  phoneDisplay: '+91 93234 29447',
  phoneRaw: '+919323429447',
  whatsappNumber: '919323429447',
  email: 'stdeartmovingco@yahoo.co.in',
  website: 'https://standardearthmoving.com',
  address: {
    lines: [
      'Shop No. 10, 1st Floor, Lifescapes Arihant',
      '(Hendre Building), Prathna Samaj,',
      'V.P. Road, Girgaon,',
    ],
    locality: 'Girgaon',
    city: 'Mumbai',
    region: 'Maharashtra',
    postalCode: '400004',
    country: 'India',
    full: 'Shop No. 10, 1st Floor, Lifescapes Arihant (Hendre Building), Prathna Samaj, V.P. Road, Girgaon, Mumbai - 400004, India',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Lifescapes+Arihant%2C+Prathna+Samaj%2C+V.P.+Road%2C+Girgaon%2C+Mumbai+400004',
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Brands', href: '/brands' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;
