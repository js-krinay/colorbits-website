import { z } from 'zod';

import { BRANDS, COLOUR_COUNTS, DEADLINES, DECORATION_METHODS, PLACEMENTS, PRODUCT_TYPES, QUANTITIES, SUPPLY_OPTIONS } from './quote-options';

export { BRANDS, COLOUR_COUNTS, DEADLINES, DECORATION_METHODS, PLACEMENTS, PRODUCT_TYPES, QUANTITIES, SUPPLY_OPTIONS };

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
