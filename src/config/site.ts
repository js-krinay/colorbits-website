// Business details. A `null` value is not rendered anywhere on the site.
// TODO(client): fill in every null and confirm every claim below.
export const site = {
  name: 'Colorbits Australia',
  url: 'https://colorbits.com.au',
  // false = staging: pages carry noindex and robots.txt disallows crawling.
  launched: true,
  phone: '+61 450 577 747',
  phoneHref: 'tel:+61450577747',
  // Same number is on WhatsApp; wa.me opens a chat with it in the app or web.
  whatsappHref: 'https://wa.me/61450577747',
  email: 'info@colorbits.com.au' as string | null,
  location: null as string | null,
  hours: null as string | null,
  abn: null as string | null,
  socials: {
    instagram: 'https://www.instagram.com/colorbitsaus/' as string | null,
    facebook: 'https://www.facebook.com/share/1EU4A17J82/' as string | null,
  },
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
] as const;

export const quoteHref = '/contact#quote';
