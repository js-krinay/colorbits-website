import { expect, test, type Page } from '@playwright/test';

const PHONE = '+61 450 577 747';

async function choose(page: Page, label: string | RegExp, option: string) {
  await page.getByLabel(label).click();
  await page.getByRole('option', { name: option, exact: true }).click();
}

// Clicks before React hydrates the island are lost, so wait for Astro to drop the ssr marker.
async function gotoContact(page: Page, path = '/contact') {
  await page.goto(path);
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
}

async function waitForToken(page: Page) {
  await expect(page.locator('input[name="cf-turnstile-response"]')).toHaveValue(/.+/, { timeout: 20_000 });
}

async function fillRequired(page: Page) {
  await page.getByLabel('First name', { exact: true }).fill('Sam');
  await page.getByLabel('Last name', { exact: true }).fill('Lee');
  await page.getByLabel('Email', { exact: true }).fill('sam@example.com');
  await page.getByLabel('Phone', { exact: true }).fill('0400 000 000');
  await choose(page, 'Product', 'T-shirts');
  await choose(page, 'Approximate quantity', '50–99');
}

const submit = (page: Page) => page.getByRole('button', { name: /send my quote request/i }).click();

test.beforeEach(async ({ page }) => {
  await gotoContact(page);
});

test('submits a valid quote and shows confirmation', async ({ page }) => {
  let body: Record<string, unknown> | undefined;
  await page.route('**/api/quote', async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await fillRequired(page);
  await page.getByLabel('Left chest', { exact: true }).check();
  await page.getByLabel(/message/i).fill('Logo on the left chest');
  await waitForToken(page);
  await submit(page);

  await expect(page.getByRole('heading', { name: /request is in/i })).toBeVisible();
  await expect(page.getByText(/reply by email or phone/i)).toBeVisible();
  expect(body).toMatchObject({
    firstName: 'Sam',
    productType: 'T-shirts',
    quantity: '50–99',
    placements: ['Left chest'],
    turnstileToken: expect.any(String),
  });
});

test('shows field errors when required fields are empty', async ({ page }) => {
  let called = false;
  await page.route('**/api/quote', (route) => {
    called = true;
    return route.fulfill({ status: 200, json: { ok: true } });
  });
  await waitForToken(page);
  await submit(page);

  await expect(page.getByText('Enter your first name')).toBeVisible();
  await expect(page.getByText('Enter a valid email address')).toBeVisible();
  await expect(page.getByText('Choose a product')).toBeVisible();
  await expect(page.getByText('Choose a quantity')).toBeVisible();
  await expect(page.getByLabel('First name', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('First name', { exact: true })).toBeFocused();
  expect(called).toBe(false);
});

test('reveals other-product field when Other chosen', async ({ page }) => {
  await expect(page.getByLabel(/what product/i)).toHaveCount(0);
  await choose(page, 'Product', 'Other');
  await expect(page.getByLabel(/what product/i)).toBeVisible();
});

test('captcha failure shows retry message', async ({ page }) => {
  await page.route('**/api/quote', (route) => route.fulfill({ status: 403, json: { ok: false, error: 'captcha' } }));
  await fillRequired(page);
  await waitForToken(page);
  await submit(page);

  await expect(page.getByRole('alert')).toContainText(/verification failed, please try again/i);
  // Widget resets and the test key passes again, so the visitor can retry.
  await waitForToken(page);
  await expect(page.getByLabel('First name', { exact: true })).toHaveValue('Sam');
});

test('server error shows phone fallback and keeps input', async ({ page }) => {
  await page.route('**/api/quote', (route) => route.fulfill({ status: 502, json: { ok: false, error: 'send_failed' } }));
  await fillRequired(page);
  await waitForToken(page);
  await submit(page);

  const alert = page.getByRole('alert');
  await expect(alert).toContainText(`Couldn't send your request. Call us on ${PHONE}.`);
  await expect(alert.getByRole('link', { name: PHONE })).toHaveAttribute('href', 'tel:+61450577747');
  await expect(page.getByLabel('First name', { exact: true })).toHaveValue('Sam');
  await expect(page.getByLabel('Email', { exact: true })).toHaveValue('sam@example.com');
  await expect(page.getByLabel('Product', { exact: true })).toHaveText('T-shirts');
});

test('quote starter prefills contact form', async ({ page }) => {
  await gotoContact(page, '/contact?product=Tote%20bags&qty=50%E2%80%9399');
  await expect(page.getByLabel('Product', { exact: true })).toHaveText('Tote bags');
  await expect(page.getByLabel('Approximate quantity', { exact: true })).toHaveText('50–99');
});

test('logo preview prefills method and colour count', async ({ page }) => {
  await gotoContact(page, '/contact?product=Hoodies%20%2F%20Crewnecks&method=embroidery&colours=5');
  await expect(page.getByLabel('Product', { exact: true })).toHaveText('Hoodies / Crewnecks');
  await expect(page.getByLabel(/Decoration method/)).toHaveText('Embroidery');
  await expect(page.getByRole('radio', { name: '4+' })).toBeChecked();
});

test('maps server field errors onto fields', async ({ page }) => {
  await page.route('**/api/quote', (route) =>
    route.fulfill({ status: 400, json: { ok: false, error: 'invalid', fieldErrors: { email: ['Use a work email'] } } }),
  );
  await fillRequired(page);
  await waitForToken(page);
  await submit(page);

  await expect(page.getByText('Use a work email')).toBeVisible();
  await expect(page.getByLabel('Email', { exact: true })).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Email', { exact: true })).toBeFocused();
});

test('quote starter works as a plain form and lands on contact with prefill', async ({ page }) => {
  await page.goto('/');
  const starter = page.getByRole('form', { name: 'Start a quote' });
  await starter.scrollIntoViewIfNeeded();
  // client:visible: wait for hydration so the submit handler adds the #quote hash.
  await expect(page.locator('astro-island[ssr]', { has: starter })).toHaveCount(0);

  await starter.getByLabel('What are we printing on?').selectOption('Tote bags');
  await starter.getByLabel('Roughly how many?').selectOption('50–99');
  await starter.getByRole('button', { name: 'Start my quote' }).click();

  await page.waitForURL(/\/contact\?/);
  const url = new URL(page.url());
  expect(url.searchParams.get('product')).toBe('Tote bags');
  expect(url.searchParams.get('qty')).toBe('50–99');
  expect(url.hash).toBe('#quote');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
  await expect(page.getByLabel('Product', { exact: true })).toHaveText('Tote bags');
  await expect(page.getByLabel('Approximate quantity', { exact: true })).toHaveText('50–99');
});
