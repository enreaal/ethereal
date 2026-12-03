import { expect, test } from '@playwright/test';

for (const [slug, heading] of [
  ['garden-vows', 'Clara & Jules'],
  ['for-you', 'Happy birthday, Mia.'],
]) {
  test(`demo ${slug} has its own page`, async ({ page }) => {
    const response = await page.goto(`/templates/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to templates' })).toBeVisible();
  });
}

for (const [slug, cover, story] of [
  ['our-year', 'Our Year', 'A year of little things'],
  ['still-us', 'Still Us', 'Here’s to us.'],
]) {
  test(`${cover} opens its story from the cover`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
    try {
      const page = await context.newPage();
      await page.goto(`/templates/${slug}/`);
      const coverHeading = page.getByRole('heading', { level: 1, name: cover });
      const storyHeading = page.getByRole('heading', { level: 1, name: story });
      await expect(coverHeading).toBeVisible();
      await expect(storyHeading).toBeHidden();
      await page.getByRole('link', { name: 'Open our story' }).press('Enter');
      await expect(page).toHaveURL(/#story$/);
      await expect(storyHeading).toBeVisible();
      await expect(coverHeading).toBeHidden();
      for (const name of ['A note to you', 'Our story', 'Photo album', 'The little things', 'What’s next', 'Anniversary film', 'With love']) {
        const section = page.getByRole('region', { name, exact: true });
        await expect(section).toBeVisible();
        expect(await section.evaluate((element) => element.getBoundingClientRect().height)).toBeGreaterThanOrEqual(720);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
      await page.goBack();
      await expect(coverHeading).toBeVisible();
    } finally {
      await context.close();
    }
  });
}

test('anniversary photos animate on entry and respect reduced motion', async ({ page }) => {
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/templates/our-year/');
    await page.getByRole('link', { name: 'Open our story' }).click();
    const album = page.getByRole('region', { name: 'Photo album' });
    const animations = await album.evaluate(async (section) => {
      const animated = new Set<Element>();
      const observer = new MutationObserver((records) => {
        for (const { target } of records) {
          if (target instanceof HTMLImageElement && target.style.transform) animated.add(target);
        }
      });
      observer.observe(section, { subtree: true, attributeFilter: ['style'] });
      section.scrollIntoView();
      await new Promise((resolve) => setTimeout(resolve, 1100));
      observer.disconnect();
      return animated.size;
    });
    expect(animations).toBe(reducedMotion === 'reduce' ? 0 : 3);
    await album.getByRole('button', { name: 'Next photo' }).click();
    await expect.poll(() => album.getByRole('group', { name: 'Anniversary photos' }).evaluate((track) => track.scrollLeft)).toBeGreaterThan(0);
    await expect(album.getByRole('status')).toHaveText('2 / 3');
  }
});

test('all twelve demo links work with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const cards = page.locator('[data-template] a');
    await expect(cards).toHaveCount(12);
    const links = await cards.evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')!));
    expect(new Set(links).size).toBe(12);
    for (const link of links) {
      expect((await page.goto(link))?.status()).toBe(200);
      const photo = page.locator('.hero-photo:visible, .anniversary-cover img:visible');
      await expect(photo).toBeVisible();
      expect(await photo.evaluate((image: HTMLImageElement) => image.decode().then(() => image.naturalWidth))).toBeGreaterThan(0);
    }
  } finally {
    await context.close();
  }
});

test('the catalogue fits a 320 pixel viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Browse templates' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('search normalizes text and combines with category', async ({ page }) => {
  await page.goto('/');
  const search = page.getByRole('searchbox');
  await search.fill('  GARDEN   botanical  ');
  await expect(page.locator('[data-template]:visible')).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Preview Garden Vows', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Birthdays' }).click();
  await expect(page.getByText('No matching templates')).toBeVisible();
  await page.getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.locator('[data-template]:visible')).toHaveCount(12);
});

test('unknown category falls back to the full collection', async ({ page }) => {
  await page.goto('/?category=unknown');
  await expect(page.getByRole('button', { name: 'All templates' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-template]:visible')).toHaveCount(12);
});

test('filters survive the demo return link and browser Back', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Weddings' }).click();
  await page.getByRole('searchbox').fill('garden');
  for (const [link, method] of [
    ['Preview featured template: Garden Vows', 'link'],
    ['Preview Garden Vows', 'link'],
    ['Preview Garden Vows', 'browser'],
  ]) {
    await page.getByRole('link', { name: link, exact: true }).click();
    if (method === 'link') await page.getByRole('link', { name: 'Back to templates' }).click();
    else await page.goBack();
    await expect(page.getByRole('searchbox')).toHaveValue('garden');
    await expect(page.getByRole('button', { name: 'Weddings' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-template]:visible')).toHaveCount(1);
  }
});
