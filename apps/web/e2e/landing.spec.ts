import { expect, test } from '@playwright/test';

test('shows the pitch and a live demo that updates as you type', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /render any of them from a URL/ })).toBeVisible();

  const title = page.getByLabel('Title', { exact: true });
  await expect(title).toHaveValue('Design your social cards once');
  await title.fill('Hello from the landing page');
  await expect(title).toHaveValue('Hello from the landing page');
  await expect(page.getByRole('img', { name: 'Live preview of the card' })).toBeVisible();
});

test('serves the docs and templates pages', async ({ page }) => {
  await page.goto('/docs');
  await expect(page.getByRole('heading', { name: 'Docs', exact: true })).toBeVisible();
  await page.goto('/templates');
  await expect(page.getByRole('heading', { name: 'Templates', exact: true })).toBeVisible();
});
