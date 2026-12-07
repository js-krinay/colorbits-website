import { expect, test, type Page } from '@playwright/test';

const PATH = '/';

// client:visible only hydrates once the island scrolls into view; clicks before that are lost.
async function openPreview(page: Page) {
  await page.goto(PATH);
  const preview = page.getByRole('region', { name: 'See your logo printed' });
  await preview.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]', { has: preview })).toHaveCount(0);
  return preview;
}

const status = (page: Page) => page.getByTestId('preview-status');

// Inputs are visually hidden inside their chip label, so click the chip as a visitor would.
async function pick(page: Page, name: string) {
  const radio = page.getByRole('radio', { name, exact: true });
  await radio.locator('xpath=..').click();
  await expect(radio).toBeChecked();
}

test('switches garment and fabric and updates the description', async ({ page }) => {
  await openPreview(page);
  await expect(status(page)).toHaveText(/white tee, screen printed in 3 inks/i);

  await pick(page, 'Hoodie');
  await pick(page, 'Navy');

  await expect(status(page)).toHaveText(/navy hoodie, screen printed in 3 inks/i);
});

test('custom label renders in the print', async ({ page }) => {
  await openPreview(page);

  await page.getByLabel('Label text').fill('Surf Club');

  const print = page.getByTestId('preview-print');
  await expect(print.locator('text', { hasText: 'SURF' }).first()).toBeAttached();
  await expect(print.locator('text', { hasText: 'CLUB' }).first()).toBeAttached();
});

test('rejects a non-image upload with an alert', async ({ page }) => {
  const preview = await openPreview(page);

  await page.getByLabel('Upload your logo').setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('not a logo') });

  await expect(preview.getByRole('alert')).toContainText(/png, jpg, svg or webp/i);
  await expect(page.getByTestId('preview-print').locator('image')).toHaveCount(0);
});

// 1x1 transparent PNG
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

test('accepts a png upload and shows it without any network request', async ({ page }) => {
  const preview = await openPreview(page);
  const sent: string[] = [];
  page.on('request', (req) => {
    if (req.method() !== 'GET') sent.push(`${req.method()} ${req.url()}`);
  });

  await page.getByLabel('Upload your logo').setInputFiles({ name: 'logo.png', mimeType: 'image/png', buffer: PNG });

  await expect(page.getByTestId('preview-print').locator('image').first()).toHaveAttribute('href', /^blob:/);
  await expect(page.getByText('Printed in 3 colours')).toBeVisible();
  await expect(preview.getByRole('alert')).toHaveCount(0);
  await page.waitForTimeout(300);
  expect(sent).toEqual([]);
});

test('quote this links to contact with the mapped product', async ({ page }) => {
  await openPreview(page);

  await pick(page, 'Workwear');
  await pick(page, 'Embroidery');

  const href = await page.getByRole('link', { name: 'Quote this' }).getAttribute('href');
  const url = new URL(href ?? '', 'http://x');
  expect(url.pathname).toBe('/contact');
  expect(url.hash).toBe('#quote');
  expect(url.searchParams.get('product')).toBe('Uniforms & Workwear / Hi-vis');
  expect(url.searchParams.get('method')).toBe('Embroidery');
  expect(url.searchParams.get('colours')).toBe('3');
});

test('quote this carries every preview choice into the quote form', async ({ page }) => {
  await openPreview(page);
  await pick(page, 'Hoodie');
  await pick(page, 'Navy');
  await pick(page, 'Embroidery');

  await page.getByRole('link', { name: 'Quote this' }).click();
  await page.waitForURL(/\/contact\?.*#quote$/);
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);

  await expect(page.getByLabel('Product', { exact: true })).toHaveText('Hoodies / Crewnecks');
  await expect(page.getByLabel(/Decoration method/)).toHaveText('Embroidery');
  await expect(page.getByRole('checkbox', { name: 'Front centre' })).toBeChecked();
  const message = page.getByLabel(/Message/);
  await expect(message).toHaveValue(/Navy hoodie, embroidered in 3 thread colours/);
  await expect(message).toHaveValue(/Coral, Mustard, Navy/);
  await expect(message).toHaveValue(/"YOUR LOGO" in the type style/);
});
