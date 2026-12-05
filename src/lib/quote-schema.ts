import { z } from 'zod';

export const PRODUCT_TYPES = [
  'T-shirts',
  'Hoodies / Crewnecks',
  'Polos / Corporate wear',
  'Uniforms & Workwear / Hi-vis',
  'Hats / Caps / Beanies',
  'Tote bags',
  'Stubby holders',
  'Stationery',
  'Promotional products',
  'Other',
] as const;

export const QUANTITIES = [
  'Under 10',
  '10–24',
  '25–49',
  '50–99',
  '100–199',
  '200–499',
  '500–999',
  '1000–2999',
  '3000+',
] as const;

export const SUPPLY_OPTIONS = ['Yes, please supply garments', "No, I'll supply them", 'Not sure'] as const;

// TODO(client): confirm which brands Colorbits stocks.
export const BRANDS = ['AS Colour', 'Biz Collection', 'Gildan', "JB's Wear", 'Not sure'] as const;

export const DECORATION_METHODS = [
  'Screen printing',
  'Embroidery',
  'Digital transfers',
  'Custom branded merch',
  'Not sure',
] as const;

export const PLACEMENTS = ['Front centre', 'Left chest', 'Back centre', 'Sleeve', 'Other'] as const;

export const COLOUR_COUNTS = ['1', '2', '3', '4+', 'Not sure'] as const;

// TODO(client): confirm turnaround and rush terms before naming any surcharge.
export const DEADLINES = ['Standard turnaround', 'Rush – as soon as possible', 'By a specific date (add in message)', 'Not sure yet'] as const;

const optionalEnum = <T extends readonly [string, ...string[]]>(values: T) =>
  z.enum(values).optional();

export const quoteSchema = z
  .object({
    firstName: z.string().trim().min(1, 'Enter your first name').max(80),
    lastName: z.string().trim().min(1, 'Enter your last name').max(80),
    email: z.email('Enter a valid email address').max(254),
    phone: z
      .string()
      .trim()
      .min(6, 'Enter a phone number')
      .max(30)
      .regex(/^[0-9+()\-\s]+$/, 'Use digits, spaces, + ( ) or -'),
    productType: z.enum(PRODUCT_TYPES, 'Choose a product'),
    productOther: z.string().trim().max(120).optional(),
    quantity: z.enum(QUANTITIES, 'Choose a quantity'),
    supplyGarments: optionalEnum(SUPPLY_OPTIONS),
    brand: optionalEnum(BRANDS),
    decoration: optionalEnum(DECORATION_METHODS),
    placements: z.array(z.enum(PLACEMENTS)).max(PLACEMENTS.length).default([]),
    colourCount: optionalEnum(COLOUR_COUNTS),
    neededBy: optionalEnum(DEADLINES),
    message: z.string().trim().max(2000).optional(),
    turnstileToken: z.string().min(1, 'Please complete the verification').max(2048),
  })
  .superRefine((q, ctx) => {
    if (q.productType === 'Other' && !q.productOther) {
      ctx.addIssue({ code: 'custom', path: ['productOther'], message: 'Tell us what product' });
    }
  });

export type QuoteInput = z.infer<typeof quoteSchema>;
