import type { QuoteInput } from './quote-schema';

const show = (v?: string) => v || '—';

export function buildQuoteEmail(q: QuoteInput): { subject: string; text: string } {
  const subject = `Quote request: ${q.firstName} ${q.lastName} – ${q.productType}, ${q.quantity}`.replace(
    /[\r\n]+/g,
    ' ',
  );
  const text = [
    `First name: ${q.firstName}`,
    `Last name: ${q.lastName}`,
    `Email: ${q.email}`,
    `Phone: ${q.phone}`,
    `Product type: ${q.productType}`,
    `Other product: ${show(q.productOther)}`,
    `Quantity: ${q.quantity}`,
    `Supply garments: ${show(q.supplyGarments)}`,
    `Preferred brand: ${show(q.brand)}`,
    `Decoration method: ${show(q.decoration)}`,
    `Placement: ${show(q.placements.join(', '))}`,
    `Print colours: ${show(q.colourCount)}`,
    `Needed by: ${show(q.neededBy)}`,
    '',
    'Message:',
    show(q.message),
  ].join('\n');
  return { subject, text };
}
