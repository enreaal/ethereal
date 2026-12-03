import { expect, test } from '@playwright/test';

test.use({ timezoneId: 'UTC' });

test('Garden Vows guests can review the schedule and try the RSVP', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/templates/garden-vows/');
  const header = page.getByRole('banner');
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(page.locator('.template-preview')).toHaveCSS('background-color', 'rgb(244, 240, 223)');
  await expect(page.getByRole('heading', { name: 'Clara & Jules' })).toBeVisible();
  await expect(page.getByText('You’re invited to the wedding of')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Wedding schedule' })).toBeHidden();
  await page.getByRole('link', { name: 'Open invitation' }).click();
  await expect(page.getByText('You’re invited to the wedding of')).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Wedding schedule' })).toBeVisible();
  await page.getByRole('link', { name: 'RSVP' }).click();
  await expect.poll(async () => (await header.boundingBox())?.y).toBe(0);
  await expect(header).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  expect((await page.locator('#rsvp').boundingBox())!.y).toBeGreaterThan((await header.boundingBox())!.height);
  await page.getByLabel('Full name').fill('Alex Rivera');
  await page.getByLabel('Joyfully accepts').check();
  await page.getByRole('button', { name: 'Preview RSVP' }).click();
  await expect(page.getByRole('status')).toHaveText('Demo response for Alex Rivera: Joyfully accepts.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('the floral opening clears and respects reduced motion', async ({ page }) => {
  await page.goto('/templates/garden-vows/');
  const opening = page.locator('.floral-opening');
  await expect(opening).toBeHidden();
  await page.getByRole('link', { name: 'Open invitation' }).click();
  await expect(opening).toHaveCSS('animation-name', 'opening-end');
  await expect(opening).toBeHidden();
  const portrait = page.getByRole('img', { name: 'Bride and groom embracing among white flowers' }).first();
  await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/templates/garden-vows/');
  await page.getByRole('link', { name: 'Open invitation' }).click();
  await expect(opening).toHaveCSS('display', 'none');
});

test('couples can personalize Garden Vows and reload their draft', async ({ page }) => {
  await page.goto('/templates/garden-vows/');
  await page.getByRole('link', { name: 'Open invitation' }).click();
  await page.getByRole('link', { name: 'Make it yours' }).click();
  await page.getByLabel('First name').fill('Sinta');
  await page.getByLabel('Second name').fill('Rama');
  await page.getByLabel('Wedding date').fill('2030-10-05');
  await page.getByRole('button', { name: 'Swap name order' }).click();
  await expect(page.locator('[data-draft-names]')).toHaveText('Rama & Sinta');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(page.getByRole('heading', { name: 'Rama & Sinta' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Rama & Sinta' })).toBeVisible();
  await expect(page.locator('[data-invitation-date]')).toHaveText('Saturday, 5 October 2030');
  await page.goto('/templates/garden-vows/');
  await expect(page.locator('[data-cover-names]')).toHaveText('Rama & Sinta');
});

test('the countdown follows the saved wedding date and ends at the ceremony', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2030-09-14T15:00:00Z'));
  await page.goto('/templates/garden-vows/');
  await page.getByRole('link', { name: 'Open invitation' }).click();
  const countdown = page.locator('[data-countdown]');
  await expect(countdown.locator('dd')).toHaveText(['00', '01', '00', '00']);

  await page.getByRole('link', { name: 'Make it yours' }).click();
  await page.getByLabel('First name').fill('Sinta');
  await page.getByLabel('Second name').fill('Rama');
  await page.getByLabel('Wedding date').fill('2030-09-15');
  await page.getByRole('button', { name: 'Save draft' }).click();
  await expect(countdown.locator('dd')).toHaveText(['01', '01', '00', '00']);

  await page.clock.setFixedTime(new Date('2030-09-15T16:00:00Z'));
  await expect(countdown.getByText('The wedding day has arrived.')).toBeVisible();
});
