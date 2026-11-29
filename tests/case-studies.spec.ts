import { expect, test, type Page } from '@playwright/test';

// Never send real analytics from tests.
test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

const caseStudyRoutes = [
  {
    slug: 'cornerstone-payroll',
    path: '/work/cornerstone-payroll/',
    title: 'Cornerstone Payroll Case Study | Guam Payroll Software | Shimizu Technology',
    canonical: 'https://shimizu-technology.com/work/cornerstone-payroll/',
    ogImage: 'https://shimizu-technology.com/images/case-studies/og-cornerstone-payroll.png',
    h1: 'Guam payroll software for Cornerstone Accounting.',
  },
  {
    slug: 'hafaloha-orders',
    path: '/work/hafaloha-orders/',
    title: 'Hafaloha Orders Case Study | Event Ordering & Fulfillment | Shimizu Technology',
    canonical: 'https://shimizu-technology.com/work/hafaloha-orders/',
    ogImage: 'https://shimizu-technology.com/images/case-studies/og-hafaloha-orders.png',
    h1: '850+ VIP orders, 100% fulfillment, and zero event-day downtime.',
  },
  {
    slug: 'marianas-open',
    path: '/work/marianas-open/',
    title: 'Marianas Open Case Study | Multilingual Tournament Platform | Shimizu Technology',
    canonical: 'https://shimizu-technology.com/work/marianas-open/',
    ogImage: 'https://shimizu-technology.com/images/case-studies/og-marianas-open.png',
    h1: 'One multilingual platform for an international tournament series.',
  },
  {
    slug: 'aire-services',
    path: '/work/aire-services/',
    title: 'AIRE Services Case Study | Aviation Website & Workforce Software | Shimizu Technology',
    canonical: 'https://shimizu-technology.com/work/aire-services/',
    ogImage: 'https://shimizu-technology.com/images/case-studies/og-aire-services.png',
    h1: 'A public aviation website and timekeeping for the AIRE team.',
  },
] as const;

for (const route of caseStudyRoutes) {
  test(`${route.path} renders case study structure, metadata, JSON-LD, images, and contact CTA`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    const response = await page.goto(route.path);
    expect(response?.ok()).toBeTruthy();

    await expect(page).toHaveTitle(route.title);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.h1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', route.canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', route.canonical);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', route.ogImage);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', route.ogImage);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);

    // JSON-LD structured data is valid JSON and matches the canonical route.
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toBeTruthy();
    const parsed = JSON.parse(jsonLd!);
    expect(parsed['@graph'][0].url).toBe(route.canonical);

    await expect(page.getByRole('heading', { name: 'Project facts' })).toBeVisible();
    await expect(page.locator('.cs-facts-grid dt')).toHaveText(
      route.slug === 'hafaloha-orders' ? ['Client', 'Sector', 'Delivered', 'Status'] : ['Client', 'Sector', 'Delivered', 'Status', 'Link'],
    );
    if (route.slug !== 'cornerstone-payroll') {
      await expect(page.locator('.cs-hero-media img')).toHaveAttribute('loading', 'eager');
      await expect(page.getByRole('heading', { name: 'Project gallery' })).toBeVisible();
    }
    await expect(page.getByText('The challenge', { exact: true })).toBeVisible();
    await expect(page.getByText('What we built', { exact: true })).toBeVisible();
    await expect(page.locator('.cs-deliverable figure')).toHaveCount(route.slug === 'aire-services' ? 3 : 2);
    await expect(page.getByText('The result', { exact: true })).toBeVisible();
    await expect(page.getByText('Who this is for')).toBeVisible();

    const topicByStudy = {
      'cornerstone-payroll': 'payroll',
      'marianas-open': 'website',
      'hafaloha-orders': 'events',
      'aire-services': 'software',
    };
    const topic = topicByStudy[route.slug];
    const contactHref = `/contact/?topic=${topic}`;
    const contactCtas = page.locator(`a[href="${contactHref}"]`);
    expect(await contactCtas.count()).toBeGreaterThanOrEqual(2);
    await expect(contactCtas.first()).toBeVisible();

    // Every visible image loads cleanly with explicit dimensions and meaningful alt text.
    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
      expect(await img.getAttribute('alt')).toMatch(/.{20,}/);
      expect(await img.getAttribute('width')).toBeTruthy();
      expect(await img.getAttribute('height')).toBeTruthy();
    }

    if (route.slug === 'cornerstone-payroll') {
      expect(parsed['@graph'][0].headline).toBe(route.h1);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /client portal.*employee app/);
      expect(parsed['@graph'][0].image).toBe(route.ogImage);
      expect(parsed['@graph'][0].description).toMatch(/production.*rolling out/);
    }
    if (route.slug === 'hafaloha-orders') {
      await expect(page.locator('main')).toContainText('Guam brand Hafaloha');
      await expect(page.locator('main')).not.toContainText('Hawaiian businesses');
      await expect(page.locator('.cs-proof-item')).toHaveText([
        '850+VIP orders processed for the June 2026 concert',
        '100%Fulfillment completed',
        'ZeroEvent-day downtime',
      ]);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /850\+.*100%.*zero event-day downtime/i);
      await expect(page.getByText('Fictional demo data · illustrative recreation')).toHaveCount(5);
      await expect(page.locator('a[href*="hafaloha-orders.com"]')).toHaveCount(0);
      await expect(page.locator('blockquote')).toContainText('valuable perk and adds to the VIP experience');
    }

    expect(errors).toEqual([]);
  });

  for (const width of [320, 375, 390, 430]) {
    test(`${route.path} has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(route.path);
      await page.evaluate(() => document.fonts.ready);

      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        `horizontal overflow at top of ${route.path} (${width}px)`,
      ).toBe(true);

      for (const section of await page.locator('main section').all()) {
        await section.scrollIntoViewIfNeeded();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
          `horizontal overflow inside section of ${route.path} (${width}px)`,
        ).toBe(true);
      }
    });
  }
}

async function expectPayrollPublicContent(page: Page) {
  const main = page.getByRole('main');
  await expect(main.locator('video, #workflow-explorer')).toHaveCount(0);
  await expect(main.locator('img')).toHaveCount(3);
  await expect(main.getByRole('img', { name: 'Cornerstone Payroll CP logo' })).toHaveAttribute('src', '/images/cornerstone-payroll-cp.svg');
  await expect(main.getByRole('heading', { name: 'Project gallery' })).toHaveCount(0);
  const stills = main.locator('.cs-deliverable figure');
  await expect(stills).toHaveCount(2);
  for (const [index, name] of [/^Client portal pay-period summary/, /^Employee app home screen/].entries()) {
    const still = stills.nth(index);
    const img = still.getByRole('img', { name });
    await expect(still.getByText('Demo data · all names fictional', { exact: true })).toBeVisible();
    await expect(img).toHaveAttribute('loading', 'lazy');
    await expect(img).toHaveAttribute('src', index === 0 ? '/images/payroll/employer-review.webp' : '/images/payroll/employee-home.webp');
    await expect(still.locator('figcaption')).toBeVisible();
    await expect(still.locator('a, button, input, textarea')).toHaveCount(0);
  }
  await expect(main.getByText('A live demo is available on request.', { exact: false })).toBeVisible();
  await expect(main.getByRole('link', { name: 'Payroll product overview' })).toHaveAttribute('href', '/payroll/');
  const payrollCtas = main.getByRole('link', { name: 'Talk about payroll' });
  await expect(payrollCtas).toHaveCount(2);
  for (const cta of await payrollCtas.all()) {
    await expect(cta).toHaveAttribute('href', '/contact/?topic=payroll');
  }
  await expect(main.getByRole('link', { name: 'hello@shimizu-technology.com' }))
    .toHaveAttribute('href', 'mailto:hello@shimizu-technology.com');
  await expect(main.getByText('Audit history records changes and approvals.', { exact: false })).toBeVisible();
}

test('Cornerstone Payroll presents exactly two demo stills and requests no workflow media', async ({ page }) => {
  const payrollMediaRequests: string[] = [];
  page.on('request', (request) => {
    if (/payroll-(demo|client-files|employee-home|focus|wide)/.test(request.url())) {
      payrollMediaRequests.push(request.url());
    }
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/work/cornerstone-payroll/');
  await expectPayrollPublicContent(page);
  expect(payrollMediaRequests).toEqual([]);
});

test.describe('Cornerstone Payroll static fallback', () => {
  test.use({ javaScriptEnabled: false });

  test('keeps the two demo stills, capabilities, and contact available', async ({ page }) => {
    const response = await page.goto('/work/cornerstone-payroll/');
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(caseStudyRoutes[0].h1);
    await expectPayrollPublicContent(page);
  });
});

test('AIRE keeps live aviation screens distinct from fictional workforce screens and ships its share card', async ({ page, request }) => {
  await page.goto('/work/aire-services/index.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(caseStudyRoutes[3].h1);
  await expect(page.getByRole('link', { name: 'Visit AIRE’s aviation website' }))
    .toHaveAttribute('href', 'https://aire-services-guam.netlify.app/');
  expect((await page.getByRole('link', { name: 'Visit AIRE’s aviation website' }).boundingBox())?.height).toBeGreaterThanOrEqual(44);
  const area = page.locator('.cs-deliverable');
  const aviation = area.filter({ has: page.getByRole('heading', { name: 'Aviation website', exact: true }) });
  await expect(aviation.locator('figcaption')).toContainText('ask about scheduling');
  await expect(aviation).not.toContainText('Fictional demo data');
  for (const name of ['Staff clock-in on phones and kiosks', 'Manager review before payroll']) {
    await expect(area.filter({ has: page.getByRole('heading', { name, exact: true }) }))
      .toContainText('Fictional demo data · illustrative recreation');
  }
  await expect(page.locator('main')).not.toContainText(/online payments|standalone|aireservicesguam\.com/i);
  await expect(page.locator('main a[href*="/admin"], main a[href*="/kiosk"], main a[href*="/sign-in"]')).toHaveCount(0);
  const card = await request.get('/images/case-studies/og-aire-services.png');
  expect(card.ok()).toBe(true);
  expect(card.headers()['content-type']).toContain('image/png');
  const png = await card.body();
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
  expect(await (await request.get('/sitemap.xml')).text()).toContain(caseStudyRoutes[3].canonical);
});

test('Case study mobile menu keeps 44px touch targets and restores scroll on Escape and desktop resize', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/work/hafaloha-orders/');

  const brand = page.getByRole('link', { name: 'Shimizu Technology home' }).first();
  expect((await brand.boundingBox())?.height).toBeGreaterThanOrEqual(44);

  const toggle = page.getByRole('button', { name: 'Toggle menu' });
  expect((await toggle.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  expect((await toggle.boundingBox())?.width).toBeGreaterThanOrEqual(44);

  await toggle.click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await expect(menu).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(menu).toBeHidden();
  await expect.poll(() => page.locator('body').evaluate((el) => el.style.overflow)).not.toBe('hidden');
});

for (const width of [390, 1440]) {
  test(`payroll CTAs select the Payroll inquiry topic at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const ctaIndex of [0, 1]) {
      await page.goto('/work/cornerstone-payroll/');
      await page.getByRole('link', { name: 'Talk about payroll', exact: true }).nth(ctaIndex).click();

      await expect(page).toHaveURL(/\/contact\/\?topic=payroll$/);
      await expect(page.getByRole('heading', { name: 'Tell us what you want to improve.' })).toBeInViewport();
      const topic = page.getByRole('button', { name: 'Payroll', exact: true });
      await expect(topic).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#contact input[name="topic"]')).toHaveValue('Payroll');
      await topic.click();
      await expect(page.locator('#contact input[name="topic"]')).toHaveValue('');
    }
  });
}
