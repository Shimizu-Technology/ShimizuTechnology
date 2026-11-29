import { existsSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const deploymentTest = process.env.DEPLOY_ROUTE_TEST === '1';

const pages = [
  { path: '/', title: /Modern software\. Local hands\./, share: 'home' },
  { path: '/work/', title: /Work built for real operations/, share: 'work' },
  { path: '/services/', title: /Build what makes the work easier/, share: 'services' },
  { path: '/services/care/', title: /Keep your website or app running/, share: 'care' },
  { path: '/payroll/', title: /Guam payroll with Cornerstone Accounting/, share: 'payroll' },
  { path: '/events/', title: /Get people registered and through the door/, share: 'events' },
  { path: '/contact/', title: /Tell us what you want to improve/, share: 'contact' },
] as const;

test('marketing pages have distinct static metadata and sitemap entries', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const origin = 'https://shimizu-technology.com';
  for (const { path, share } of pages) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    const html = await response.text();
    expect(html).not.toMatch(/case stud(?:y|ies)|June 2026|(?:Tell|Contact) Leon|working concept|clickable version/i);
    expect(html).toContain(`rel="canonical" href="${origin}${path}"`);
    expect(html).toContain('rel="icon" type="image/png" href="/images/shimizu-favicon.png"');
    expect(html).toContain('rel="apple-touch-icon" href="/images/shimizu-logo.png"');
    expect(html).toContain(`property="og:url" content="${origin}${path}"`);
    expect(html).toContain(`property="og:image" content="${origin}/images/share/${share}.png"`);
    expect(html).toContain(`name="twitter:image" content="${origin}/images/share/${share}.png"`);
    const image = await request.get(`/images/share/${share}.png`);
    expect(image.ok()).toBe(true);
    expect(image.headers()['content-type']).toContain('image/png');
    expect(sitemap).toContain(`<loc>${origin}${path}</loc>`);
    if (!deploymentTest) expect(existsSync(`dist${path}index.html`)).toBe(true);
  }
  const favicon = await request.get('/images/shimizu-favicon.png');
  expect(favicon.ok()).toBe(true);
  expect(favicon.headers()['content-type']).toContain('image/png');
  const overview = await request.get('/shimizu-technology-overview.pdf');
  expect(overview.ok()).toBe(true);
  expect(overview.headers()['content-type']).toContain('application/pdf');
});

test('the company overview download lives in the homepage footer', async ({ page }) => {
  await page.goto('/');
  const label = 'Download the company overview (PDF)';
  await expect(page.getByRole('main').getByRole('link', { name: label })).toHaveCount(0);
  const link = page.getByRole('contentinfo').getByRole('link', { name: label });
  await expect(link).toHaveAttribute('href', '/shimizu-technology-overview.pdf');
  await expect(link).toHaveAttribute('download', '');
});

test('explicit marketing index files show their own pages', async ({ page }) => {
  for (const { path, title } of pages) {
    await page.goto(path + 'index.html');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  }
});

test('Netlify serves the slashless contact URL with its inquiry topic', async ({ page }) => {
  test.skip(!deploymentTest, 'Vite preview does not emulate Netlify static URL matching.');
  const response = await page.goto('/contact?topic=payroll');
  expect(response?.ok()).toBe(true);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://shimizu-technology.com/contact/');
  await expect(page.getByRole('button', { name: 'Payroll', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('all marketing pages reflow at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const { path, title } of pages) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
  }
});

for (const width of [390, 1440]) {
  test(`marketing navigation and inquiry topics at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const { path, title } of pages) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }

    for (const [path, label, slug, topic] of [
      ['/', 'Tell our team about your project', 'general', 'Not sure yet'],
      ['/services/#websites', 'Talk about a website', 'website', 'Websites'],
      ['/services/#software', 'Talk about custom software', 'software', 'Custom software'],
      ['/services/care/', 'Ask about monthly care', 'care', 'Care plans'],
      ['/payroll/', 'Request a payroll demo', 'payroll', 'Payroll'],
      ['/events/', 'Ask about your event', 'events', 'Events'],
    ]) {
      await page.goto(path);
      await page.getByRole('main').getByRole('link', { name: label, exact: true }).first().press('Enter');
      await expect(page).toHaveURL(new RegExp(`/contact/\\?topic=${slug}$`));
      await expect(page.getByRole('button', { name: topic, exact: true })).toHaveAttribute('aria-pressed', 'true');
    }

    await page.goto('/work/');
    if (width === 390) {
      await page.getByRole('button', { name: 'Toggle menu' }).press('Enter');
      await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Payroll' }).press('Enter');
    } else {
      await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Payroll' }).press('Enter');
    }
    await expect(page).toHaveURL(/\/payroll\/$/);
    await expect(page.getByRole('link', { name: 'Existing client sign-in' })).toHaveAttribute('href', 'https://payroll.shimizu-technology.com/login');
    for (const image of await page.getByRole('img', { name: /Demo data · all names fictional/ }).all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    await expect(page.locator('.payroll-demo img')).toHaveCount(2);
  });
}

test('care plans and website pricing describe the public offer', async ({ page }) => {
  await page.goto('/services/care/');
  for (const [name, price, hours, support] of [
    ['Care', '$250', '1 hour of changes each month', 'Reply within 2 business days'],
    ['Care+', '$450', '3 hours of changes each month', 'Reply within 1 business day'],
    ['Partner', '$850', '6 hours of changes each month', 'Priority for outages during agreed support hours'],
  ]) {
    const plan = page.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) });
    for (const value of [price, hours, support]) await expect(plan).toContainText(value);
  }
  await expect(page.getByText('Larger operations platforms and government systems are quoted separately.')).toBeVisible();

  await page.goto('/services/');
  const pricingQuestion = page.getByText('How much does a custom web app cost?', { exact: true });
  await pricingQuestion.press('Enter');
  await expect(page.getByText(/^Custom web apps start at \$12,000/)).toBeVisible();

  await page.goto('/');
  await expect(page.locator('main')).toContainText('Websites from $5,000');
  await expect(page.locator('main')).toContainText('Care plans from $250/month');
  await expect(page.locator('main')).not.toContainText(/\$(115|450|850|12,000)|Ambros|GBC|App Store launches/);
});

test('mobile About link focuses its heading and the AIRE story opens its project page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle menu' }).press('Enter');
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'About', exact: true }).press('Enter');
  await expect(page.locator('#about h2')).toBeFocused();
  await expect(page.locator('#about h2')).toBeInViewport();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();
  await expect.poll(() => page.locator('body').evaluate(el => el.style.overflow)).not.toBe('hidden');
  await page.getByRole('link', { name: 'See the project for AIRE Services' }).click();
  await expect(page).toHaveURL(/\/work\/aire-services\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AIRE Services');
  await page.goto('/work/#aire-services');
  await expect(page.locator('#aire-services')).toBeInViewport();
});

test('legacy payroll inquiry link still selects Payroll', async ({ page }) => {
  await page.goto('/?topic=payroll#contact');
  await expect(page.getByRole('button', { name: 'Payroll', exact: true })).toHaveAttribute('aria-pressed', 'true');
});


test('marketing pages keep internal prices and the excluded prototype private', async ({ page }) => {
  for (const { path, title } of pages) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(page.getByRole('main')).not.toContainText(/\$115|community credit|\$750\b|\$1,500|Ambros|App Store launches/i);
  }

  await page.goto('/work/');
  await expect(page.getByRole('main')).not.toContainText(/Flex and Care|CareGuide/i);
  await expect(page.locator('a[href*="care.shimizu-technology.com"]')).toHaveCount(0);

  await page.goto('/payroll/');
  await expect(page.getByRole('main')).not.toContainText(/\$\d|HR platform|compliance guaranteed|automatic filing/i);
  await expect(page.getByRole('main')).toContainText('W-2GU, Form 500, 941, and 1099-NEC');
  await expect(page.getByText(/Rolling out/)).toHaveCount(2);
});

test('events show both tools and link to historical proof', async ({ page }) => {
  await page.goto('/events/');
  await expect(page.getByRole('heading', { name: 'HafaPass' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'HafaGolf' })).toBeVisible();
  await expect(page.getByRole('main')).not.toContainText(/\$\d/);
  await expect(page.getByRole('link', { name: 'Read the GIAA tournament recap' })).toHaveAttribute(
    'href', /^https:\/\/www\.guamairport\.com\/.+\.pdf#page=12$/,
  );
  await expect(page.locator('a[href*="giaa-tournament.com"]')).toHaveCount(0);
  await expect(page.locator('.events-grid img')).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Visit HafaPass' })).toHaveAttribute('href', 'https://hafapass.shimizu-technology.com/');
  await expect(page.getByRole('link', { name: 'Explore HafaGolf' })).toHaveAttribute('href', 'https://golf.shimizu-technology.com/');
  await expect(page.getByRole('link', { name: 'See the project for Hafaloha Orders' })).toHaveAttribute('href', '/work/hafaloha-orders/');
});

test('contact sends no analytics while a visitor fills in the form', async ({ page }) => {
  const analyticsRequests: string[] = [];
  await page.route(/posthog|google-analytics|googletagmanager/i, route => {
    analyticsRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/contact/?topic=payroll');
  await page.getByRole('button', { name: 'Payroll', exact: true }).click();
  await page.getByLabel('Your name').fill('Demo visitor');
  await page.getByLabel('Email or phone').fill('demo@example.invalid');
  await page.getByLabel('What would you like to improve?').fill('This text stays in the form.');
  await page.getByRole('button', { name: 'Events', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Events', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect(analyticsRequests).toEqual([]);
});


test('selected work keeps the six approved projects in order and the demo links work', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header img.company-logo')).toHaveAttribute('src', '/images/shimizu-logo.png');
  const payroll = page.locator('#projects .story-card').filter({ has: page.getByRole('heading', { name: 'Cornerstone Payroll', exact: true }) });
  await expect(payroll.getByRole('img')).toHaveAttribute('src', '/images/projects/cornerstone-home-560.webp');
  await expect(page.locator('#projects .story-card h3')).toHaveText([
    'Marianas Open', 'Cornerstone Payroll', 'Hafaloha Orders', 'AIRE Services', 'HafaGolf', 'Hafa Code',
  ]);
  await expect(page.getByRole('link', { name: 'See the project for Hafa Code' })).toHaveAttribute('href', '/work/hafa-code/');
  await expect(page.getByRole('link', { name: 'See the project for HafaGolf' })).toHaveAttribute('href', '/work/hafagolf/');
  await expect(page.locator('#projects img[src*="hafa-code-home-desktop"]')).toBeVisible();
  await expect(page.getByRole('link', { name: 'See our work', exact: true })).toHaveAttribute('href', '#projects');
  await page.getByRole('link', { name: 'How the free demo works' }).click();
  await expect(page).toHaveURL(/#free-concept$/);
  await expect(page.locator('#free-concept h3')).toBeInViewport();
  await expect(page.locator('#free-concept')).toContainText('Paid planning');
  await page.getByRole('link', { name: 'Ask our team about a free demo' }).click();
  await expect(page).toHaveURL(/\/contact\/\?topic=general$/);
  await expect(page.getByRole('button', { name: 'Not sure yet', exact: true })).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/services/');
  await page.getByText('Can I try a working demo before paying for a build?', { exact: true }).press('Enter');
  await expect(page.getByText(/we build a free working demo/)).toBeVisible();
});

test('Work filters survive reload, history, and returning from a project', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.getByRole('heading', { name: 'Browse projects', level: 2 })).toBeAttached();
  await expect(page.getByRole('heading', { name: 'Project archive', level: 2 })).toHaveCount(0);
  const filters = page.getByRole('group', { name: 'Filter projects by type' });
  await expect(filters.getByRole('button')).toHaveText(['All work', 'Websites', 'Business software', 'Events & commerce', 'Our products']);
  await filters.getByRole('button', { name: 'Websites' }).press('Enter');
  await expect(page).toHaveURL(/\?type=websites$/);
  await expect(page.locator('.work-grid .story-card h3')).toHaveText(['Marianas Open', 'AIRE Services', 'Code School of Guam']);
  await expect(page.getByRole('status')).toHaveText('4 projects');
  await page.reload();
  await expect(filters.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');
  await filters.getByRole('button', { name: 'Business software' }).click();
  await expect(page).toHaveURL(/\?type=business-software$/);
  await expect(page.locator('.work-grid .story-card h3')).toHaveText(['Cornerstone Payroll', 'AIRE Services', 'Code School of Guam']);
  await page.goBack();
  await expect(filters.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: 'See the project for Marianas Open' }).click();
  await expect(page).toHaveURL(/\/work\/marianas-open\/$/);
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').click();
  await expect(page).toHaveURL(/\?type=websites$/);
  await expect(filters.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/work/index.html?type=websites&utm_source=qa');
  await page.getByRole('link', { name: 'See the project for Marianas Open' }).click();
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link'))
    .toHaveAttribute('href', '/work/?type=websites');
});

for (const width of [320, 390, 1440]) {
  test(`the optional topic rail reveals preselection and both keyboard ends at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/contact/?topic=events', { waitUntil: 'networkidle' });
    const rail = page.locator('.contact-topics-rail');
    const choices = page.getByRole('group', { name: 'Topic (optional)' });
    const events = choices.getByRole('button', { name: 'Events', exact: true });
    const input = page.locator('input[name="topic"]');
    await expect(events).toHaveAttribute('aria-pressed', 'true');
    await expect(input).toHaveValue('Events');
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const railBounds = (await rail.boundingBox())!;
    const eventBounds = (await events.boundingBox())!;
    expect(eventBounds.x).toBeGreaterThanOrEqual(railBounds.x);
    expect(eventBounds.x + eventBounds.width).toBeLessThanOrEqual(railBounds.x + railBounds.width);

    const buttons = choices.getByRole('button');
    await expect(buttons).toHaveCount(9);
    await buttons.first().focus();
    for (let index = 0; index < 9; index++) {
      const chip = buttons.nth(index);
      await expect(chip).toBeFocused();
      const current = (await chip.boundingBox())!;
      expect(current.y).toBe((await buttons.first().boundingBox())!.y);
      expect(current.height).toBeGreaterThanOrEqual(44);
      expect(current.x).toBeGreaterThanOrEqual(railBounds.x);
      expect(current.x + current.width).toBeLessThanOrEqual(railBounds.x + railBounds.width);
      if (index < 8) await page.keyboard.press('Tab');
    }
    await page.keyboard.press('Space');
    await expect(input).toHaveValue('Not sure yet');
    await expect(page.getByText('Selected: Not sure yet')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue('');
    await page.keyboard.press('Tab');
    await expect(page.getByLabel('Your name')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(buttons.last()).toBeFocused();
  });
}

test('desktop pointer controls scroll the topic row and the arrows expose their current state', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contact/');
  const rail = page.locator('.contact-topics-rail');
  const previous = page.getByRole('button', { name: 'Scroll to previous topics' });
  const next = page.getByRole('button', { name: 'Scroll to more topics' });
  await expect(previous).toHaveAttribute('aria-disabled', 'true');
  await next.click();
  await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await expect(previous).toHaveAttribute('aria-disabled', 'false');
  await previous.click();
  await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBe(0);
});

for (const width of [390, 1440]) {
  test(`clicking either visible edge of the topic rail selects the chip on the first try at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/contact/');
    await page.evaluate(() => document.fonts.ready);
    const rail = page.locator('.contact-topics-rail');
    await rail.scrollIntoViewIfNeeded();
    for (const [edge, label, value] of [
      ['right', 'Payroll', 'Payroll'],
      ['left', 'Automation', 'Integrations & Automation'],
    ] as const) {
      const chip = page.getByRole('button', { name: label, exact: true });
      const point = await chip.evaluate((button, side) => {
        const scroller = button.closest('.contact-topics-rail')!;
        const window = scroller.getBoundingClientRect();
        const bounds = button.getBoundingClientRect();
        const visibleWidth = 16;
        scroller.scrollLeft += side === 'right'
          ? bounds.left - window.right + visibleWidth
          : bounds.right - window.left - visibleWidth;
        return {
          x: side === 'right' ? window.right - 8 : window.left + 8,
          y: bounds.top + bounds.height / 2,
        };
      }, edge);
      expect(await chip.evaluate((button, { x, y }) => button.contains(document.elementFromPoint(x, y)), point)).toBe(true);
      await page.mouse.click(point.x, point.y);
      await expect(chip).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('input[name="topic"]')).toHaveValue(value);
      await chip.press('Space');
      await expect(chip).toHaveAttribute('aria-pressed', 'false');
    }
  });
}

test('the homepage contact row reveals the linked topic and exposes its scroll edges', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?topic=events#contact');
  const edges = page.locator('.contact-topics-window');
  const chip = page.getByRole('button', { name: 'Events', exact: true });
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await expect(edges).toHaveAttribute('data-previous', 'true');
  const chipAndRail = await chip.evaluate((button) => ({
    chip: button.getBoundingClientRect().toJSON(),
    rail: button.closest('.contact-topics-rail')!.getBoundingClientRect().toJSON(),
  }));
  expect(chipAndRail.chip.left).toBeGreaterThanOrEqual(chipAndRail.rail.left);
  expect(chipAndRail.chip.right).toBeLessThanOrEqual(chipAndRail.rail.right);

  const scroller = edges.locator('.contact-topics-rail');
  await scroller.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
  await expect(edges).toHaveAttribute('data-next', 'false');
  await scroller.evaluate((element) => { element.scrollLeft = 0; });
  await expect(edges).toHaveAttribute('data-previous', 'false');
  await expect(edges).toHaveAttribute('data-next', 'true');
});
