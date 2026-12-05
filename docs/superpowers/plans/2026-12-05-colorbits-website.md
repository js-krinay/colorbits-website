# Colorbits Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Five-page Colorbits Australia marketing site with a Turnstile-protected quote form that emails enquiries, deployed on Vercel.

**Architecture:** Astro static pages; one on-demand endpoint (`/api/quote`) via the Vercel adapter. shadcn React components hydrate only for the quote form, the hero quote starter and the mobile menu. Shared zod schema validates on client and server.

**Tech Stack:** Astro 7, @astrojs/react, @astrojs/vercel, Tailwind CSS 4 (`@tailwindcss/vite`), shadcn (CLI 4), zod 4, react-hook-form, resend, vitest, @playwright/test. pnpm.

**Spec:** `docs/superpowers/specs/2026-12-05-colorbits-website-design.md`
**Visual direction:** `.impeccable/surfaces/` brief for `src/pages/index.astro` (direction contract) and `PRODUCT.md`. Every page task reads both and builds in that world; `reference/craft-floor.md` of the Impeccable skill is the quality floor.

## Global Constraints

- Phone `+61 450 577 747`, href `tel:+61450577747`, visible in header on every page.
- Palette (from logo): teal `#40A19A`, coral `#EA7A6C`, orange `#EFA54E`, mustard `#DEA436`, navy `#21435F`, charcoal `#303034`, light `#F6F6F6`.
- No images from thescreenhouse.com.au; no testimonials; no prices, minimums, turnaround or rush surcharges stated as fact (mark `TODO(client)` in `src/config/site.ts`).
- Business details that are `null` in `src/config/site.ts` are not rendered.
- Australian English in body copy; brand name is "Colorbits".
- No secrets committed (public repo). Server env: `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`. Public env: `PUBLIC_TURNSTILE_SITE_KEY`.
- WCAG 2.2 AA: contrast on every brand colour, labelled fields, keyboard-operable, `prefers-reduced-motion` respected.
- Staging: `noindex` meta + `robots.txt` disallow while `site.launched === false`.
- Parallel subagents never run `git commit`; the controller commits each task.

## Review Focus

1. Quote endpoint called with missing env vars → 503 `{ok:false,error:"unavailable"}`, form shows phone fallback, input kept. (Task 2 test `returns 503 when env is incomplete`.)
2. Customer types newlines/CRLF in name fields → no header injection in email subject. (Task 2 test `strips line breaks from subject`.)
3. Oversized or non-JSON body → 400/413, never 500. (Task 2 tests `rejects non-JSON body`, `rejects body over 10KB`.)
4. "Other" product chosen with no description → field error, not silent submit. (Task 1 schema test `requires productOther when productType is Other`.)
5. Turnstile token expired/missing → 403 and the widget resets so the visitor can retry. (Task 2 test `returns 403 when captcha fails`; Task 3 E2E `captcha failure shows retry message`.)

---

### Task 1: Foundation (controller, sequential)

**Files:**
- Create: project scaffold (`package.json`, `astro.config.mjs`, `tsconfig.json`, `components.json`), `src/styles/global.css`, `src/config/site.ts`, `src/lib/quote-schema.ts`, `src/layouts/Base.astro`, `src/components/site/Header.astro`, `src/components/site/Footer.astro`, `src/components/site/MobileMenu.tsx`, world primitives named in the direction contract under `src/components/world/`, `public/robots.txt`, `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `.gitignore`, `README.md`
- Test: `src/lib/quote-schema.test.ts`

**Interfaces — Produces:**
- `site` from `src/config/site.ts`: `{ name: 'Colorbits Australia'; url: string; launched: boolean; phone: '+61 450 577 747'; phoneHref: 'tel:+61450577747'; email: string|null; location: string|null; hours: string|null; abn: string|null; socials: { instagram: string|null; facebook: string|null } }`
- `nav`: `[{href:'/',label:'Home'},{href:'/services',label:'Services'},{href:'/products',label:'Products'},{href:'/about',label:'About'},{href:'/contact',label:'Get a quote'}]`
- `src/lib/quote-schema.ts`: `PRODUCT_TYPES`, `QUANTITIES`, `SUPPLY_OPTIONS`, `BRANDS`, `DECORATION_METHODS`, `PLACEMENTS`, `COLOUR_COUNTS`, `DEADLINES` (readonly string tuples, values verbatim from the spec's form section, quantity ranges non-overlapping); `quoteSchema` (zod object); `type QuoteInput`.
  Fields: `firstName`, `lastName` (1–80), `email` (email, ≤254), `phone` (6–30, `/^[0-9+()\-\s]+$/`), `productType` (enum), `productOther` (≤120, required iff `productType === 'Other'`), `quantity` (enum), `supplyGarments?`, `brand?`, `decoration?` (enums), `placements` (array of PLACEMENTS, default `[]`), `colourCount?`, `neededBy?` (enums), `message?` (≤2000), `turnstileToken` (1–2048).
- `Base.astro` props: `{ title: string; description: string }`; renders header, footer, `noindex` when `!site.launched`.
- Tailwind theme tokens for the palette exposed as `bg-teal`, `bg-coral`, `bg-orange`, `bg-mustard`, `bg-navy`, `text-charcoal`, `bg-paper` plus shadcn semantic tokens mapped per the direction contract.

- [ ] **Step 1:** Scaffold Astro (minimal template), add `@astrojs/react`, `@astrojs/vercel`, Tailwind 4 vite plugin, run `pnpm dlx shadcn@latest init`, add shadcn `button input label select checkbox radio-group textarea form`.
- [ ] **Step 2: Write failing schema tests** in `src/lib/quote-schema.test.ts`: `accepts a complete valid quote`, `requires productOther when productType is Other`, `rejects phone with letters`, `rejects unknown productType`, `rejects message over 2000 chars`, `defaults placements to empty array`.
- [ ] **Step 3:** Run `pnpm vitest run src/lib/quote-schema.test.ts` → FAIL (module missing).
- [ ] **Step 4:** Implement `quote-schema.ts` (use `.superRefine` for the productOther rule).
- [ ] **Step 5:** Run tests → PASS.
- [ ] **Step 6:** Build tokens, fonts, Base layout, header (logo, nav, click-to-call, quote button), footer, mobile menu island, world primitives, per the direction contract. `pnpm astro build` passes.
- [ ] **Step 7:** `git init`, commit, `gh repo create colorbits-website --public --source . --push`.

### Task 2: Quote endpoint (parallel)

**Files:**
- Create: `src/lib/turnstile.ts`, `src/lib/quote-email.ts`, `src/lib/quote-handler.ts`, `src/pages/api/quote.ts`
- Test: `src/lib/turnstile.test.ts`, `src/lib/quote-email.test.ts`, `src/lib/quote-handler.test.ts`

**Interfaces:**
- Consumes: `quoteSchema`, `QuoteInput` (Task 1).
- Produces:
  - `verifyTurnstile(token: string, secret: string, ip?: string, fetchImpl?: typeof fetch): Promise<boolean>` — POST form-encoded to `https://challenges.cloudflare.com/turnstile/v0/siteverify`; `true` only when response JSON `success === true`; any network/parse error → `false`.
  - `buildQuoteEmail(q: QuoteInput): { subject: string; text: string }` — subject `Quote request: {firstName} {lastName} – {productType}, {quantity}` with CR/LF removed; text lists every field with its label, `—` when empty, placements comma-joined.
  - `handleQuote(rawBody: string, env: QuoteEnv, deps: { verify: typeof verifyTurnstile; send: (msg: {from:string;to:string;replyTo:string;subject:string;text:string}) => Promise<void> }, ip?: string): Promise<{ status: number; body: { ok: boolean; error?: 'invalid'|'captcha'|'unavailable'|'send_failed'|'too_large'; fieldErrors?: Record<string,string[]> } }>`
  - `type QuoteEnv = { TURNSTILE_SECRET_KEY?: string; RESEND_API_KEY?: string; QUOTE_TO_EMAIL?: string; QUOTE_FROM_EMAIL?: string }`
  - `POST /api/quote` (`export const prerender = false`) — wraps `handleQuote` with real Resend `send`, reads env via `import.meta.env`, IP from `x-forwarded-for` first entry. Error bodies never include internal messages.

- [ ] **Step 1: Write failing tests:**
  - turnstile: `returns true when siteverify says success`, `returns false when siteverify says failure`, `returns false on network error`, `sends secret, response and remoteip`.
  - email: `subject includes name product and quantity`, `strips line breaks from subject`, `text lists every field with dash for empty`.
  - handler: `returns 503 when env is incomplete`, `rejects body over 10KB` (413 `too_large`), `rejects non-JSON body` (400 `invalid`), `returns 400 with fieldErrors for invalid input`, `returns 403 when captcha fails` (send not called), `returns 502 when send throws`, `returns 200 and sends with replyTo customer email`.
- [ ] **Step 2:** `pnpm vitest run src/lib` → FAIL.
- [ ] **Step 3:** Implement the four files to the interfaces above. Order inside `handleQuote`: size → env → JSON parse → schema → captcha → send.
- [ ] **Step 4:** `pnpm vitest run src/lib` → PASS.
- [ ] **Step 5:** Report changed files to controller (no commit).

### Task 3: Quote form + hero quote starter (parallel)

**Files:**
- Create: `src/components/quote/QuoteForm.tsx`, `src/components/quote/QuoteStarter.tsx`, `src/components/quote/Turnstile.tsx`
- Test: `tests/e2e/quote.spec.ts`

**Interfaces:**
- Consumes: option tuples + `quoteSchema` (Task 1); `POST /api/quote` response shape (Task 2).
- Produces:
  - `<QuoteForm siteKey={string|undefined} phone={string} phoneHref={string} />` (used `client:load` on Contact). Reads `?product=` and `?qty=` from URL to prefill. When `siteKey` is undefined, renders the form with a notice that online quotes are temporarily unavailable plus the phone link, and disables submit.
  - `<QuoteStarter />` (used `client:visible` on Home): product select + quantity select + "Start my quote" → navigates to `/contact?product=…&qty=…#quote`.
  - `<Turnstile siteKey onToken onExpire />`: loads `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit` once, exposes `reset()` via ref.
  - States: idle, submitting (button disabled, label "Sending…"), success (replaces form with confirmation naming next step), error per `error` code: `captcha` → "Verification failed, please try again" + widget reset; others → "Couldn't send your request. Call us on {phone}." Input kept on error.
- Visual vocabulary from the direction contract; shadcn primitives restyled into it.

- [ ] **Step 1: Write failing E2E** `tests/e2e/quote.spec.ts` (Playwright, dev server, `PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA` test key, `/api/quote` mocked with `page.route`): `submits a valid quote and shows confirmation`, `shows field errors when required fields are empty`, `reveals other-product field when Other chosen`, `captcha failure shows retry message` (mock returns 403 captcha), `server error shows phone fallback and keeps input` (mock 502), `quote starter prefills contact form`.
- [ ] **Step 2:** `pnpm playwright test tests/e2e/quote.spec.ts` → FAIL.
- [ ] **Step 3:** Implement the three components with react-hook-form + `zodResolver(quoteSchema)`.
- [ ] **Step 4:** Run E2E → PASS (needs Task 6's contact page; until it lands, mount on a temporary `src/pages/_test-quote.astro` and delete it after).
- [ ] **Step 5:** Report files (no commit).

### Task 4: Home page (parallel)

**Files:** Create `src/pages/index.astro`, `src/components/home/*.astro`.
**Interfaces:** Consumes `Base`, `site`, world primitives (Task 1), `QuoteStarter` (Task 3, mount by import path `@/components/quote/QuoteStarter`), service/product lists from `src/content/catalog.ts` (Task 5).
**Sections (spec order):** first viewport per direction contract with QuoteStarter as the working action; value strip (4 items, claims marked TODO(client) in config); services overview (6, linking `/services#<slug>`); products overview (linking `/products#<slug>`); how it works (enquire → proof/artwork check → print → deliver); closing quote CTA.
- [ ] **Step 1:** Build page. **Step 2:** `pnpm astro build` passes; `pnpm astro check` clean. **Step 3:** Report files.

### Task 5: Services + Products pages and catalog content (parallel)

**Files:** Create `src/content/catalog.ts`, `src/pages/services.astro`, `src/pages/products.astro`.
**Interfaces — Produces:** `services: {slug:string; name:string; summary:string; body:string[]}[]` (6, spec list), `products: {slug:string; name:string; summary:string; examples:string[]}[]` (10, spec list). Each section has `id={slug}` and ends with a link to `/contact?product=<matching PRODUCT_TYPES value>#quote` where one matches.
- [ ] **Step 1:** Write catalog copy fresh (no reference-site text). **Step 2:** Build both pages. **Step 3:** `pnpm astro build` passes. **Step 4:** Report files.

### Task 6: About, Contact, 404 (parallel)

**Files:** Create `src/pages/about.astro`, `src/pages/contact.astro`, `src/pages/404.astro`.
**Interfaces:** Contact mounts `<QuoteForm client:load siteKey={import.meta.env.PUBLIC_TURNSTILE_SITE_KEY} phone={site.phone} phoneHref={site.phoneHref} />` inside `id="quote"`; shows phone, and email/hours/location only when non-null. About: placeholder story marked `TODO(client)` in a content constant, no invented history.
- [ ] **Step 1:** Build pages. **Step 2:** `pnpm astro build` passes. **Step 3:** Report files.

### Task 7: Logo SVG (parallel)

**Files:** Create `src/assets/logo.svg`, `src/assets/logo-mark.svg`, `public/favicon.svg`.
Redraw from the PNG at `docs/brand/logo-source.png`: wordmark (rounded geometric sans, `#303034`), "AUSTRALIA" tracked caps, five-shape wave mark in the palette with light gaps between shapes. `logo-mark.svg` = wave mark only; favicon = mark on transparent.
- [ ] **Step 1:** Draw. **Step 2:** Render PNG of the SVG next to the source and compare visually. **Step 3:** Report files.

### Task 8: Integrate, review, finish (controller)

- [ ] **Step 1:** Commit each parallel task's files separately with conventional messages.
- [ ] **Step 2:** `pnpm vitest run && pnpm playwright test && pnpm astro check && pnpm astro build` → all pass.
- [ ] **Step 3:** Impeccable: `first-viewport` capture, `detect --json`, finish reviewer, fix round, documenter (DESIGN.md).
- [ ] **Step 4:** Whole-branch code review subagent; fix real findings.

### Task 9: Deploy (controller)

- [ ] **Step 1:** `vercel link` (new project `colorbits-website`), connect GitHub repo.
- [ ] **Step 2:** Set any env vars available; absent keys leave the form in its "call us" state (fail closed).
- [ ] **Step 3:** `vercel deploy --prod`; smoke: every page 200, `/api/quote` POST `{}` → 503 or 400 JSON, phone link present.
- [ ] **Step 4:** Share URL; list GoDaddy DNS records (Vercel domain + Resend) and the keys the user must add.
