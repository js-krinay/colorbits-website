// Quote option tuples, kept free of zod so client islands that only list options stay small.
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
