import { expect, test } from '@playwright/test';

const projectRoutes = [
  { slug: 'marianas-open', name: 'Marianas Open', topic: 'website', screenCount: 2 },
  { slug: 'cornerstone-payroll', name: 'Cornerstone Payroll', topic: 'payroll', screenCount: 3, demoCount: 3 },
  { slug: 'hafaloha-orders', name: 'Hafaloha Orders', topic: 'events', screenCount: 2 },
  { slug: 'aire-services', name: 'AIRE Services', topic: 'software', screenCount: 3, demoCount: 2 },
  { slug: 'hafagolf', name: 'HafaGolf', topic: 'events', screenCount: 2, demoCount: 1, outcomeCount: 5, ownProduct: true },
  { slug: 'giaa-golf-tournament', name: 'GIAA Golf Tournament', topic: 'events', screenCount: 2, demoCount: 2 },
  { slug: 'hafapass', name: 'HåfaPass', topic: 'events', screenCount: 3, demoCount: 3, ownProduct: true },
  { slug: 'hafa-code', name: 'Hafa Code', topic: 'software', screenCount: 1, ownProduct: true },
  { slug: 'hafagpt', name: 'HåfaGPT', topic: 'ai', screenCount: 2, ownProduct: true },
  { slug: 'hafa-recipes', name: 'Håfa Recipes', topic: 'app', screenCount: 3, demoCount: 3, ownProduct: true },
  { slug: 'tracebuddy', name: 'TraceBuddy', topic: 'app', screenCount: 2, ownProduct: true },
  { slug: 'code-school-of-guam', name: 'Code School of Guam', topic: 'website', screenCount: 1, demoCount: 1, ourSchool: true },
] satisfies {
  slug: string;
  name: string;
  topic: string;
  screenCount: number;
  demoCount?: number;
  outcomeCount?: number;
  ownProduct?: boolean;
  ourSchool?: boolean;
}[];
const origin = 'https://shimizu-technology.com';

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

for (const { slug, name, topic, screenCount, demoCount = 0, outcomeCount = 4, ownProduct, ourSchool } of projectRoutes) {
  test(`${name} has public metadata and the shared project layout`, async ({ page, request }) => {
    const path = `/work/${slug}/`;
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    expect(await response!.text()).not.toMatch(/case stud(?:y|ies)|June 2026|(?:Tell|Contact) Leon|working concept|clickable version/i);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(new RegExp(`^${name} .* Shimizu Technology$`));
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', origin + path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Footer navigation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: ownProduct || ourSchool ? 'What it does' : 'What changed for them', exact: true })).toBeVisible();
    await expect(page.locator('.outcomes li')).toHaveCount(outcomeCount);
    await expect(page.locator('.facts dt')).toHaveText([
      ourSchool ? 'School' : ownProduct ? 'Owner' : 'Client', 'Type', 'Status', ...(slug === 'hafaloha-orders' ? [] : ['Link']),
    ]);
    if (slug === 'giaa-golf-tournament') {
      await expect(page.locator('.facts')).toContainText('Past event');
      await expect(page.locator('.facts a')).toHaveText('Read the tournament recap');
      await expect(page.locator('a[href*="giaa-tournament.com"]')).toHaveCount(0);
    }
    await expect(page.getByRole('heading', { name: /The Challenge|The Result|Who This Is For/ })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'More projects' })).toBeVisible();
    await expect(page.getByRole('link', { name: /^See the project for / })).toHaveCount(3);
    await expect(page.getByRole('link', { name: 'Tell our team about your project' }))
      .toHaveAttribute('href', `/contact/?topic=${topic}`);

    const canonical = origin + path;
    expect(await (await request.get('/sitemap.xml')).text()).toContain(`<loc>${canonical}</loc>`);
    const imagePath = `/images/projects/og-${slug}.png`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', `${name} Project | Shimizu Technology`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', origin + imagePath);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', origin + imagePath);
    expect(await page.locator('meta[property="og:image:alt"]').getAttribute('content')).toContain(`${name} project · `);
    const share = await request.get(imagePath);
    expect(share.headers()['content-type']).toContain('image/png');
    const structured = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())['@graph'];
    expect(structured[0].author).toMatchObject({ '@type': 'Organization', name: 'Shimizu Technology' });
    expect(structured[1].itemListElement[1].item).toBe(canonical);

    const screens = page.locator('.shots img');
    await expect(screens).toHaveCount(screenCount);
    await expect(page.locator('.shots img[alt$="Demo data. All names fictional."]')).toHaveCount(demoCount);
    await expect(page.locator('.screens .demo-note')).toHaveCount(demoCount ? 1 : 0);
    for (const image of await page.locator('main img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
      // The markup names the picture's real shape, so nothing moves when it arrives.
      expect(await image.evaluate((node: HTMLImageElement) => Math.abs(node.naturalWidth / node.naturalHeight - Number(node.getAttribute('width')) / Number(node.getAttribute('height'))))).toBeLessThan(.02);
    }
    expect(errors).toEqual([]);
  });

  for (const width of [320, 375, 390, 430, 1440]) {
    test(`${name} has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(`/work/${slug}/`);
      await page.evaluate(() => document.fonts.ready);
      for (const section of await page.locator('main section').all()) {
        await section.scrollIntoViewIfNeeded();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      }
    });
  }
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every company page shows its content, navigation, and inquiry path', async ({ page }) => {
    for (const path of ['/', '/work/', '/services/', '/services/care/', '/payroll/', '/events/', '/contact/', '/404.html', ...projectRoutes.map(({ slug }) => `/work/${slug}/`)]) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 }), path).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }), path).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Footer navigation' }).getByRole('link', { name: 'Contact' }), path).toBeVisible();
    }
    for (const { slug, name } of projectRoutes) {
      await page.goto(`/work/${slug}/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
      await expect(page.getByRole('heading', { name: 'More projects' })).toBeVisible();
    }
    await page.goto('/contact/');
    await expect(page.getByRole('form', { name: 'Send a project note' }).getByRole('button', { name: 'Send note' })).toBeVisible();
  });
});

test('the browser takes over each finished page without changing it', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(message.text()); });
  for (const path of ['/', '/work/?type=websites', '/services/', '/services/care/', '/payroll/', '/events/', '/contact/?topic=events', '/404.html', ...projectRoutes.map(({ slug }) => `/work/${slug}/`)]) {
    await page.goto(path, { waitUntil: 'networkidle' });
    expect(problems, path).toEqual([]);
  }
});

test('a note typed before the script arrives is still there afterwards', async ({ page }) => {
  let allowScript!: () => void;
  const held = new Promise<void>((resolve) => { allowScript = resolve; });
  await page.route('**/assets/*.js', async (route) => { await held; await route.continue(); });
  await page.goto('/contact/?topic=payroll', { waitUntil: 'commit' });
  await page.getByLabel('Your name').fill('Avery Lindqvist');
  allowScript();
  await expect(page.getByLabel('Topic (optional)')).toHaveValue('Payroll');
  await page.locator('header').getByRole('link', { name: 'Let’s talk' }).filter({ visible: true }).click();
  await expect(page.getByLabel('Email or phone')).toBeFocused();
  await expect(page.getByLabel('Your name')).toHaveValue('Avery Lindqvist');
});

test('Work breadcrumb preserves the filter before the project bundle arrives', async ({ page }) => {
  await page.route('**/assets/main-*.js', (route) => (page.url().includes('/marianas-open/') || route.request().headers().referer?.includes('/marianas-open/') ? route.abort() : route.continue()));
  await page.goto('/work/?type=websites');
  await page.getByRole('link', { name: 'See the project for Marianas Open' }).click();
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link');
  await expect(breadcrumb).toHaveAttribute('href', /\/work\/\?type=websites$/);
  await breadcrumb.click();
  await expect(page).toHaveURL(/\/work\/\?type=websites$/);
  await expect(page.getByRole('group', { name: 'Filter projects by type' }).getByRole('button', { name: 'Websites' }))
    .toHaveAttribute('aria-pressed', 'true');
});

test('client proof uses approved screens and a dated Hafaloha result', async ({ page }) => {
  await page.goto('/work/hafaloha-orders/');
  const outcomes = page.locator('.outcomes');
  await expect(outcomes).toContainText('Common Kings on March 29 and Part 4 with Maoli on July 5, 2025');
  await expect(outcomes).toContainText('850+ VIP orders with 100% fulfillment and zero downtime on March 29, 2025');
  await expect(outcomes).toContainText('Hafaloha, March 2025 concert');
  await expect(page.locator('.facts')).toContainText('Online ordering paused');

  await page.goto('/work/cornerstone-payroll/');
  const payroll = page.locator('.screens');
  await expect(page.locator('.lead img')).toHaveAttribute('src', '/images/work/cornerstone-payroll-home.webp');
  await expect(payroll.locator('img[src^="/images/payroll/"]')).toHaveCount(2);
  await expect(payroll.locator('img[src="/images/work/cornerstone-payroll-sign-in.webp"]')).toBeVisible();
  await expect(page.locator('video, iframe')).toHaveCount(0);
  await expect(page.getByText('A live payroll demo is available on request.')).toBeVisible();
});

test('the shared mobile project menu restores keyboard focus and scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/work/aire-services/');
  const toggle = page.getByRole('button', { name: 'Toggle menu' });
  await toggle.press('Enter');
  const navigation = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(navigation.getByRole('link', { name: 'Services' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(navigation).toBeHidden();
  expect(await page.locator('body').evaluate((body) => body.style.overflow)).not.toBe('hidden');
});

test('the static breadcrumb retains focus when the project bundle hydrates', async ({ page }) => {
  let allowScript!: () => void;
  const delayedScript = new Promise<void>((resolve) => { allowScript = resolve; });
  await page.route('**/assets/main-*.js', async (route) => {
    await delayedScript;
    await route.continue();
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/work/marianas-open/', { waitUntil: 'commit' });
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link');
  try {
    await breadcrumb.focus();
    await expect(breadcrumb).toBeFocused();
  } finally {
    allowScript();
  }

  await page.waitForLoadState('load');
  await expect(breadcrumb).toBeFocused();
  await page.getByRole('button', { name: 'Toggle menu' }).press('Enter');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
});

test('the Work breadcrumb ignores cross-origin, unsupported, and non-Work referrers', async ({ page, baseURL }) => {
  const back = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link');
  for (const referer of [
    'https://example.invalid/work/?type=websites',
    new URL('/work/?type=invalid', baseURL).href,
    new URL('/services/?type=websites', baseURL).href,
  ]) {
    await page.goto('/work/marianas-open/', { referer });
    await expect(back).toHaveAttribute('href', '/work/');
  }
});

