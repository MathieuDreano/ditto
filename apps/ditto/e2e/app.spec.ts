import { expect, test, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const status = (page: Page) => page.locator('.dt-statusbar');
const header = (page: Page, name: string) =>
  page
    .locator('.dt-th-leaf')
    .filter({ has: page.locator('.dt-th-label', { hasText: new RegExp(`^${name}$`) }) });

async function openSample(page: Page, title: string) {
  await page.goto('./');
  await page.locator('.app-sample', { hasText: title }).click();
  await expect(page.locator('.dt-row').first()).toBeVisible();
}

test('opens a sample and shows its rows', async ({ page }) => {
  await openSample(page, 'Product catalog');
  await expect(page).toHaveTitle(/Product catalog/);
  await expect(status(page)).toContainText('2,000 rows');
  await expect(page).toHaveURL(/\?sample=products/);
});

test('hides a field, groups, splits and exports', async ({ page }) => {
  await openSample(page, 'Product catalog');
  const fields = page.getByRole('complementary', { name: 'Fields' });

  await expect(header(page, 'reviews')).toBeVisible();
  await fields.getByRole('checkbox', { name: 'Show reviews' }).uncheck();
  await expect(header(page, 'reviews')).toHaveCount(0);

  await header(page, 'brand').click({ button: 'right' });
  await page.getByRole('menuitemcheckbox', { name: /Group rows by brand/ }).click();
  await expect(status(page)).toContainText('7 groups');
  await page.getByRole('button', { name: 'Stop grouping by brand' }).click();
  await expect(status(page)).not.toContainText('groups');

  await fields
    .locator('.dt-field-row')
    .filter({ has: page.locator('.dt-field-label', { hasText: /^variants$/ }) })
    .hover();
  await fields.getByRole('button', { name: 'Split rows on variants' }).click();
  await expect(status(page)).toContainText('from 2,000 records');

  await page.getByRole('button', { name: 'Export' }).click();
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toMatch(/^Product.catalog\.csv$/);
  const csv = await readFile((await download.path())!, 'utf8');
  const [head, ...lines] = csv.trim().split(/\r?\n/);
  expect(head).toContain('brand');
  expect(head).not.toContain('reviews');
  expect(lines.length).toBeGreaterThan(2000);
});

test('restores the last view of the same kind of data', async ({ page }) => {
  await openSample(page, 'Product catalog');
  await header(page, 'brand').click({ button: 'right' });
  await page.getByRole('menuitemcheckbox', { name: /Group rows by brand/ }).click();
  await expect(status(page)).toContainText('7 groups');
  await page.waitForTimeout(600);

  await page.reload();
  await expect(status(page)).toContainText('7 groups');
  await page.getByRole('status').getByRole('button', { name: 'Reset view' }).click();
  await expect(status(page)).not.toContainText('groups');
});

test('explores pasted JSON', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /Paste JSON/ }).click();
  await page
    .getByLabel('JSON to explore')
    .fill('[{"id":1,"tags":["a","b"]},{"id":2,"extra":{"x":true}}]');
  await page.getByRole('button', { name: 'Explore' }).click();
  await expect(status(page)).toContainText('2 rows');
  await expect(header(page, 'extra')).toBeVisible();
});

test('points at the error in an invalid file', async ({ page }) => {
  await page.goto('./');
  await page.getByTestId('file-input').setInputFiles({
    name: 'broken.json',
    mimeType: 'application/json',
    buffer: Buffer.from('[{"a":1},\n{"a":}]'),
  });
  const dialog = page.getByRole('alertdialog');
  await expect(dialog).toContainText('broken.json is not valid JSON');
  await expect(dialog).toContainText('Line 2, column 6');
  await dialog.getByRole('button', { name: 'OK' }).click();
  await expect(dialog).toHaveCount(0);
});

test('lets you pick which list to explore', async ({ page }) => {
  await openSample(page, 'API response');
  const picker = page.getByLabel('Rows from');
  await expect(picker).toHaveValue('array:data.users');
  await expect(status(page)).toContainText('300 rows');
  await picker.selectOption('array:data.teams');
  await expect(status(page)).toContainText('8 rows');
});
