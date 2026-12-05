import type { PRODUCT_TYPES } from '@/lib/quote-schema';
import type { Fabric, GarmentKind } from '@/components/garments/Garment';
import { quoteHref } from '@/config/site';

// Catalog copy for Home, Services and Products. Written fresh; describes methods, not promises.
// Never add prices, minimums, turnaround, machine specs, delivery areas or customer names here
// without the client's sign-off.

export type Field = 'paper' | 'cotton' | 'teal' | 'coral' | 'orange' | 'mustard' | 'navy';
export const INK = { teal: '#40a19a', coral: '#ea7a6c', orange: '#efa54e', mustard: '#dea436', navy: '#21435f' } as const;
// Halftone ink that reads on each field: teal and navy knock out, warm dots only multiply onto warm fields.
export const toneInk = { paper: 'teal', cotton: 'teal', teal: 'navy', coral: 'navy', orange: 'coral', mustard: 'navy', navy: 'teal' } as const satisfies Record<Field, keyof typeof INK>;
// Which garment illustrates an item, and the print on it. Labels stay generic: never a real company.
export type Art = { kind: GarmentKind; fabric: Fabric; print: 'waves' | 'type' | 'badge'; label?: string; inks?: string[] };

export type Service = { slug: string; name: string; summary: string; body: string[]; field: Field };
export type Product = {
  slug: string;
  name: string;
  summary: string;
  examples: string[];
  quoteProduct?: (typeof PRODUCT_TYPES)[number];
  /** Products without a garment (stationery, promo, placement) get a drawn treatment on the page. */
  art?: Art;
};

export const services: Service[] = [
  {
    slug: 'screen-printing',
    field: 'teal',
    name: 'Screen printing',
    summary: 'Ink pushed through a mesh screen, one colour at a time, for a bold, solid print that lasts.',
    body: [
      'Each colour in your artwork gets its own screen. We lay the colours down one pass after another until the design is complete, so every shirt in the run comes out matching.',
      'It suits strong graphics, logos and type with a limited number of colours, and it really pays off on bigger runs where the set-up is shared across many garments.',
      'The ink sits in the fabric rather than on top of it, so the print stays soft, bright and hard-wearing wash after wash.',
    ],
  },
  {
    slug: 'embroidery',
    field: 'navy',
    name: 'Embroidery',
    summary: 'Your logo stitched in thread for a raised, textured finish that looks sharp and wears well.',
    body: [
      'We convert your logo into a stitch file, then sew it straight into the garment. The result is raised, crisp and built to handle daily wear and plenty of washing.',
      'Embroidery is the classic choice for polos, work shirts, caps, beanies and jackets, anywhere you want a finish that feels a step up from print.',
      'Fine detail and very small text can be tricky in thread, so we check your artwork first and suggest tweaks if something won’t stitch cleanly.',
    ],
  },
  {
    slug: 'digital-transfers',
    field: 'coral',
    name: 'Digital transfers',
    summary: 'Full-colour artwork printed onto film and heat-pressed onto the garment.',
    body: [
      'Your design is printed in full colour onto a transfer film, then pressed onto the garment with heat. Gradients, photos and lots of colours are no problem.',
      'Because there are no screens to set up, transfers are a good fit for small runs, one-offs, sample pieces and orders where every garment carries a different name or number.',
      'They work on a wide range of fabrics, including some that are awkward to screen print.', // TODO(client): confirm which fabrics they press
    ],
  },
  {
    slug: 'bulk-screen-printing',
    field: 'orange',
    name: 'Bulk screen printing',
    summary: 'Large runs of the same design, printed consistently from the first garment to the last.',
    body: [
      'When you need a lot of the same thing, such as event tees, team kits, staff uniforms or a merch drop, screen printing in bulk keeps every piece consistent.',
      'Set-up is done once and shared across the whole order, which is why bigger quantities are usually where screen printing makes the most sense.',
      'Tell us your quantities, sizes and deadline up front and we’ll plan the run around them.', // TODO(client): confirm bulk capacity and any volume pricing before saying more
    ],
  },
  {
    slug: 'relabelling',
    field: 'cotton',
    name: 'Relabelling',
    summary: 'Swap the maker’s label for your own so the garment carries your brand, inside and out.',
    body: [
      'Starting a clothing label? Relabelling replaces the original neck tag with your own branding, so a blank garment becomes part of your range.',
      'Options can include a printed inside-neck label with your logo and care details, or a sewn-in label you supply.', // TODO(client): confirm which relabelling options they offer
      'It pairs naturally with screen printing or transfers on the outside, so the whole piece is finished in one go.',
    ],
  },
  {
    slug: 'custom-branded-merch',
    field: 'mustard',
    name: 'Custom branded merch',
    summary: 'Branded extras beyond apparel: bags, stubby holders, stationery and giveaways.',
    body: [
      'Merch puts your name in people’s hands at events, trade shows, launches and club days. We can brand a whole range alongside your apparel.',
      'Think tote bags, stubby holders, pens, notebooks and other promotional items, each decorated with the method that suits the item best.',
      'Keep your apparel and merch in one order so the colours and logo match across everything.',
    ],
  },
];

export const products: Product[] = [
  {
    slug: 't-shirts',
    name: 'T-shirts',
    summary: 'The everyday canvas for your logo, from staff tees to event shirts and merch drops.',
    examples: ['Crew necks and V-necks', 'Long sleeves', 'Fitted and relaxed cuts', 'Kids’ sizes', 'Organic and heavyweight blanks'],
    quoteProduct: 'T-shirts',
    art: { kind: 'tee', fabric: 'white', print: 'type', label: 'YOUR LOGO', inks: [INK.navy, INK.coral, INK.mustard] },
  },
  {
    slug: 'hoodies-crewnecks',
    name: 'Hoodies & crewnecks',
    summary: 'Warm layers for teams, schools and brands, with plenty of room for front and back prints.',
    examples: ['Pullover hoodies', 'Zip hoodies', 'Crewneck sweatshirts', 'Leavers’ and team jumpers'],
    quoteProduct: 'Hoodies / Crewnecks',
    art: { kind: 'hoodie', fabric: 'heather', print: 'badge', label: 'TEAM NAME' },
  },
  {
    slug: 'polos-corporate',
    name: 'Polos & corporate wear',
    summary: 'Neat, professional pieces for front-of-house staff, with an embroidered logo on the chest.',
    examples: ['Polo shirts', 'Business shirts', 'Knitwear', 'Soft-shell jackets and vests'],
    quoteProduct: 'Polos / Corporate wear',
    art: { kind: 'polo', fabric: 'navy', print: 'badge', label: 'TEAM NAME', inks: [INK.teal, INK.mustard, INK.coral] },
  },
  {
    slug: 'uniforms-workwear',
    name: 'Uniforms, workwear & hi-vis',
    summary: 'Hard-wearing gear for trades and crews, branded so your team is easy to spot on site.',
    examples: ['Work shirts and drill', 'Hi-vis shirts and vests', 'Jackets', 'Hospitality aprons'],
    quoteProduct: 'Uniforms & Workwear / Hi-vis',
    art: { kind: 'workwear', fabric: 'hivis', print: 'type', label: 'CREW', inks: [INK.navy, INK.teal] },
  },
  {
    slug: 'headwear',
    name: 'Headwear',
    summary: 'Caps, bucket hats and beanies, usually embroidered for a clean, raised logo.',
    examples: ['Baseball and trucker caps', 'Bucket hats', 'Beanies', 'Visors'],
    quoteProduct: 'Hats / Caps / Beanies',
    art: { kind: 'cap', fabric: 'navy', print: 'waves' },
  },
  {
    slug: 'tote-bags',
    name: 'Tote bags',
    summary: 'Reusable bags that carry your brand around town long after the event is over.',
    examples: ['Cotton and canvas totes', 'Shopping bags', 'Drawstring bags'],
    quoteProduct: 'Tote bags',
    art: { kind: 'tote', fabric: 'natural', print: 'type', label: 'YOUR LOGO', inks: [INK.navy, INK.coral] },
  },
  {
    slug: 'stubby-holders',
    name: 'Stubby holders',
    summary: 'A proper Aussie giveaway for clubs, weddings, buck’s parties and work functions.',
    examples: ['Neoprene stubby holders', 'Can coolers', 'Full-colour wraparound designs'],
    quoteProduct: 'Stubby holders',
    art: { kind: 'stubby', fabric: 'black', print: 'waves' },
  },
  {
    slug: 'stationery',
    name: 'Stationery',
    summary: 'Branded desk items for offices, conferences and welcome packs.',
    examples: ['Pens', 'Notebooks', 'Lanyards', 'Mouse pads'], // TODO(client): confirm which stationery items they supply
    quoteProduct: 'Stationery',
  },
  {
    slug: 'promotional-products',
    name: 'Promotional products',
    summary: 'Giveaways and keepsakes for trade shows, launches and community events.',
    examples: ['Drink bottles and mugs', 'Keyrings', 'Stickers', 'Event packs'], // TODO(client): confirm which promo items they supply
    quoteProduct: 'Promotional products',
  },
  {
    slug: 'logo-placement',
    name: 'Logo placement',
    summary: 'Where your logo goes changes how it reads. We’ll help you pick the right spot and size.',
    examples: ['Left chest', 'Front centre', 'Full back', 'Sleeve', 'Back of neck', 'Cap front and side'],
  },
];

// Header art per blog post, keyed by post id.
export const postArt: Record<string, Art & { field: Field }> = {
  'screen-printing-vs-embroidery-vs-transfers': { field: 'mustard', kind: 'polo', fabric: 'white', print: 'badge', label: 'TEAM NAME' },
  'preparing-artwork-for-printing': { field: 'coral', kind: 'tote', fabric: 'natural', print: 'waves' },
  'choosing-garments-for-team-uniforms': { field: 'teal', kind: 'workwear', fabric: 'hivis', print: 'type', label: 'CREW', inks: [INK.navy, INK.coral] },
};

export const quoteLink = (p: { quoteProduct?: string }) =>
  p.quoteProduct ? `/contact?product=${encodeURIComponent(p.quoteProduct)}#quote` : quoteHref;
