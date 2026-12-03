import { expect, test } from '@playwright/test';

test('the birthday AR card has a printable target and a readable message', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /AR Cards/ }).click();
  await expect(page.getByRole('heading', { name: 'Birthday AR Card' })).toBeVisible();
  await expect(page).toHaveURL(/\/#ar-card$/);
  await expect(page.getByRole('img', { name: 'QR code to open this AR card' })).toBeVisible();
  const card = page.getByRole('article', { name: 'Printable birthday card' });
  await expect(card.getByRole('img', { name: 'Colorful party balloons' })).toBeVisible();
  const target = await page.request.get('/ar-cards/birthday.mind');
  expect(target.ok()).toBe(true);
  expect((await target.body()).length).toBeGreaterThan(1000);
  await page.getByRole('link', { name: /Read the message/ }).click();
  await expect(page).toHaveURL(/#message$/);
  await expect(page.getByRole('heading', { name: 'Happy birthday!' })).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(card).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Birthday AR Card' })).toBeHidden();
  await page.emulateMedia({ media: 'screen' });
  await page.goto('/ar-cards/');
  await expect(page.getByRole('heading', { level: 1, name: 'Birthday AR Card' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open camera' })).toBeVisible();
});

test('the homepage carousel rotates automatically without arrows', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const carousel = page.getByRole('region', { name: 'Website templates and AR cards' });
  const cardHeading = carousel.getByRole('heading', { name: 'Birthday AR Card' });
  await expect(carousel.getByRole('button', { name: 'Previous slide' })).toHaveCount(0);
  await expect(carousel.getByRole('button', { name: 'Next slide' })).toHaveCount(0);
  await expect(cardHeading).toBeHidden();
  const progress = carousel.getByRole('button', { name: 'Pause carousel' });
  await expect(progress).toHaveText('');
  await page.clock.fastForward(3000);
  await expect(progress.locator('[data-rotation-fill]')).not.toHaveCSS('transform', 'matrix(0, 0, 0, 1, 0, 0)');
  await page.clock.fastForward(3100);
  await expect(cardHeading).toBeVisible();
  await page.clock.fastForward(6100);
  await expect(cardHeading).toBeHidden();
  await page.clock.fastForward(6100);
  await expect(cardHeading).toBeVisible();
  await page.getByRole('button', { name: 'Pause carousel' }).click();
  await page.clock.fastForward(6000);
  await expect(cardHeading).toBeVisible();
});

test('the full AR card and hero progress fit on a short desktop screen', async ({ page }) => {
  await page.setViewportSize({ width: 894, height: 623 });
  await page.goto('/');
  await page.getByRole('link', { name: /AR Cards/ }).click();
  const card = page.getByRole('article', { name: 'Printable birthday card' });
  await expect(card).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('button', { name: 'Play carousel' })).toBeInViewport({ ratio: 0.95 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(894);
  await page.goto('/ar-cards/');
  await expect(card).toBeInViewport({ ratio: 1 });
});
