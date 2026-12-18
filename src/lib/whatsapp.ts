import { company } from '../data/company';
import type { Product } from '../data/types';

/** Build a wa.me link with a URL-encoded prefilled message. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Product enquiry message. Always includes the product name and a part
 * number line — using the verified part number when we have one, or asking
 * the customer to confirm it when we don't.
 */
export function productEnquiryMessage(product: Pick<Product, 'name' | 'partNumber' | 'brand'>): string {
  const partLine = product.partNumber
    ? `Part Number: ${product.partNumber}`
    : 'Part Number: not published — please confirm the correct part number';
  return [
    `Hello ${company.name}, I would like to enquire about this product:`,
    `Product: ${product.name}`,
    partLine,
    'Please share availability and pricing.',
  ].join('\n');
}

export function productWhatsappUrl(product: Pick<Product, 'name' | 'partNumber' | 'brand'>): string {
  return whatsappUrl(productEnquiryMessage(product));
}

export function generalEnquiryUrl(): string {
  return whatsappUrl(
    `Hello ${company.name}, I have an enquiry about earthmoving machinery and engine parts.`,
  );
}

export function brandEnquiryUrl(brandName: string): string {
  return whatsappUrl(
    `Hello ${company.name}, I would like to enquire about ${brandName} parts. My requirement is:`,
  );
}

export function telUrl(): string {
  return `tel:${company.phoneRaw}`;
}

export function mailUrl(subject?: string, body?: string): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${company.email}${params.length ? `?${params.join('&')}` : ''}`;
}
