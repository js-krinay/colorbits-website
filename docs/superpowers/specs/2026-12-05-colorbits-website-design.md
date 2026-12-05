# Colorbits Australia — marketing website design

Date: 2026-12-05
Status: draft, awaiting approval

## Intent

Colorbits Australia decorates custom apparel and merch (screen printing,
embroidery, digital transfers) for local businesses, clubs, events and small
brands. The client pointed at <https://thescreenhouse.com.au> as the reference:
same business, same kind of site.

The site has one job: turn visitors into quote requests that arrive in the
client's inbox with enough detail to price the job.

## Goals

- A five-page marketing site that explains what Colorbits does and drives every
  visitor to the quote form.
- A quote form that captures what's needed to price a job (fields below), is
  protected by Cloudflare Turnstile, and emails each enquiry to the client.
- A colour theme built from the Colorbits logo.
- Visual design and theme produced through the Impeccable skill.

## Non-goals

- No database, CMS, accounts, CMS-driven content, e-commerce, payments or
  online ordering.
- No per-service or per-product sub-pages for now (decided: option A, five
  pages). They can be added later once there is real content for each.
- No artwork/file upload on the form (the reference form has none; files are
  exchanged by email after first contact).

## Anti-goals (a failure even if it works)

- Looking like a clone of The Screen House. Borrow its structure and form, not
  its look.
- Using The Screen House's photos, owner photos, testimonials or prices as if
  they were Colorbits'.
- Fabricated testimonials or reviews. No testimonials section until real ones
  exist.
- Supplier brand logos (AS Colour, Gildan, etc.) shown unless Colorbits
  actually stocks them.
- Enquiries silently lost: a failed send must show the visitor an error and a
  fallback (phone number), never a fake success.

## Constraints

- Stack: Astro, Tailwind CSS, shadcn/ui (user's choice).
- Code: public GitHub repo (user's choice). Nothing secret is committed; all
  keys live in Vercel environment variables.
- Hosting: Vercel (user's choice). Captcha: Cloudflare Turnstile (user's
  choice; Turnstile works on any host, it doesn't need Cloudflare DNS).
- No database (user's choice).
- Domain: `colorbits.com.au`, DNS on GoDaddy and staying there. The user adds
  any records needed by hand.
- Contact phone: +61 450 577 747.
- Email is sent with Resend from an address on `colorbits.com.au` (e.g.
  `quotes@colorbits.com.au`). Resend needs its domain-verification records
  (DKIM TXT, and SPF TXT + MX on its sending subdomain) added at GoDaddy; Vercel
  needs its apex/`www` records added at GoDaddy. Exact values come from each
  dashboard during setup.
- Vercel's free Hobby plan is for non-commercial use only; a business site
  belongs on a Pro plan (or the client's own Pro team).
- Media: no images taken from thescreenhouse.com.au. Use licensed stock
  (e.g. Unsplash) placeholders until the client supplies photos of their own
  work.

## Approaches considered

How a submitted quote reaches the client:

1. **Cloudflare only.** Email via Cloudflare's `send_email` binding. First
   pick, then ruled out: it requires the domain's DNS on Cloudflare, and
   `colorbits.com.au` stays on GoDaddy. The user also chose Vercel hosting.
2. **Vercel + Resend — chosen.** Astro site on Vercel; one serverless endpoint
   verifies the Turnstile token, validates fields, and emails the enquiry via
   Resend with Reply-To set to the customer. Works with DNS on GoDaddy. Resend
   free tier (3,000/month) is far above expected enquiry volume.
3. **Hosted form backend (Formspree, Web3Forms).** No server code, but these
   bring their own captcha rather than Turnstile and add cost. Dropped.

(Sending through the client's own mailbox over SMTP was also possible but
needs a stored mailbox password and depends on their mail provider; Resend is
simpler and has delivery logs.)

Page structure: five pages (chosen) vs. ~22 pages mirroring the reference's
per-service/per-product pages vs. one long page. Five pages chosen because
there is no unique content per service/product yet; thin near-duplicate pages
hurt search more than they help.

## Decided

### Pages

1. **Home** — hero with "Get a free quote" CTA; value strip (communication,
   Australia-wide delivery, reliable turnaround, one-stop shop); services
   overview (6 tiles); products overview; how-it-works / minimums summary;
   quote CTA band.
2. **Services** — a section each: screen printing, embroidery, digital
   transfers, bulk screen printing, relabelling, custom branded merch.
3. **Products** — a section each: t-shirts, hoodies/crewnecks, polos/corporate,
   uniforms & workwear/hi-vis, headwear, tote bags, stubby holders,
   stationery, promotional products, logo placement options.
4. **About** — the business story (placeholder copy for the client to replace).
5. **Contact** — the quote form, phone, email, hours, location.

Header on every page: logo, nav, click-to-call phone, "Get a free quote" button
(→ Contact). Footer: short blurb, quick links, contact details, socials.

### Quote form fields

Mirrors the reference form (* = required):

- First name *, Last name *, Email *, Phone *
- Product type *: T-shirts; Hoodies/Crewnecks; Polos/Corporate wear;
  Uniforms & Workwear/Hi-vis; Hats/Caps/Beanies; Tote bags; Stubby holders;
  Stationery; Promotional products; Other (reveals a text field)
  *(builder's call: matches the Products page instead of the reference's
  shorter list)*
- Approximate quantity *: Under 10; 10–24; 25–49; 50–99; 100–199; 200–499;
  500–999; 1000–2999; 3000+ *(builder's call: the reference's ranges overlap)*
- Supply garments?: Yes; No, I'll supply; Not sure
- Preferred brand: options list (client to confirm which brands they stock);
  Not sure
- Decoration method: Screen printing; Embroidery; Digital transfers; Custom
  branded merch; Not sure
- Placement (multi-select): Front centre; Left chest; Back centre; Sleeve; Other
- Number of print colours: 1; 2; 3; 4+; Not sure
- Needed by: Standard; Rush options; Not sure (labels and any surcharges are
  client-confirmed content, not copied from the reference)
- Message (optional, free text)

Behaviour:
- Client-side validation for fast feedback; the server re-validates everything
  (trust boundary) and rejects unknown option values and over-long input.
- Server verifies the Turnstile token with Cloudflare siteverify before sending.
- On success: in-page confirmation. On failure: in-page error naming the phone
  number as fallback; the visitor's input is kept.
- Email to the client: subject includes name and product/quantity; body lists
  every field; Reply-To is the customer's email. User input is escaped/plain
  text in the email.

### Theme (sampled from the logo)

| Role | Colour |
|---|---|
| Teal | `#40A19A` |
| Coral | `#EA7A6C` |
| Orange | `#EFA54E` |
| Mustard | `#DEA436` |
| Navy | `#21435F` |
| Text / charcoal | `#303034` |
| Logo background | `#F6F6F6` |

How these map to shadcn theme tokens (primary, accent, etc.), contrast-safe
tints for text and buttons, and typography are decided in the Impeccable design
pass. The wave mark's flowing shapes are available as a design motif.

### Rendering

Pages are static (prerendered). Only the quote endpoint runs on demand, as a
Vercel serverless function via the Astro Vercel adapter. shadcn
React components load as islands only where interactive (quote form, mobile
menu); everything else ships as plain HTML.

### Secrets and config

Turnstile secret key, Resend API key and destination email come from Vercel
environment variables, never committed (the repo is public). The server
validates they're present at startup of the endpoint and fails closed with a
generic error. Turnstile site key is public config.

### Logo

Only a raster PNG exists. *Builder's call:* redraw it as SVG (wordmark +
wave mark) from the PNG for the user to check against the original; swap in
the client's vector if one turns up.

## Content the client must supply (placeholders until then)

- DNS records at GoDaddy for Vercel and Resend (user adds them)
- Enquiry destination email
- Business location / service area, opening hours
- Socials, ABN
- Brands they stock; minimums, turnaround and rush terms
- Photos of their own work; About-page story

Every placeholder lives in one site config/content file so the client's
details can be filled in in one place.

*Builder's call:* an unset detail is not rendered (no fake hours, ABN or
address on the page), and the LocalBusiness structured data is emitted only
once the address is set. Business claims not yet confirmed by the client
(e.g. "Australia-wide delivery", turnaround times) are marked `TODO(client)`
in that file. Until the client signs off on the content, the site runs on a
staging URL with `noindex`.

## Left to the builder

- Visual direction, layout, typography, and token mapping (via Impeccable).
- Copy wording (written fresh, Screen House used only as a reference for what
  topics to cover).
- Choice of stock photos.
- Astro project structure, Vercel adapter config, form library (shadcn's
  form pattern is the default).
- SEO basics: titles, meta descriptions, Open Graph, sitemap, LocalBusiness
  structured data once address is known.
- Tests: server-side validation and Turnstile/email handling get unit tests;
  one E2E test covers submitting the quote form.
