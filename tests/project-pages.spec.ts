import { expect, test } from '@playwright/test';

const projectRoutes = [
  { slug: 'marianas-open', name: 'Marianas Open', topic: 'Websites & Online Presence', frames: 4 },
  { slug: 'aire-services', name: 'AIRE Services', topic: 'Business Software', frames: 3, madeUp: true },
  { slug: 'cornerstone-payroll', name: 'Cornerstone Payroll', topic: 'Payroll', frames: 1, madeUp: true },
  { slug: 'hafaloha-orders', name: 'Hafaloha Orders', topic: 'Events', frames: 2, madeUp: true, past: true },
  { slug: 'hafagolf', name: 'HafaGolf', topic: 'Events', frames: 2, madeUp: true, ownProduct: true },
  { slug: 'giaa-golf-tournament', name: 'GIAA Golf Tournament', topic: 'Events', frames: 1, madeUp: true, past: true },
  { slug: 'hafapass', name: 'HåfaPass', topic: 'Events', frames: 2, madeUp: true, ownProduct: true },
  { slug: 'code-school-of-guam', name: 'Code School of Guam', topic: 'Websites & Online Presence', frames: 2, madeUp: true, ourSchool: true },
  { slug: 'hafagpt', name: 'HåfaGPT', topic: 'Practical AI', frames: 2, ownProduct: true },
  { slug: 'hafa-recipes', name: 'Håfa Recipes', topic: 'Mobile Applications', frames: 2, ownProduct: true },
  { slug: 'tracebuddy', name: 'TraceBuddy', topic: 'Mobile Applications', frames: 2, ownProduct: true },
  { slug: 'hafa-code', name: 'Hafa Code', topic: 'Business Software', frames: 2, ownProduct: true },
] satisfies {
  slug: string;
  name: string;
  topic: string;
  /** Pictures of the product in the story, after the opening's own demo. */
  frames: number;
  /** Its demo has people in it, and says their names are made up. */
  madeUp?: boolean;
  ownProduct?: boolean;
  ourSchool?: boolean;
  past?: boolean;
}[];
const origin = 'https://shimizu-technology.com';

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

for (const [index, { slug, name, topic, frames, madeUp, ownProduct, ourSchool, past }] of projectRoutes.entries()) {
  test(`${name} has public metadata and the shared project layout`, async ({ page, request }) => {
    const path = `/work/${slug}/`;
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    expect(await response!.text()).not.toMatch(/case stud(?:y|ies)|June 2026|(?:Tell|Contact) Leon|working concept|clickable version|noindex/i);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(new RegExp(`^${name} .* Shimizu Technology$`));
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', origin + path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Footer' })).toBeVisible();
    // Who it's for, what it is, and how it stands today, in the same words on every page.
    const facts = page.locator('main dl').filter({ has: page.locator('dt', { hasText: 'What it is' }) });
    await expect(facts).toHaveCount(1);
    if (ownProduct || ourSchool) await expect(facts.locator('dt').first()).toHaveText(ourSchool ? 'The school' : 'Made by');
    await expect(page.locator('main dt').filter({ hasText: /^(Now|Status)$/ })).toHaveCount(1);
    if (past) await expect(page.getByRole('main')).toContainText(/over|played|paused/);
    if (madeUp) await expect(page.getByRole('main')).toContainText(slug === 'cornerstone-payroll' ? 'Demo data. All names fictional.' : 'Names in this demo are made up');
    if (slug === 'giaa-golf-tournament') await expect(page.locator('a[href*="giaa-tournament.com"]')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: /The Challenge|The Result|Who This Is For/ })).toHaveCount(0);

    // The page leads on to the next project, and all twelve make a round.
    const next = projectRoutes[(index + 1) % projectRoutes.length];
    await expect(page.locator('.px-next').getByRole('link')).toHaveAttribute('href', `/work/${next.slug}/`);
    const ask = page.getByRole('link', { name: 'Ask about a similar project' }).first();
    // The form is on the page itself, with the project's topic already in it.
    await expect(ask).toHaveAttribute('href', '#contact');
    await expect(page.locator('#contact form [name="topic"]')).toHaveValue(topic);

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

    const pictures = page.locator('.px-frame img');
    await expect(pictures).toHaveCount(frames);
    for (const image of await pictures.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
      expect(await image.getAttribute('alt')).toMatch(/.{15,}/);
      // The frame has the picture's own shape, so nothing is cut off or squeezed.
      const [shape, drawn] = await image.evaluate((node: HTMLImageElement) => [node.naturalWidth / node.naturalHeight, node.clientWidth / node.clientHeight]);
      expect(Math.abs(shape - drawn)).toBeLessThan(.03);
    }
    expect(errors).toEqual([]);
  });

  for (const width of [320, 375, 390, 430, 768, 1440]) {
    test(`${name} has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(`/work/${slug}/`);
      await page.evaluate(() => document.fonts.ready);
      for (const section of await page.locator('main section').all()) {
        if (!await section.isVisible()) continue;
        await section.evaluate((element) => element.scrollIntoView());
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
      // Every picture is in the HTML by its built address, so none waits for a script.
      const sources = await page.locator('main img').evaluateAll((images) => images.map((image) => image.getAttribute('src')).filter(Boolean));
      for (const source of sources) expect(source, path).toMatch(/^(\/assets\/|\/images\/|data:)/);
      await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }), path).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'Contact' }), path).toBeVisible();
    }
    for (const { slug, name } of projectRoutes) {
      await page.goto(`/work/${slug}/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
      await expect(page.locator('.px-next').getByRole('link')).toBeVisible();
      await expect(page.getByRole('link', { name: 'Ask about a similar project' }).first()).toHaveAttribute('href', '#contact');
      await expect(page.locator('#contact').getByRole('form', { name: 'Send a project note' }).getByRole('button', { name: 'Send your note' })).toBeVisible();
      await expect(page.locator('#contact form [name="topic"]')).toHaveValue(/.+/);
    }
    await page.goto('/contact/');
    await expect(page.getByRole('form', { name: 'Send a project note' }).getByRole('button', { name: 'Send your note' })).toBeVisible();
  });

  test('on a phone, Menu leads to the footer’s links and every project tile has its picture', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ['/', '/work/hafapass/', '/404.html']) {
      await page.goto(path);
      const menu = page.locator('header').getByRole('link', { name: 'Menu' });
      const box = (await menu.boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
      await menu.click();
      await expect(page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'Services' }), path).toBeInViewport();
    }

    await page.goto('/');
    const tiles = page.locator('#projects img').filter({ visible: true });
    await expect(tiles).toHaveCount(5);
    for (const tile of await tiles.all()) {
      await tile.evaluate((image) => image.scrollIntoView());
      await expect.poll(() => tile.evaluate((image: HTMLImageElement) => Boolean(image.currentSrc) && image.naturalWidth)).toBe(780);
    }
  });
});

test('the browser takes over each finished page without changing it', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  // Hafa Code's demo draws the visitor's page in a frame where scripts are switched off, and Chromium notes what it blocked there.
  const blocked = "Blocked script execution in 'about:blank' because the document's frame is sandboxed and the 'allow-scripts' permission is not set.";
  page.on('console', (message) => { if (message.type() === 'error' && message.text() !== blocked) problems.push(message.text()); });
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
  await page.locator('header').getByRole('link', { name: 'Contact', exact: true }).filter({ visible: true }).click();
  await expect(page.locator('#ct-title')).toBeFocused();
  await expect(page).toHaveURL(/\/contact\/\?topic=payroll$/);
  await expect(page.getByLabel('Your name')).toHaveValue('Avery Lindqvist');
});

test('Work breadcrumb preserves the filter before the project bundle arrives', async ({ page }) => {
  await page.route('**/assets/project-*.js', (route) => (page.url().includes('/marianas-open/') || route.request().headers().referer?.includes('/marianas-open/') ? route.abort() : route.continue()));
  await page.goto('/work/?type=websites');
  await page.locator('#marianas-open').getByRole('link').click();
  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link');
  await expect(breadcrumb).toHaveAttribute('href', /\/work\/\?type=websites$/);
  await breadcrumb.click();
  await expect(page).toHaveURL(/\/work\/\?type=websites$/);
  await expect(page.getByRole('group', { name: 'Show' }).getByRole('button', { name: 'Websites' }))
    .toHaveAttribute('aria-pressed', 'true');
});

test('client proof uses approved screens and a dated Hafaloha result', async ({ page }) => {
  await page.goto('/work/hafaloha-orders/');
  const main = page.getByRole('main');
  await expect(main).toContainText('850+ VIP orders at one concert, every one fulfilled. March 29, 2025.');
  await expect(main).toContainText('No downtime at the March 29 concert. Hafaloha used it again on July 5, 2025.');
  await expect(main).toContainText('Common Kings');
  await expect(main).toContainText('Maoli');
  await expect(main).toContainText('The online ordering option is a valuable perk and adds to the VIP experience.');
  await expect(main).toContainText('Hafaloha, on the March 2025 concert');
  await expect(main).toContainText('online ordering is paused');

  // Payroll shows its public homepage, the demo sign-in and the two approved demo screens, and nothing else.
  await page.goto('/work/cornerstone-payroll/');
  await expect(page.locator('.two-pic img')).toHaveCount(2);
  await expect(page.locator('main')).toContainText('Demo data. All names fictional.');
  await expect(page.locator('video, iframe')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/\$\d{1,3}(,\d{3})*\.\d{2}/);

  await page.goto('/work/aire-services/');
  await expect(page.locator('main')).toContainText('Names in this demo are made up');
});

test('the shared mobile project menu restores keyboard focus and scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/work/aire-services/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  await toggle.press('Enter');
  const navigation = page.getByRole('navigation', { name: 'Menu' });
  await expect(navigation.getByRole('link', { name: 'Work' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(navigation).toBeHidden();
  expect(await page.locator('body').evaluate((body) => body.style.overflow)).not.toBe('hidden');
});

test('the static breadcrumb retains focus when the project bundle hydrates', async ({ page }) => {
  let allowScript!: () => void;
  const delayedScript = new Promise<void>((resolve) => { allowScript = resolve; });
  await page.route('**/assets/project-*.js', async (route) => {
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
  await page.getByRole('button', { name: 'Menu' }).press('Enter');
  await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible();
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

test('payroll shows both sides of a payday: one at a time on a phone, side by side on a wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of ['/payroll/', '/work/cornerstone-payroll/']) {
    await page.goto(path);
    const [employer, employee] = await page.locator('.two-pic').all();
    const [left, right] = [(await employer.boundingBox())!, (await employee.boundingBox())!];
    expect(left.y).toBe(right.y);
    expect(left.x + left.width).toBeLessThanOrEqual(right.x);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/payroll/');
  await expect(page.locator('.two-pic').first()).toBeVisible();
  await expect(page.locator('.two-pic').nth(1)).toBeHidden();
  const { height } = (await page.locator('.two').boundingBox())!;
  await page.getByRole('button', { name: 'The employee' }).press('Enter');
  await expect(page.locator('.two-pic').nth(1)).toBeVisible();
  await expect(page.locator('.two-pic').first()).toBeHidden();
  expect((await page.locator('.two').boundingBox())!.height).toBe(height);
});

test('a story picture is the whole screen on a wide page and one readable part of it on a phone', async ({ page }) => {
  const shown = () => page.locator('.px-frame picture:has(source) img').first().evaluate((img: HTMLImageElement) => img.currentSrc);
  await page.setViewportSize({ width: 1280, height: 844 });
  await page.goto('/work/marianas-open/');
  await expect.poll(shown).toMatch(/\/assets\/.+\.webp$/);
  const wide = await shown();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect.poll(shown).toMatch(/-m-[^/]+\.webp$/);
  expect(await shown()).not.toBe(wide);
});
