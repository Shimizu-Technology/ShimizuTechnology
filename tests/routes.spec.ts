import { existsSync, readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const isDeploymentTest = process.env.DEPLOY_ROUTE_TEST === '1';

// Never send real analytics from tests.
test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

const companyPaths = ['/', '/work/', '/services/', '/services/care/', '/payroll/', '/events/', '/contact/', '/404.html', ...[
  'marianas-open', 'aire-services', 'cornerstone-payroll', 'hafaloha-orders', 'hafagolf', 'giaa-golf-tournament',
  'hafapass', 'code-school-of-guam', 'hafagpt', 'hafa-recipes', 'tracebuddy', 'hafa-code',
].map((slug) => `/work/${slug}/`)];

const contrastOf = (page: Page, selector: string) => page.locator(selector).first().evaluate((element) => {
  const style = getComputedStyle(element);
  const luminance = (color: string) => {
    const components = color.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [];
    const linear = components.map((value) => { const channel = value / 255; return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4; });
    return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
  };
  const foreground = luminance(style.color);
  const background = luminance(style.backgroundColor);
  return (Math.max(foreground, background) + .05) / (Math.min(foreground, background) + .05);
});

const hafaRemoteRoutes = [
  {
    path: '/hafa-remote',
    heading: 'Your TV. Within reach.',
    title: 'Hafa Remote — a calm TV remote for iPhone',
    description: 'A local iPhone remote for compatible smart TVs. No account, ads, tracking, backend, or subscription. App Store release in preparation.',
    canonical: 'https://shimizu-technology.com/hafa-remote',
  },
  {
    path: '/hafa-remote/support',
    heading: 'Get connected and back to watching.',
    title: 'Hafa Remote Support',
    description: 'TV setup, connection recovery, offline demo, optional diagnostics, and support for Hafa Remote.',
    canonical: 'https://shimizu-technology.com/hafa-remote/support',
  },
  {
    path: '/hafa-remote/privacy',
    heading: 'Local control. Sharing is your choice.',
    title: 'Hafa Remote Privacy Policy',
    description: 'Local TV data, default-off in-memory diagnostics, optional report sharing, and support reception in Hafa Remote.',
    canonical: 'https://shimizu-technology.com/hafa-remote/privacy',
  },
];

for (const route of hafaRemoteRoutes) {
  test(`${route.path} renders its page and metadata`, async ({ page }) => {
    const response = await page.goto(route.path);

    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(route.heading);
    if (route.path === '/hafa-remote') {
      await expect(page.getByText('App Store release in preparation', { exact: true })).toBeVisible();
      await expect(page.getByText('Hafa Remote is currently in private testing. It is not available on the App Store yet.')).toBeVisible();
    }
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', route.description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', route.canonical);
  });
}

test('unknown Hafa Remote paths render the product 404', async ({ page }) => {
  const response = await page.goto('/hafa-remote/missing');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'That page is not on this remote.',
  );
  await expect(page).toHaveTitle('Page not found — Hafa Remote');
});

test('non-remote routes preserve the Shimizu Technology site', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Websites and software, built on Guam.',
  );
  await expect(page).toHaveTitle(
    'Websites and Software, Built on Guam | Shimizu Technology',
  );
});

test('portfolio has its own route and links to every project', async ({ page }) => {
  const response = await page.goto('/work/');

  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle('Our Work | Shimizu Technology');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Twelve projects. Try a demo or compare screens.');
  for (const [name, slug] of [
    ['AIRE Services', 'aire-services'], ['Marianas Open', 'marianas-open'], ['Hafaloha Orders', 'hafaloha-orders'], ['Cornerstone Payroll', 'cornerstone-payroll'],
    ['HåfaPass', 'hafapass'], ['GIAA Golf Tournament', 'giaa-golf-tournament'], ['HafaGolf', 'hafagolf'], ['HåfaGPT', 'hafagpt'],
    ['Håfa Recipes', 'hafa-recipes'], ['TraceBuddy', 'tracebuddy'], ['Hafa Code', 'hafa-code'], ['Code School of Guam', 'code-school-of-guam'],
  ]) await expect(page.locator('#projects').getByRole('link', { name: new RegExp(`^${name}, `) })).toHaveAttribute('href', `/work/${slug}/`);
  const main = page.getByRole('navigation', { name: 'Main' });
  await expect(main.getByRole('link', { name: 'Work', exact: true })).toHaveAttribute('href', '/work/');
  await expect(main.getByRole('link', { name: 'Work', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(main.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('href', '/contact/');
});

test('portfolio deep link lands on its gallery', async ({ page }) => {
  await page.goto('/work/#projects');
  await expect.poll(async () => page.locator('#projects').evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(120);
  await expect.poll(async () => page.locator('#projects').evaluate((element) => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
});

test('contact deep link lands on the inquiry panel after the home page loads', async ({ page }) => {
  await page.goto('/#contact');

  await expect(page.getByRole('heading', { name: 'Tell us what slows you down.' })).toBeInViewport();
  await expect(page.locator('#contact').getByRole('link', { name: 'hello@shimizu-technology.com' })).toHaveAttribute('href', 'mailto:hello@shimizu-technology.com');
  await expect(page.locator('#contact').getByRole('link', { name: '(671) 483-0219' })).toHaveAttribute('href', 'tel:+16714830219');
  await expect.poll(async () => page.locator('#contact').evaluate((element) => element.getBoundingClientRect().top)).toBeLessThan(120);
  await expect(page.getByLabel('What do you need?')).toBeInViewport();
});

test('names from older links still lead to their part of the page', async ({ page }) => {
  for (const [path, heading] of [
    ['/#services', 'What it costs'], ['/#process', 'How a project goes.'], ['/#about', /./], ['/#free-concept', /./],
    ['/work/#more-projects', 'Also built'], ['/work/#work-tools', 'Also built'], ['/services/#websites', 'Websites'], ['/services/#software', 'Software'],
  ] as const) {
    await page.goto(path);
    const target = page.locator(new URL(path, 'https://shimizu-technology.com').hash);
    await expect(target.getByRole('heading', { name: heading }).first(), path).toBeInViewport();
  }
  // The old Work page's five groups are one list now.
  for (const group of ['business-operations-finance', 'commerce-payments-ordering', 'events-sports', 'ai-education-local-culture', 'civic-membership-community-systems']) {
    await page.goto('about:blank');
    await page.goto(`/work/#portfolio-${group}`);
    await expect(page.locator(`#portfolio-${group}`)).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Also built' }), group).toBeInViewport();
  }
});

test('malformed fragments leave the homepage available', async ({ page }) => {
  await page.goto('/#%');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites and software, built on Guam.');
});

test('mobile menu closes on Escape, or on a tap outside it, and restores focus to its trigger', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const trigger = page.getByRole('button', { name: 'Menu' });
  const menu = page.getByRole('navigation', { name: 'Menu' });
  await trigger.click();
  await expect(menu).toBeVisible();
  // Nothing behind it can be reached.
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');

  await trigger.click();
  await page.mouse.click(195, 820);
  await expect(menu).toBeHidden();
});

test('the company site renders from the first bundle without waiting for analytics', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.ok()).toBeTruthy();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites and software, built on Guam.');
  // Scripts that started before the load event; PostHog (when configured) is requested only afterwards, at idle.
  const scriptsBeforeLoad = await page.evaluate(() => {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    return performance.getEntriesByType('resource')
      .filter((entry) => (entry as PerformanceResourceTiming).initiatorType === 'script' && entry.startTime < navigation.loadEventStart)
      .map((entry) => new URL(entry.name))
      .filter((url) => url.origin === location.origin && url.pathname.startsWith('/assets/'))
      .map((url) => url.pathname);
  });
  // Every one of them is linked from the HTML: no lazy page chunk and no analytics SDK on the critical path.
  const html = await response!.text();
  expect(scriptsBeforeLoad.length).toBeGreaterThan(0);
  for (const path of scriptsBeforeLoad) expect(html).toContain(path);
});

test('resizing an open phone menu restores scrolling and visible keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const overflowBefore = await page.locator('body').evaluate((element) => element.style.overflow);
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible();
  await expect.poll(() => page.locator('body').evaluate((element) => element.style.overflow)).toBe('hidden');
  await page.setViewportSize({ width: 1280, height: 720 });
  await expect(page.getByRole('navigation', { name: 'Menu' })).toBeHidden();
  await expect.poll(() => page.locator('body').evaluate((element) => element.style.overflow)).toBe(overflowBefore);
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work', exact: true })).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('phone navigation reaches the contact page and restores scroll without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.getByRole('heading', { name: 'Tell us what slows you down.' })).toBeInViewport();
  await expect(page.getByRole('navigation', { name: 'Menu' })).toBeHidden();
  await expect.poll(() => page.locator('body').evaluate((element) => element.style.overflow)).not.toBe('hidden');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('primary action is visible in the desktop opening and has readable hover contrast', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  const action = page.getByRole('main').getByRole('link', { name: 'Talk to our team', exact: true }).first();
  await expect(action).toBeInViewport();
  const contrast = () => action.evaluate((element) => {
    const style = getComputedStyle(element);
    const luminance = (color: string) => {
      const components = color.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [];
      const linear = components.map((value) => { const channel = value / 255; return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4; });
      return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
    };
    const foreground = luminance(style.color);
    const background = luminance(style.backgroundColor);
    return (Math.max(foreground, background) + .05) / (Math.min(foreground, background) + .05);
  });
  expect(await contrast()).toBeGreaterThanOrEqual(4.5);
  await action.hover();
  await expect(action).toHaveCSS('background-color', 'rgb(18, 93, 105)');
  await expect.poll(contrast).toBeGreaterThanOrEqual(4.5);
});

test('project inquiry is reachable by keyboard with Payroll selected', async ({ page }) => {
  await page.goto('/work/cornerstone-payroll/');
  const ask = page.getByRole('main').getByRole('link', { name: 'Ask about a similar project' }).first();
  await expect(ask).toHaveAttribute('href', '#contact');
  await ask.press('Enter');
  await expect(page.getByRole('heading', { name: 'Need something like this?' })).toBeInViewport();
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.locator('#contact [name="topic"]')).toHaveValue('Payroll');
  await expect(page.getByLabel('What do you need?')).toHaveValue('We’d like something like Cornerstone Payroll.');
});

test('a project page starts the note, but never over what someone wrote', async ({ page }) => {
  const note = page.getByLabel('What do you need?');
  const ask = page.getByRole('main').getByRole('link', { name: 'Ask about a similar project' }).first();
  // It's there for someone who scrolls to the form without pressing anything.
  await page.goto('/work/hafagolf/');
  await expect(note).toHaveValue('We’d like something like HafaGolf.');
  await note.fill('Our club runs two tournaments a year.');
  await ask.click();
  await expect(note).toHaveValue('Our club runs two tournaments a year.');
  await note.fill('');
  await ask.click();
  await expect(note).toHaveValue('We’d like something like HafaGolf.');

  // Words typed before the script arrives stay too.
  let allowScript!: () => void;
  const held = new Promise<void>((resolve) => { allowScript = resolve; });
  await page.route('**/assets/*.js', async (route) => { await held; await route.continue(); });
  await page.goto('/work/hafapass/', { waitUntil: 'commit' });
  await note.fill('We sell tickets at the door.');
  allowScript();
  // The form checks itself once the script is running.
  await expect(page.getByRole('form', { name: 'Send a project note' })).toHaveAttribute('novalidate', '');
  await expect(note).toHaveValue('We sell tickets at the door.');
});

test('asking about a project on a large phone shows the note, already started', async ({ page }) => {
  await page.setViewportSize({ width: 440, height: 768 });
  await page.goto('/work/hafagolf/');
  await page.getByRole('main').getByRole('link', { name: 'Ask about a similar project' }).first().click();
  const note = page.getByLabel('What do you need?');
  await expect(note).toHaveValue('We’d like something like HafaGolf.');
  await expect(note).toBeInViewport({ ratio: 1 });
});

test('the recipe demo keeps the keyboard’s place at its first and last step', async ({ page }) => {
  await page.goto('/work/hafa-recipes/');
  const demo = page.locator('.serve');
  for (const [name, last] of [['Two fewer servings', '2 servings'], ['Two more servings', '12 servings']]) {
    const button = demo.getByRole('button', { name });
    await button.focus();
    for (let press = 0; press < 7; press += 1) await page.keyboard.press('Enter');
    await expect(demo.getByRole('status')).toHaveText(last);
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute('aria-disabled', 'true');
  }
});

test('failed font and project picture requests preserve the inquiry path under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/*.woff2', (route) => route.abort());
  await page.route('**/assets/*.webp', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites and software, built on Guam.');
  // A picture that never comes still leaves its tile, with its name.
  const tile = page.locator('[data-tile="aire-services"]');
  await expect(tile).toContainText('AIRE Services');
  expect((await tile.boundingBox())?.height).toBeGreaterThan(200);
  await page.getByRole('main').getByRole('link', { name: 'Talk to our team', exact: true }).first().click();
  await expect(page.locator('#contact').getByRole('link', { name: 'hello@shimizu-technology.com' })).toBeInViewport();
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
});

test('in-page navigation jumps instead of smooth-scrolling the whole page', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
});

test('Hafa Remote product pages preserve local diagnostics and voluntary support boundaries', async ({ page }) => {
  const analyticsRequests: string[] = [];
  page.on('request', request => {
    if (/posthog|googletagmanager|google-analytics/i.test(request.url())) analyticsRequests.push(request.url());
  });
  await page.goto('/hafa-remote/support');
  await expect(page.getByRole('heading', { name: 'Set up your TV' })).toBeVisible();
  await expect(page.getByRole('main')).not.toContainText(/Samsung|Tizen|Sony|Vizio/);
  await expect(page.getByText(/TV can use Wi-Fi or Ethernet on the same non-guest/)).toBeVisible();
  await expect(page.getByText(/It resets to off when the app restarts/)).toBeVisible();
  await expect(page.getByText(/An existing preview stays unchanged/)).toBeVisible();
  await page.getByRole('link', { name: 'support privacy explanation' }).click();
  await expect(page).toHaveURL(/\/hafa-remote\/privacy#support$/);
  await expect(page.getByRole('heading', { name: 'Information you send to support' })).toBeInViewport();
  await expect(page.getByRole('heading', { name: 'Information you send to support' })).toBeFocused();
  await expect(page.getByText(/we receive the message\/report and the sender information/)).toBeVisible();
  await expect(page.getByText(/name, email address, support-message content/)).toBeVisible();
  await expect(page.getByText(/app-interaction, performance, or other diagnostic information/)).toBeVisible();
  await expect(page.getByText(/90 days after the support issue is resolved/)).toBeVisible();
  await expect(page.getByText(/then delete those copies/)).toBeVisible();
  await expect(page.getByText(/does not promise immediate erasure/)).toBeVisible();
  await expect(page.getByText(/It does not change an already-open preview/)).toBeVisible();
  await expect(page.getByText(/Uninstalling is not a guarantee/)).toBeVisible();
  await expect(page.getByRole('main')).not.toContainText(/Data we collect|Shimizu Technology does not collect data|Sony|Vizio/);
  expect(analyticsRequests).toEqual([]);
});

for (const width of [320, 390, 1280]) {
  test('Hafa routes stay readable and operable at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' });
    for (const route of hafaRemoteRoutes) {
      await page.goto(route.path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const nav = page.getByRole('navigation', { name: 'Hafa Remote', exact: true });
      for (const name of ['Support', 'Privacy']) {
        const link = nav.getByRole('link', { name, exact: true });
        const box = await link.boundingBox();
        expect(box?.height).toBeGreaterThanOrEqual(44);
        expect(box?.width).toBeGreaterThanOrEqual(44);
      }
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('main')).toBeFocused();
      await expect(page.getByRole('main')).toHaveCSS('outline-style', 'solid');
      await expect(page.getByRole('main')).toHaveCSS('outline-width', '3px');
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', route.title);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', route.canonical);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
    }
  });
}


test('support-topic fragments place keyboard focus at the requested heading', async ({ page }) => {
  for (const [fragment, name] of [
    ['setup', 'Set up your TV'],
    ['recovery', 'If the TV does not connect'],
    ['diagnostics', 'Optional diagnostics'],
    ['contact', 'Contact support'],
  ]) {
    await page.goto('/hafa-remote/support#' + fragment);
    const heading = page.getByRole('heading', { name, exact: true });
    await expect(heading).toBeInViewport();
    await expect(heading).toBeFocused();
  }
});

test('Hafa pages reflow at a 195px CSS viewport for increased page zoom', async ({ page }) => {
  await page.setViewportSize({ width: 195, height: 844 });
  for (const route of hafaRemoteRoutes) {
    await page.goto(route.path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(195);
  }
});

test('phone menu rows and toggle meet touch target sizes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  const toggleBox = await toggle.boundingBox();
  expect(toggleBox?.width).toBeGreaterThanOrEqual(44);
  expect(toggleBox?.height).toBeGreaterThanOrEqual(44);
  await toggle.click();
  const menu = page.getByRole('navigation', { name: 'Menu' });
  for (const item of await menu.locator('a, button').all()) {
    expect((await item.boundingBox())?.height).toBeGreaterThanOrEqual(48);
  }
});

test('every link, button and field on a phone has a 44px touch target', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of companyPaths) {
    await page.goto(path);
    const small = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('a, button, input, select, textarea')].flatMap((element) => {
      const box = element.getBoundingClientRect();
      // Hidden ones, and links inside a sentence, which have their own line's height.
      if (!box.width || !box.height || getComputedStyle(element).visibility === 'hidden' || element.matches('.hd-skip')) return [];
      const row = element.closest('li')?.getBoundingClientRect();
      const height = getComputedStyle(element, '::after').position === 'absolute' && row ? row.height : box.height;
      return height < 44 || box.width < 44 ? [`${element.tagName} ${element.textContent?.trim() || element.getAttribute('aria-label')} ${Math.round(box.width)}x${Math.round(height)}`] : [];
    }));
    expect(small, path).toEqual([]);
  }

  // A tool's whole row is its link target.
  await page.goto('/work/');
  const row = page.locator('#media-tools');
  await row.scrollIntoViewIfNeeded();
  const box = await row.boundingBox();
  const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'), { x: box!.x + box!.width / 2, y: box!.y + box!.height - 12 });
  expect(hit).toBe('https://media.shimizu-technology.com');
});

for (const width of [320, 390, 1280]) {
  test('company pages have no horizontal overflow at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const path of companyPaths) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

// One test a page, so a busy machine has time for each.
for (const path of companyPaths) {
  test(`every picture on ${path} loads and holds its own space`, async ({ page }) => {
    for (const width of [390, 800, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      for (const image of await page.locator('main img').all()) {
        if (!await image.isVisible()) continue;
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0), `${width}px ${await image.getAttribute('src')}`).toBe(true);
        expect(await image.getAttribute('width')).toBeTruthy();
        expect(await image.getAttribute('height')).toBeTruthy();
        // Either it's described, or the link or group around it is.
        const described = await image.evaluate((element: HTMLImageElement) => element.alt.length >= 12 || !!element.closest('[aria-label], [aria-labelledby], [aria-hidden="true"]'));
        expect(described, `${width}px ${await image.getAttribute('src')}`).toBe(true);
      }
    }
  });
}

test('portfolio statuses, links, and counts reflect the current inventory', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.getByRole('status').filter({ hasText: 'projects' })).toHaveText('12 projects');
  await expect(page.locator('#projects li')).toHaveCount(12);
  await expect(page.locator('.also li')).toHaveCount(5);
  const tile = (id: string) => page.locator('#' + id);
  for (const id of ['hafaloha-orders', 'giaa-golf-tournament', 'hafa-code', 'hafagolf', 'hafapass', 'hafa-recipes', 'hafagpt', 'tracebuddy', 'code-school-of-guam', 'aire-services']) {
    await expect(tile(id).getByRole('link')).toHaveAttribute('href', `/work/${id}/`);
    await expect(tile(id).locator('img')).toBeAttached();
  }
  // Both events are over, and their tiles say when they were.
  await expect(tile('hafaloha-orders')).toContainText('2025');
  await expect(tile('giaa-golf-tournament')).toContainText('2026');
  await expect(tile('aire-services')).toContainText('Website and time clock');
  await expect(page.getByText('Golf for Wishes', { exact: true })).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/Household CFO|JMI Dispatch|Three Squares|Invoice Maker|Typr|Coming Soon|45,000\+ knowledge chunks|no upcoming events listed/);
  await expect(page.locator('#hafa-remote')).toContainText('smart TVs, now in private testing');
  await expect(page.locator('#aire-aviation')).toHaveCount(0);
});

test('older Work anchors scroll to the consolidated HafaGolf and Code School cards', async ({ page }) => {
  await page.goto('/work/?type=websites#golf-for-wishes');
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#hafagolf')).toBeInViewport();

  await page.goto('/work/?type=websites#csg-learn');
  await expect(page.getByRole('button', { name: 'Websites', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#code-school-of-guam')).toBeInViewport();
});

test('a Work tile has a visible keyboard focus and a clickable picture', async ({ page }) => {
  await page.goto('/work/');
  const link = page.locator('#cornerstone-payroll').getByRole('link');
  await page.locator('#hafaloha-orders').getByRole('link').focus();
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  await expect(link).toHaveCSS('outline-width', '2px');
  await expect(link).toHaveAttribute('href', '/work/cornerstone-payroll/');
  const image = link.locator('img');
  await image.scrollIntoViewIfNeeded();
  const target = await image.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return document.elementFromPoint(x + width / 2, y + height / 2)?.closest('a')?.getAttribute('href');
  });
  expect(target).toBe('/work/cornerstone-payroll/');
});

test('the contact section and its form show keyboard focus', async ({ page }) => {
  await page.goto('/#contact');
  const contact = page.locator('#contact');
  await contact.getByRole('link', { name: '(671) 483-0219' }).focus();
  await page.keyboard.press('Tab');
  await expect(contact.getByRole('link', { name: 'hello@shimizu-technology.com' })).toBeFocused();
  await expect(contact.getByRole('link', { name: 'hello@shimizu-technology.com' })).toHaveCSS('outline-color', 'rgb(255, 255, 255)');
  await expect(contact.getByRole('link', { name: 'hello@shimizu-technology.com' })).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('What do you need?')).toBeFocused();
  await expect(page.getByLabel('What do you need?')).toHaveCSS('outline-color', 'rgb(255, 255, 255)');
  await expect(page.getByLabel('What do you need?')).toHaveCSS('outline-width', '2px');
});

test('theme colors match each page header', async ({ page }) => {
  for (const path of companyPaths) {
    await page.goto(path);
    const header = await page.locator('header').evaluate((element) => getComputedStyle(element).backgroundColor);
    const theme = await page.locator('meta[name="theme-color"]').evaluate((element: HTMLMetaElement) => {
      const swatch = document.createElement('i');
      swatch.style.color = element.content;
      document.body.append(swatch);
      return getComputedStyle(swatch).color;
    });
    expect(theme, path).toBe(header);
  }
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/hafa-remote');
  await expect(page.locator('meta[name="theme-color"][media="(prefers-color-scheme: dark)"]')).toHaveAttribute('content', '#1c292b');
});

test('full-size screenshots from the last site open the project they were from', async ({ page }) => {
  const rules = readFileSync('dist/_redirects', 'utf8').split('\n').map((line) => line.trim().split(/\s+/)).filter((parts) => parts[0] && !parts[0].startsWith('#'));
  const old = rules.filter(([from]) => from.startsWith('/images/'));
  expect(old).toHaveLength(58);
  expect(new Set(old.map(([from]) => from)).size).toBe(58);
  // One project's names start its pictures' names, apart from these.
  const names: Record<string, string> = { marianas: 'marianas-open', cornerstone: 'cornerstone-payroll', payroll: 'cornerstone-payroll', hafaloha: 'hafaloha-orders', aire: 'aire-services', giaa: 'giaa-golf-tournament', csg: 'code-school-of-guam' };
  for (const [from, to, status] of old) {
    expect(from).toMatch(/^\/images\/(projects\/.+-1120|payroll\/(employer-review|employee-home))\.webp$/);
    const file = from.replace(/^\/images\/(projects\/)?/, '');
    const slug = Object.entries(names).find(([start]) => file.startsWith(start))?.[1] ?? companyPaths.map((path) => path.split('/')[2]).find((one) => one && file.startsWith(one));
    expect([to, status], from).toEqual([`/work/${slug}/`, '301']);
    expect(existsSync(`dist${to}index.html`), to).toBe(true);
    // A file at that address would win over its redirect.
    expect(existsSync(`dist${from}`), from).toBe(false);
  }
  if (isDeploymentTest) for (const [from, to] of old) {
    const answer = await page.request.get(from, { maxRedirects: 0 });
    expect([answer.status(), new URL(answer.headers().location, 'https://shimizu-technology.com').pathname], from).toEqual([301, to]);
  }
});

test('unknown company paths get the branded 404 page', async ({ page }) => {
  const rules = readFileSync('public/_redirects', 'utf8').split('\n').map((line) => line.trim().split(/\s+/)).filter((parts) => parts[0] && !parts[0].startsWith('#'));
  expect(rules.at(-1)).toEqual(['/*', '/404.html', '404']);
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle('Page not found | Shimizu Technology');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('We couldn’t find that page.');
  await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Browse our work' })).toHaveAttribute('href', '/work/');
});

test('buttons give press feedback with transform and color only', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const action = page.getByRole('main').getByRole('link', { name: 'Talk to our team', exact: true }).first();
  const transition = await action.evaluate((element) => getComputedStyle(element).transitionProperty);
  expect(transition).toBe('background-color, transform');
  const box = await action.boundingBox();
  await page.mouse.move((box?.x ?? 0) + 10, (box?.y ?? 0) + 10);
  await page.mouse.down();
  await expect.poll(() => action.evaluate((element) => getComputedStyle(element).transform)).toBe('matrix(0.98, 0, 0, 0.98, 0, 0)');
  await page.mouse.up();
});

for (const [slug, name, homeTitle, homeDesc] of [
  [
    'workouts',
    'Håfa Workouts',
    'Håfa Workouts — Workout Plans & Guided Sessions | Shimizu Technology',
    'Save workouts from videos and other sources, build training plans, and log your sessions on iPhone and Apple Watch. From Shimizu Technology.',
  ],
  [
    'baby',
    'Håfa Baby',
    'Håfa Baby — Pregnancy & Baby Care Companion | Shimizu Technology',
    'A private iPhone pregnancy and baby-care companion from Shimizu Technology: saved sources, journal, feeding and sleep logs, routines, and optional AI answers.',
  ],
]) {
  const base = `/hafa-${slug}`;
  const pages: Record<string, [string, string, string]> = {
    '/support': ['Support', ' support', `Getting started, import help, account deletion and contact details for ${name}.`],
    '/privacy': ['Privacy Policy', ' privacy policy', `Information collected, optional AI processing, storage, sharing and deletion in ${name}.`],
    '/terms': ['Terms of Use', ' terms of use', `Rules for using ${name}, sharing workouts to Discover, and training safely.`],
    '/delete-account': ['Account Deletion', ' account deletion', `How to delete your ${name} data or your whole Håfa account, and what is deleted or kept.`],
  };
  const deletionHeading = slug === 'baby' ? 'Deleting your information' : 'Account and data deletion';
  const navLabel: Record<string, string> = { '/support': 'Support', '/privacy': 'Privacy', '/terms': 'Terms' };
  for (const suffix of ['', '/support', '/privacy', ...(slug === 'workouts' ? ['/terms', '/delete-account'] : [])]) {
    test(`${base}${suffix} renders product content, metadata and navigation`, async ({ page }) => {
      const response = await page.goto(base + suffix);
      expect(response?.ok()).toBeTruthy();
      const title = suffix ? `${name} ${pages[suffix][0]} | Shimizu Technology` : homeTitle;
      await expect(page).toHaveTitle(title);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name + (suffix ? pages[suffix][1] : ''));
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://shimizu-technology.com' + base + suffix);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
      const description = suffix ? pages[suffix][2] : homeDesc;
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', description);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description);
      const nav = page.getByRole('navigation', { name, exact: true });
      await expect(nav.getByRole('link', { name: 'Support', exact: true })).toHaveAttribute('href', base + '/support');
      await expect(nav.getByRole('link', { name: 'Privacy', exact: true })).toHaveAttribute('href', base + '/privacy');
      if (slug === 'workouts') await expect(nav.getByRole('link', { name: 'Terms', exact: true })).toHaveAttribute('href', base + '/terms');
      else await expect(nav.getByRole('link', { name: 'Terms', exact: true })).toHaveCount(0);
      const footer = page.getByRole('navigation', { name: 'Product information' });
      if (slug === 'workouts') await expect(footer.getByRole('link', { name: 'Delete account', exact: true })).toHaveAttribute('href', base + '/delete-account');
      else await expect(footer.getByRole('link', { name: 'Delete account', exact: true })).toHaveCount(0);
      if (suffix) {
        if (navLabel[suffix]) await expect(nav.getByRole('link', { name: navLabel[suffix], exact: true })).toHaveAttribute('aria-current', 'page');
        await expect(page.getByRole('link', { name: 'support@shimizu-technology.com' }).first()).toHaveAttribute('href', /^mailto:support@shimizu-technology\.com\?subject=/);
        if (suffix === '/terms') await expect(page.getByRole('heading', { name: 'What isn’t allowed' })).toBeVisible();
        else if (suffix === '/delete-account') await expect(page.getByRole('heading', { name: 'Delete in the app' })).toBeVisible();
        else await expect(page.getByRole('heading', { name: suffix === '/privacy' ? deletionHeading : 'Account and data deletion' })).toBeVisible();
      } else {
        await expect(page.getByText(/no (public )?App Store download (link here )?yet/)).toBeVisible();
        expect(await page.locator('a[href*="apps.apple.com"]').count()).toBe(0);
        expect(await contrastOf(page, '.hafa-document .hafa-button')).toBeGreaterThanOrEqual(4.5);
        expect(await contrastOf(page, '.hafa-document .hafa-button-secondary')).toBeGreaterThanOrEqual(4.5);
      }
      await page.setViewportSize({ width: 320, height: 812 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('#hafa-main')).toBeFocused();
    });
  }
  test(`${base} product 404, trailing slash and deletion deep link`, async ({ page }) => {
    const response = await page.goto(base + '/missing');
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle('Page not found — ' + name);
    await page.getByRole('link', { name: 'Return to ' + name }).click();
    await expect(page).toHaveTitle(homeTitle);
    await page.goto(base + '/support/');
    await expect(page).toHaveTitle(`${name} Support | Shimizu Technology`);
    await page.getByRole('navigation', { name, exact: true }).getByRole('link', { name: 'Privacy', exact: true }).click();
    await expect(page).toHaveTitle(`${name} Privacy Policy | Shimizu Technology`);
    await page.goto(base + '/privacy#deletion');
    await expect(page.getByRole('heading', { name: deletionHeading })).toBeFocused();
    if (slug === 'baby') {
      for (const suffix of ['/terms', '/delete-account']) {
        await page.goto(base + suffix);
        await expect(page).toHaveTitle('Page not found — ' + name);
      }
    }
  });
}

test('Workouts privacy covers Apple Health and the terms cover shared content', async ({ page }) => {
  await page.goto('/hafa-workouts/privacy#health');
  const health = page.getByRole('heading', { name: 'Apple Health and Apple Watch' });
  await expect(health).toBeFocused();
  const policy = page.locator('.hafa-document');
  await expect(policy).toContainText('We never use Health data for advertising or marketing, we never sell it');
  await expect(policy).toContainText('does not store Health data in iCloud');
  await expect(policy).toContainText('Unless you turn on heart-rate summaries (below), heart rate stays on your iPhone and is not sent to our server.');
  await expect(policy).not.toContainText(/\bbeta\b|testers/i);
  await policy.getByRole('link', { name: 'terms of use' }).click();
  await expect(page).toHaveTitle('Håfa Workouts Terms of Use | Shimizu Technology');
  const terms = page.locator('.hafa-document');
  await expect(terms).toContainText('Check with a doctor before you start a new exercise program');
  await expect(terms).toContainText('Coach suggestions can be wrong');
  await expect(terms).toContainText('suspend or close accounts');
  await expect(terms.getByRole('link', { name: 'privacy policy' })).toHaveAttribute('href', '/hafa-workouts/privacy');
  await page.goto('/hafa-workouts/support');
  await expect(page.locator('.hafa-document').getByRole('link', { name: 'terms of use' }).first()).toHaveAttribute('href', '/hafa-workouts/terms');
  await expect(page.locator('.hafa-document')).not.toContainText(/\bbeta\b|testers/i);
});

test('Workouts account deletion explains both in-app paths and the email fallback', async ({ page }) => {
  for (const source of ['/hafa-workouts/support', '/hafa-workouts/privacy', '/hafa-workouts/terms']) {
    await page.goto(source);
    await expect(page.locator('.hafa-document').getByRole('link', { name: 'account deletion page' }).first()).toHaveAttribute('href', '/hafa-workouts/delete-account');
  }
  await page.goto('/hafa-workouts/delete-account/');
  await expect(page).toHaveTitle('Håfa Workouts Account Deletion | Shimizu Technology');
  const document = page.locator('.hafa-document');
  for (const label of ['Account data and deletion', 'Review Workouts-only removal', 'Review whole-account deletion', 'Erase my Workouts data', 'Delete my whole Håfa account']) {
    await expect(document.getByText(label, { exact: true }).first()).toBeVisible();
  }
  await expect(document).toContainText('Workouts already saved in Apple Health');
  await expect(document).toContainText('stay for up to 48 hours');
  await expect(document.getByRole('link', { name: 'support@shimizu-technology.com' })).toHaveAttribute('href', 'mailto:support@shimizu-technology.com?subject=H%C3%A5fa%20Workouts%20account%20deletion');
  await page.goto('/hafa-workouts/delete-account#email');
  await expect(page.getByRole('heading', { name: 'If you can’t use the app' })).toBeFocused();
});

test('new product deployment entries and sitemap match the route contract', async () => {
  const rules = readFileSync('dist/_redirects', 'utf8').split('\n').map((line) => line.trim().split(/\s+/));
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const slug of ['workouts', 'baby']) {
    const base = `/hafa-${slug}`;
    expect(readFileSync(`dist/hafa-${slug}-app.html`, 'utf8')).toContain('Håfa ' + (slug === 'baby' ? 'Baby' : 'Workouts'));
    for (const suffix of ['', '/support', '/privacy', ...(slug === 'workouts' ? ['/terms', '/delete-account'] : [])]) {
      expect(sitemap).toContain(`<loc>https://shimizu-technology.com${base}${suffix}</loc>`);
      for (const slash of ['', '/']) expect(rules.find((rule) => rule[0] === base + suffix + slash)).toEqual([base + suffix + slash, `${base}-app.html`, '200']);
    }
    expect(rules.find((rule) => rule[0] === base + '/*')).toEqual([base + '/*', base + '-app.html', '404']);
  }
  expect(rules.filter((rule) => rule[0]).at(-1)).toEqual(['/*', '/404.html', '404']);
});

for (const slug of ['workouts', 'baby']) {
  test(`Håfa ${slug} dedicated entry does not load company analytics`, async ({ page }) => {
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    await page.goto(`/hafa-${slug}/privacy`);
    await expect(page).toHaveTitle(`Håfa ${slug === 'baby' ? 'Baby' : 'Workouts'} Privacy Policy | Shimizu Technology`);
    await expect(page.getByRole('heading', { name: slug === 'baby' ? 'Companies that help us run the app' : 'Storage and service providers' })).toBeVisible();
    expect(requests.filter((url) => /posthog|\/assets\/(home|inner|project)-/.test(url))).toEqual([]);
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('meta[name="theme-color"][media="(prefers-color-scheme: dark)"]')).toHaveAttribute('content', '#1c292b');
  });
}

// A synthetic code. Only an explicit app handoff may use it; no external requests or storage.
const joinPath = '/join/hfbi_v1.not-a-real-code-only-for-this-test';
const joinCsp = "default-src 'none'; script-src 'sha256-Y/QH5jDeb8GsRPZpsCr8uPxzbJKAtMVbrrjh+PMCqzs='; img-src 'self'; font-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'";

test('the app-association file opens only family links in Håfa Baby', async ({ request }) => {
  // Apple won't follow a redirect, so one has to fail here.
  const response = await request.get('/.well-known/apple-app-site-association', { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  // vite preview can't apply Netlify's headers, so locally the header rule is what's checked.
  if (isDeploymentTest) {
    expect(response.headers()['content-type']).toContain('application/json');
  } else {
    const headers = readFileSync('dist/_headers', 'utf8');
    expect(headers).toMatch(/\/\.well-known\/apple-app-site-association\n\s+Content-Type: application\/json/);
  }
  expect(await response.json()).toEqual({
    applinks: { details: [{
      appIDs: ['4T358A5S74.com.shimizutechnology.hafababy'],
      components: [{ '/': '/join/*', comment: 'Family invitation links for Håfa Baby' }],
    }] },
  });
});

test('join paths offer an explicit app handoff without external disclosure', async ({ page, request }) => {
  const requests: string[] = [], finished: string[] = [];
  page.on('request', (sent) => requests.push(sent.url()));
  page.on('requestfinished', (sent) => finished.push(sent.url()));
  if (isDeploymentTest) {
    for (const path of [joinPath, '/join', '/join/']) {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      expect(response.headers()['referrer-policy']).toBe('no-referrer');
      expect(response.headers()['x-robots-tag']).toContain('noindex');
      expect(response.headers()['cache-control'].split(',').map((directive) => directive.trim()).sort()).toEqual(['no-store', 'no-transform']);
      expect(response.headers()['content-security-policy']).toBe(joinCsp);
    }
  } else {
    // vite preview can't apply Netlify's rules, so check the rules and the page separately.
    const rules = readFileSync('dist/_redirects', 'utf8').split('\n').map((line) => line.trim().split(/\s+/));
    for (const path of ['/join', '/join/', '/join/*']) expect(rules.find((rule) => rule[0] === path)).toEqual([path, '/join.html', '200']);
    const headers = readFileSync('dist/_headers', 'utf8');
    for (const path of ['/join', '/join/*']) expect(headers).toContain(`\n${path}\n  Referrer-Policy: no-referrer\n  X-Robots-Tag: noindex\n  Cache-Control: no-store, no-transform\n  Content-Security-Policy: ${joinCsp}\n`);
    await page.route(`**${joinPath}`, (route) => route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': joinCsp }, body: readFileSync('dist/join.html', 'utf8') }));
  }
  await page.goto(joinPath);
  await expect(page).toHaveTitle('Join a family in Håfa Baby');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Join your family in Håfa Baby');
  await expect(page.getByRole('link', { name: 'Open Håfa Baby' })).toHaveAttribute('href', `hafababy://join/${joinPath.split('/').at(-1)}`);
  await page.getByText('Need to install or update the app?').click();
  await expect(page.getByRole('link', { name: 'Get TestFlight' })).toHaveAttribute('href', 'https://apps.apple.com/app/testflight/id899247664');

  expect(await page.locator('main').innerText()).not.toContain('hfbi_v1');
  expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }))).toEqual({ local: 0, session: 0 });
  // Netlify adds its review drawer to deploy previews only, and the CSP stops it loading. Production permits only the hash-pinned handoff script.
  const previewDrawer = process.env.DEPLOY_URL?.includes('deploy-preview') ? ':not([src="/.netlify/scripts/cdp"])' : '';
  expect(await page.locator(`script${previewDrawer}`).count()).toBe(1);
  expect(await page.locator(`script${previewDrawer}`).getAttribute('src')).toBeNull();
  expect(finished.filter((url) => url.includes('/.netlify/'))).toEqual([]);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('meta[name="referrer"]')).toHaveAttribute('content', 'no-referrer');
  expect(requests.filter((url) => /posthog|\/assets\//.test(url))).toEqual([]);
  // Only the page itself may carry the path. Its font and image requests don't.
  expect(requests.filter((url) => url.includes('hfbi_v1'))).toHaveLength(1);
  expect(requests.filter((url) => new URL(url).host !== new URL(page.url()).host)).toEqual([]);
  expect(readFileSync('dist/sitemap.xml', 'utf8')).not.toContain('/join');
});

test('the join page fits a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  if (!isDeploymentTest) await page.route(`**${joinPath}`, (route) => route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': joinCsp }, body: readFileSync('dist/join.html', 'utf8') }));
  await page.goto(joinPath);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});


test('malformed or missing invitation codes never create an app action', async ({ page }) => {
  for (const path of ['/join', '/join/not-a-code', '/join/hfbi_v1.%22%3E%3Cscript%3E', '/join/hfbi_v1.abcdefghijklmnopqrstuvwxyz/extra']) {
    if (!isDeploymentTest) await page.route(`**${path}`, (route) => route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': joinCsp }, body: readFileSync('dist/join.html', 'utf8') }));
    await page.goto(path);
    await expect(page.getByRole('link', { name: 'Open Håfa Baby' })).toHaveCount(0);
    await expect(page.getByText('Open the invitation link from your message to continue.')).toBeVisible();
  }
});


test('join actions remain readable at large text in light and dark on a small phone', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 640 });
  if (!isDeploymentTest) await page.route(`**${joinPath}`, (route) => route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': joinCsp }, body: readFileSync('dist/join.html', 'utf8') }));
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto(joinPath);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await expect(page.getByRole('link', { name: 'Open Håfa Baby' })).toBeVisible();
    await page.getByText('Need to install or update the app?').click();
    await expect(page.getByRole('heading', { name: 'Tap your family invitation again' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`join-${colorScheme}-large.png`), fullPage: true });
  }
});

test('Little Island deployment entries, sitemap, and dedicated zero-analytics routes match contract', async ({ page }) => {
  const rules = readFileSync('dist/_redirects', 'utf8').split('\n').map((line) => line.trim().split(/\s+/));
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  expect(readFileSync('dist/little-island-app.html', 'utf8')).toContain('Little Island: Family Games');
  for (const suffix of ['', '/support', '/privacy']) {
    expect(sitemap).toContain(`<loc>https://shimizu-technology.com/little-island${suffix}</loc>`);
    for (const slash of ['', '/']) expect(rules.find((rule) => rule[0] === '/little-island' + suffix + slash)).toEqual(['/little-island' + suffix + slash, '/little-island-app.html', '200']);
  }
  expect(rules.find((rule) => rule[0] === '/little-island/*')).toEqual(['/little-island/*', '/little-island-app.html', '404']);

  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('/little-island');
  await expect(page).toHaveTitle('Little Island: Family Games — Offline Kids & Family Games | Shimizu Technology');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Little Island: Family Games');

  await page.goto('/little-island/support');
  await expect(page).toHaveTitle('Little Island: Family Games Support | Shimizu Technology');
  await expect(page.getByRole('heading', { name: 'Nearby family rooms (Picnic Mystery)' })).toBeVisible();

  await page.goto('/little-island/privacy');
  await expect(page).toHaveTitle('Little Island: Family Games Privacy Policy | Shimizu Technology');
  await expect(page.getByRole('heading', { name: 'Data not collected' })).toBeVisible();
  await expect(page.locator('.hafa-document')).toContainText('no user accounts, no advertising, no third-party analytics or tracking SDKs');
  await expect(page.locator('.hafa-document')).toContainText('_li-mystery._tcp');
  expect(requests.filter((url) => /posthog|\/assets\/(home|inner|project)-/.test(url))).toEqual([]);

  await page.goto('/little-island/missing');
  await expect(page).toHaveTitle('Page not found — Little Island: Family Games');
});

test('Contact in the header, menu and footer opens the contact page, and a note someone has started goes along', async ({ page }) => {
  await page.route('**/__forms.html', (route) => route.abort());
  const inHeader = async (width: number) => {
    if (width > 960) return page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' });
    await page.getByRole('button', { name: 'Menu' }).click();
    return page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Contact' });
  };
  const inFooter = () => page.getByRole('contentinfo').getByRole('link', { name: 'Contact' });
  const form = page.getByRole('form', { name: 'Send a project note' });
  for (const path of ['/', '/services/', '/work/hafagolf/', '/payroll/', '/404.html', '/contact/?topic=payroll']) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      for (const link of [() => inHeader(width), inFooter]) {
        await page.goto(path);
        await (await link()).click();
        await expect(page).toHaveURL(/\/contact\/$/);
        await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
        await expect(form.getByLabel('What do you need?')).toHaveValue('');
      }
    }
  }

  for (const [path, topic] of [['/', ''], ['/work/hafagolf/', 'Events'], ['/contact/?topic=payroll', 'Payroll']]) {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(path);
      await form.getByLabel('Your name').fill('Sample Person');
      await form.getByLabel('What do you need?').fill('We track shifts on paper.');
      await (await inHeader(width)).click();
      await expect(page).toHaveURL(/\/contact\/$/);
      await expect(form.getByLabel('Your name')).toHaveValue('Sample Person');
      await expect(form.getByLabel('What do you need?')).toHaveValue('We track shifts on paper.');
      if (topic) await expect(form.locator('[name="topic"]')).toHaveValue(topic);
      await expect(form.getByLabel('What do you need?')).toBeInViewport();
      // It's handed over once, and nothing of it stays behind.
      expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
      await page.goto('/services/');
      await expect(form.getByLabel('What do you need?')).toHaveValue('');
    }
  }

  // Buttons inside a page go to that page's own form.
  await page.goto('/contact/');
  await page.getByRole('main').getByRole('link', { name: 'Write us a note' }).click();
  await expect(form.getByLabel('What do you need?')).toBeFocused();

  // A topic someone picked for their own note stays, whatever the next link is about.
  await page.goto('/services/');
  await page.getByLabel('Topic (optional)').selectOption('Events');
  await page.getByLabel('Your name').fill('Sample Person');
  await page.getByRole('link', { name: 'Talk about a website' }).click();
  await expect(page.getByLabel('Topic (optional)')).toHaveValue('Events');
});

test('project pages show no open registration for a real charity event', async ({ page }) => {
  await page.goto('/work/hafagolf/');
  await expect(page.locator('img[src*="golf-for-wishes"]')).toHaveCount(0);
  await page.goto('/work/giaa-golf-tournament/');
  await expect(page.getByText('Site offline')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Read the tournament recap' })).toHaveAttribute('href', /guamairport\.com/);
});

test('every page gives software one price line: quoted after planning', async ({ request }) => {
  test.skip(isDeploymentTest);
  for (const path of companyPaths) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/quoted? after a free call/i);
    if (path === '/' || path === '/services/' || path === '/contact/' || path.startsWith('/work/')) expect(html, path).toMatch(/quoted after planning/i);
  }
});

test('the header has room for a system that draws its letters wider', async ({ page }) => {
  await page.goto('/');
  // Linux already draws our name about 10px wider, so .3px there matches .8px on a Mac.
  const spacing = process.platform === 'linux' ? .3 : .8;
  await page.addStyleTag({ content: `.hd * { letter-spacing: ${spacing}px !important; }` });
  await page.evaluate(() => document.fonts.ready);
  const phones = Array.from({ length: 17 }, (_, step) => 320 + step * 5);
  // Then both sides of every width where the header changes.
  for (const width of [...phones, 374, 439, 440, 639, 640, 768, 899, 900, 959, 960, 1023, 1024, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    const { across, ends } = await page.evaluate(() => ({
      across: document.documentElement.scrollWidth,
      ends: Math.max(...[...document.querySelectorAll('.hd-in > *')].map((part) => part.getBoundingClientRect().right)),
    }));
    expect(across, `${width}`).toBeLessThanOrEqual(width);
    expect(ends, `${width}`).toBeLessThanOrEqual(width);
  }
});
