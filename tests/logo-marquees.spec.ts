import { expect, test } from '@playwright/test';

const clients = [
  'Marianas Open', 'AIRE Services', 'Cornerstone Accounting', 'Make-A-Wish Guam and CNMI',
  'Guam International Airport Authority', 'Hafaloha', 'Code School of Guam',
];
const products = ['HafaPass', 'HafaGolf', 'HåfaGPT', 'Hafa Recipes', 'TraceBuddy', 'Hafa Code'];

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

test('each logo is available once in named accessible lists', async ({ page }) => {
  await page.goto('/');
  const proof = page.getByRole('region', { name: 'Guam client proof' });
  await expect(proof.getByRole('list')).toHaveCount(2);
  const clientList = proof.getByRole('list', { name: 'Built with Guam teams' });
  const productList = proof.getByRole('list', { name: 'Our products' });
  await expect(clientList.getByRole('listitem')).toHaveCount(7);
  await expect(productList.getByRole('listitem')).toHaveText(products);
  for (const name of clients) await expect(proof.getByRole('img', { name, exact: true })).toHaveCount(1);

  await expect(proof.locator('ul[aria-hidden="true"]')).toHaveCount(2);
  await expect(proof.locator('ul[aria-hidden="true"] a, ul[aria-hidden="true"] button, ul[aria-hidden="true"] [tabindex]')).toHaveCount(0);
  for (const logo of await proof.locator('img').all()) {
    await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
});

test('motion runs slowly and pauses on hover, keyboard focus, and a persistent toggle', async ({ page }) => {
  await page.goto('/');
  const rows = page.locator('.logo-marquee');
  const tracks = rows.locator('.logo-marquee-track');
  const toggle = page.getByRole('button', { name: 'Pause logo scrolling' });
  await rows.first().scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(tracks.first()).toHaveCSS('animation-play-state', 'running');
  await expect(tracks.first()).toHaveCSS('animation-duration', '56s');
  await expect(tracks.nth(1)).toHaveCSS('animation-duration', '48s');

  await rows.first().hover();
  await expect(tracks.first()).toHaveCSS('animation-play-state', 'paused');
  await page.mouse.move(0, 0);
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await expect(tracks.first()).toHaveCSS('animation-play-state', 'paused');
  await expect(tracks.nth(1)).toHaveCSS('animation-play-state', 'paused');
  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');

  await page.keyboard.press('Tab');
  await expect(toggle).not.toBeFocused();
  await expect(tracks.first()).toHaveCSS('animation-play-state', 'paused');
  await toggle.press('Space');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.keyboard.press('Tab');
  await expect(tracks.first()).toHaveCSS('animation-play-state', 'running');
});

test('both moving rows fit inside one copy of the logo sequence at responsive widths', async ({ page }) => {
  await page.goto('/');
  const rows = page.locator('.logo-marquee');
  await expect(rows).toHaveCount(2);
  for (const width of [390, 970, 990, 991, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const row of await rows.all()) {
      const track = row.locator('.logo-marquee-track');
      expect(await row.evaluate((viewport) => viewport.clientWidth)).toBeLessThan(
        await track.evaluate((element) => element.clientWidth / 2),
      );
    }
  }
});

test('touch holds a moving row in place until release', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, hasTouch: true, viewport: { width: 390, height: 844 } });
  try {
    await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
    const page = await context.newPage();
    await page.goto('/');
    const row = page.locator('.logo-marquee').first();
    const track = row.locator('.logo-marquee-track');
    await row.scrollIntoViewIfNeeded();
    if (browser.browserType().name() === 'chromium') {
      const [box, cdp] = await Promise.all([row.boundingBox(), context.newCDPSession(page)]);
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart', touchPoints: [{ x: box!.x + 30, y: box!.y + box!.height / 2 }],
      });
      await expect(track).toHaveCSS('animation-play-state', 'paused');
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } else {
      await row.dispatchEvent('pointerdown', { pointerType: 'touch' });
      await expect(track).toHaveCSS('animation-play-state', 'paused');
      await row.dispatchEvent('pointerup', { pointerType: 'touch' });
    }
    await expect(track).toHaveCSS('animation-play-state', 'running');
  } finally {
    await context.close();
  }
});

test('reduced-motion keeps all the marks visible and static at phone and desktop widths', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Pause logo scrolling' })).toHaveCount(0);
    for (const row of await page.locator('.logo-marquee').all()) {
      const track = row.locator('.logo-marquee-track');
      await expect(track).toHaveCSS('animation-name', 'none');
      await expect(track).toHaveCSS('transform', 'none');
      await expect(row.locator('ul[aria-hidden="true"]')).toBeHidden();
      const frame = (await row.boundingBox())!;
      for (const logo of await row.getByRole('listitem').all()) {
        const box = (await logo.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(frame.x);
        expect(box.x + box.width).toBeLessThanOrEqual(frame.x + frame.width + 1);
        expect(box.y + box.height).toBeLessThanOrEqual(frame.y + frame.height + 1);
      }
    }
  }
});

test('the public payroll card keeps the entire capture in frame', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ['/', '/work/']) {
      await page.goto(path);
      const card = page.locator('.story-media[data-image="cornerstone-home"] img');
      await card.scrollIntoViewIfNeeded();
      await expect(card).toHaveCSS('object-fit', 'contain');
      await expect.poll(() => card.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
  }
});
