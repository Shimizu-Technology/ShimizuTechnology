import { existsSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const deploymentTest = process.env.DEPLOY_ROUTE_TEST === '1';

const pages = [
  { path: '/', title: /^Websites and software, built on Guam\.$/, share: 'home' },
  { path: '/work/', title: /^Twelve projects\. Try a demo or compare screens\.$/, share: 'work' },
  { path: '/services/', title: /^What do you need built\?$/, share: 'services' },
  { path: '/services/care/', title: /^Someone to call after launch\.$/, share: 'care' },
  { path: '/payroll/', title: /Guam payroll with Cornerstone Accounting/, share: 'payroll' },
  { path: '/events/', title: /Get people registered and through the door/, share: 'events' },
  { path: '/contact/', title: /^Tell us what slows you down\.$/, share: 'contact' },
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
    // The live pages are open to search engines. Only the wrong-address page isn't.
    expect(html).not.toMatch(/noindex/i);
    for (const tag of ['og:title', 'og:description', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image:alt']) expect(html, tag).toMatch(new RegExp(`="${tag}" content="[^"]{20,}"`));
    if (!deploymentTest) expect(existsSync(`dist${path}index.html`)).toBe(true);
  }
  const distinct = await Promise.all(pages.map(async ({ path }) => /<title>(.*?)<\/title>\s*<meta name="description" content="(.*?)"/.exec(await (await request.get(path)).text())!.slice(1)));
  for (const at of [0, 1]) expect(new Set(distinct.map((each) => each[at])).size).toBe(pages.length);
  const favicon = await request.get('/images/shimizu-favicon.png');
  expect(favicon.ok()).toBe(true);
  expect(favicon.headers()['content-type']).toContain('image/png');
  const overview = await request.get('/shimizu-technology-overview.pdf');
  expect(overview.ok()).toBe(true);
  expect(overview.headers()['content-type']).toContain('application/pdf');
});

test('the company overview download lives in the footer of every page', async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    const label = 'Company overview (PDF)';
    await expect(page.getByRole('main').getByRole('link', { name: label })).toHaveCount(0);
    const link = page.getByRole('contentinfo').getByRole('link', { name: label });
    await expect(link).toHaveAttribute('href', '/shimizu-technology-overview.pdf');
    await expect(link).toHaveAttribute('download', '');
  }
});

test('explicit marketing index files show their own pages', async ({ page }) => {
  for (const { path, title } of pages) {
    await page.goto(path + 'index.html');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  }
});

test('Netlify serves the slashless contact URL with its inquiry topic', async ({ page }) => {
  const response = await page.goto('/contact?topic=payroll');
  expect(response?.ok()).toBe(true);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://shimizu-technology.com/contact/');
  await expect(page.getByLabel('Topic (optional)')).toHaveValue('Payroll');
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

    // Every ask moves to the form on its own page, with its topic.
    for (const [path, label, slug, topic] of [
      ['/services/#websites', 'Talk about a website', 'website', 'Websites & Online Presence'],
      ['/services/#software', 'Talk about custom software', 'software', 'Business Software'],
      ['/services/care/', 'Ask about monthly care', 'care', 'Ongoing Support'],
      ['/events/', 'Ask about your event', 'events', 'Events'],
    ]) {
      await page.goto(path);
      const ask = page.getByRole('main').getByRole('link', { name: label, exact: true }).first();
      await expect(ask).toHaveAttribute('href', '#contact');
      // Before the script is running, the link only jumps to the form.
      await expect(page.locator('#contact form')).toHaveAttribute('novalidate', '');
      await ask.press('Enter');
      await expect(page.locator('#ct-title')).toBeInViewport();
      await expect(page.getByLabel('What do you need?')).toBeFocused();
      await expect(page.locator('#contact [name="topic"]')).toHaveValue(topic);
      await page.goto(`/contact/?topic=${slug}`);
      await expect(page.getByLabel('Topic (optional)')).toHaveValue(topic);
    }

    await page.goto('/work/');
    if (width === 390) {
      await page.getByRole('button', { name: 'Menu' }).press('Enter');
      await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Payroll' }).press('Enter');
    } else {
      await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Payroll' }).press('Enter');
    }
    await expect(page).toHaveURL(/\/payroll\/$/);
    await expect(page.getByRole('link', { name: 'Existing client sign-in' })).toHaveAttribute('href', 'https://payroll.shimizu-technology.com/login');
    // Both screens, from the employer's side and the employee's, are the approved demo ones.
    const screens = page.locator('.pay-show img');
    await expect(screens).toHaveCount(2);
    for (const image of await screens.all()) await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByText('Cornerstone quotes your payroll after the demo.')).toHaveCount(1);
    await expect(page.locator('.pay-show')).toContainText('Demo data. All names fictional.');
    // Payroll ends with a phone, an email and one button, and the button opens the contact page with its topic picked.
    await expect(page.locator('#contact form')).toHaveCount(0);
    const demos = page.getByRole('link', { name: 'Request a payroll demo' });
    await expect(demos).toHaveCount(2);
    for (const demo of await demos.all()) {
      await expect(demo).toBeVisible();
      await expect(demo).toHaveAttribute('href', '/contact/?topic=payroll#contact');
    }
    if (width === 390) {
      await expect(screens.nth(1)).toBeHidden();
      await page.getByRole('button', { name: 'The employee' }).click();
    }
    await expect(screens.nth(1)).toBeVisible();

    await demos.first().click();
    await expect(page).toHaveURL(/\/contact\/\?topic=payroll#contact$/);
    await expect(page.getByLabel('Topic (optional)')).toHaveValue('Payroll');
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
  await expect(page.locator('#websites')).toContainText('From $5,000');
  await expect(page.locator('#websites')).toContainText('Up to five mobile-friendly pages and a contact or quote form');
  await expect(page.getByText(/^Custom web apps start at \$12,000 for a focused first phase/)).toBeVisible();
  await expect(page.locator('#prices')).toContainText('From $250');

  await page.goto('/');
  await expect(page.locator('main')).toContainText('Websites start at $5,000');
  await expect(page.locator('#prices')).toContainText('From $250 a month');
  await expect(page.locator('main')).not.toContainText(/\$(115|450|850|12,000)|Ambros|GBC|App Store launches/);
});

test('mobile About link shows its section and the AIRE tile opens its project page', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/services/']) {
    await page.goto(path);
    await page.getByRole('button', { name: 'Menu' }).press('Enter');
    await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'About', exact: true }).press('Enter');
    await expect(page.locator('#about h2')).toBeInViewport();
    await expect(page.getByRole('navigation', { name: 'Menu' })).toBeHidden();
    await expect.poll(() => page.locator('body').evaluate(el => el.style.overflow)).not.toBe('hidden');
  }
  await page.goto('/');
  await page.locator('#projects').getByRole('link', { name: /^AIRE Services/ }).click();
  await expect(page).toHaveURL(/\/work\/aire-services\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AIRE Services');
  await page.goto('/work/#aire-services');
  await expect(page.locator('#aire-services')).toBeInViewport();
});

test('legacy payroll inquiry link still selects Payroll', async ({ page }) => {
  await page.goto('/?topic=payroll#contact');
  await expect(page.locator('#contact [name="topic"]')).toHaveValue('Payroll');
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
  await expect(page.getByRole('main')).toContainText('W-2GU');
  for (const form of ['Form 500', 'Form 941', '1099-NEC']) await expect(page.getByRole('main')).toContainText(form);
  await expect(page.getByText('Rolling out: the employer portal and the employee app.')).toBeVisible();
  await expect(page.getByText('See their pay stubs, as access rolls out.')).toBeVisible();
});

test('events show both tools and link to historical proof', async ({ page }) => {
  await page.goto('/events/');
  await expect(page.getByRole('heading', { name: 'HåfaPass', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'HafaGolf', exact: true })).toBeVisible();
  // No prices of the tools themselves.
  for (const section of ['.open', '.tool', '.nums']) for (const text of await page.locator(section).allInnerTexts()) expect(text).not.toMatch(/\$\d/);
  await expect(page.getByRole('link', { name: 'Read the airport’s recap' })).toHaveAttribute(
    'href', /^https:\/\/www\.guamairport\.com\/.+\.pdf#page=12$/,
  );
  await expect(page.locator('a[href*="giaa-tournament.com"]')).toHaveCount(0);
  await expect(page.locator('.tool img')).toHaveCount(3);
  await expect(page.locator('.tool figcaption')).toHaveText(['Sample data', 'Sample data', 'Sample data']);
  // The recap is about the airport's tournament, so its link stays with that number.
  await expect(page.locator('.nums li', { hasText: 'Edward A.P. Muna II' }).getByRole('link', { name: 'Read the airport’s recap' })).toHaveCount(1);
  await expect(page.getByLabel('What do you need?')).toHaveAccessibleDescription(/your date, expected attendance and how you’ll take payment/);
  // The scanner is the one from HåfaPass's own page, and it counts a ticket once.
  const door = page.locator('.pass');
  await expect(door).toContainText('4 checked in');
  await door.getByRole('button', { name: 'Scan the ticket' }).click();
  await expect(door).toContainText('Admitted');
  await door.getByRole('button', { name: 'Scan it again' }).click();
  await expect(door).toContainText('Already admitted');
  await expect(door).toContainText('5 checked in');
  await expect(page.locator('.open')).toContainText('Demo data. All names fictional.');
  await expect(page.getByRole('link', { name: 'Visit HåfaPass' })).toHaveAttribute('href', 'https://hafapass.shimizu-technology.com/');
  await expect(page.getByRole('link', { name: 'Explore HafaGolf' })).toHaveAttribute('href', 'https://golf.shimizu-technology.com/');
  await expect(page.getByRole('link', { name: 'See the project for Hafaloha Orders' })).toHaveAttribute('href', '/work/hafaloha-orders/');
  await expect(page.locator('.nums')).toContainText('VIP orders at Hafaloha’s concert on March 29, 2025.');
});

test('contact sends no analytics while a visitor fills in the form', async ({ page }) => {
  const analyticsRequests: string[] = [];
  await page.route(/posthog|google-analytics|googletagmanager/i, route => {
    analyticsRequests.push(route.request().url());
    return route.abort();
  });
  await page.goto('/contact/?topic=payroll');
  await page.getByLabel('Your name').fill('Demo visitor');
  await page.getByLabel('Email or phone').fill('demo@example.invalid');
  await page.getByLabel('What do you need?').fill('This text stays in the form.');
  await page.getByLabel('Topic (optional)').selectOption('Events');
  expect(analyticsRequests).toEqual([]);
});


test('the home page keeps its ten projects in order, five to try, and a way to the free demo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header img')).toHaveAttribute('src', '/images/shimizu-logo.png');
  await expect(page.locator('#projects .wall-name')).toHaveText([
    'AIRE Services', 'Cornerstone Payroll', 'HåfaPass', 'Marianas Open', 'Code School of Guam', 'Håfa Recipes', 'TraceBuddy', 'HafaGolf', 'HåfaGPT', 'Hafa Code',
  ]);
  for (const slug of ['hafa-code', 'hafagolf', 'cornerstone-payroll']) await expect(page.locator(`#projects a[href="/work/${slug}/"]`)).toBeVisible();
  await expect(page.locator('#try [role="group"] button').first()).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.try-tabs button')).toHaveText(['HåfaPass', 'AIRE', 'HafaGolf', 'Hafaloha', 'Marianas Open']);
  await expect(page.locator('#free-concept')).toContainText('free working demo');
  await expect(page.locator('#free-concept')).toContainText('paid planning');
  const ask = page.getByRole('link', { name: 'Ask our team for a demo' });
  await ask.click();
  await expect(page.getByLabel('What do you need?')).toBeInViewport();

  await page.goto('/services/');
  await expect(page.getByText(/we build a free working demo/)).toBeVisible();
});

test('Work filters survive reload, history, and returning from a project', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.getByRole('heading', { name: 'Project archive', level: 2 })).toHaveCount(0);
  const filters = page.getByRole('group', { name: 'Show' });
  const names = page.locator('#projects li b');
  await expect(filters.getByRole('button')).toHaveText(['All', 'Websites', 'Software', 'Events', 'Our own']);
  await filters.getByRole('button', { name: 'Websites' }).press('Enter');
  await expect(page).toHaveURL(/\?type=websites$/);
  await expect(names).toHaveText(['AIRE Services', 'Marianas Open', 'Code School of Guam']);
  await expect(page.getByRole('status').filter({ hasText: 'projects' })).toHaveText('3 projects');
  await page.reload();
  await expect(filters.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');
  await filters.getByRole('button', { name: 'Software' }).click();
  await expect(page).toHaveURL(/\?type=business-software$/);
  await expect(names).toHaveText(['AIRE Services', 'Cornerstone Payroll', 'Code School of Guam']);
  await page.goBack();
  await expect(filters.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#marianas-open').getByRole('link').click();
  await expect(page).toHaveURL(/\/work\/marianas-open\/$/);
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').click();
  await expect(page).toHaveURL(/\?type=websites$/);
  await expect(filters.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/work/index.html?type=websites&utm_source=qa');
  await page.locator('#marianas-open').getByRole('link').click();
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link'))
    .toHaveAttribute('href', '/work/?type=websites');
});

for (const width of [390, 1280]) {
  test(`every Work filter fills its rows at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/work/');
    for (const button of await page.getByRole('group', { name: 'Show' }).getByRole('button').all()) {
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      const list = (await page.locator('.tiles').boundingBox())!;
      const boxes = await Promise.all((await page.locator('.tiles li').all()).map(async (tile) => (await tile.boundingBox())!));
      for (const top of new Set(boxes.map(({ y }) => Math.round(y)))) {
        const row = boxes.filter(({ y }) => Math.round(y) === top);
        expect(Math.max(...row.map(({ x, width: own }) => x + own)), await button.innerText()).toBeCloseTo(list.x + list.width, 0);
      }
    }
  });
}

test('Services shows a real screen for each job, and Care shows each change', async ({ page }) => {
  await page.goto('/services/');
  const jobs = page.locator('.jobs-names button');
  await expect(jobs).toHaveText(['A website', 'Orders', 'Staff hours', 'Payroll', 'Tickets', 'An iPhone app']);
  for (const [job, slug] of [['Orders', 'hafaloha-orders'], ['Staff hours', 'aire-services'], ['Payroll', 'cornerstone-payroll'], ['Tickets', 'hafapass'], ['An iPhone app', 'hafa-recipes'], ['A website', 'marianas-open']]) {
    const height = (await page.locator('.jobs-shown').boundingBox())!.height;
    await jobs.filter({ hasText: job }).press('Enter');
    const shown = page.locator('.jobs-shown article').filter({ visible: true });
    await expect(shown).toHaveCount(1);
    await expect(shown.getByRole('link')).toHaveAttribute('href', `/work/${slug}/`);
    await expect.poll(() => shown.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    expect((await page.locator('.jobs-shown').boundingBox())!.height).toBe(height);
  }

  // The pick is still there on the way back from a project, and its picture was never waiting on a tap.
  await jobs.filter({ hasText: 'Tickets' }).click();
  await page.locator('.jobs-shown article').filter({ visible: true }).getByRole('link').click();
  await expect(page).toHaveURL(/\/work\/hafapass\/$/);
  await page.goBack();
  await expect(jobs.filter({ hasText: 'Tickets' })).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/services/');
  await expect(jobs.first()).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => page.locator('.jobs-pic img').evaluateAll((images: HTMLImageElement[]) => images.filter((image) => image.naturalWidth).length)).toBe(6);

  await expect(page.getByRole('main').getByRole('link', { name: 'Explore event tools' })).toHaveAttribute('href', '/events/');

  // Every screen with made-up people in it says so.
  await page.goto('/events/');
  await expect(page.locator('main figure figcaption')).toHaveText(Array(5).fill('Sample data'));
  await page.goto('/work/');
  await expect(page.locator('#giaa-golf-tournament')).toContainText('Demo data. All names fictional.');

  // The contact page starts with the call, one piece of work and what happens next, and the form comes last.
  await page.goto('/contact/');
  await expect(page.getByRole('main').getByRole('link', { name: 'Websites from $5,000. Software is quoted after planning.' })).toHaveAttribute('href', '/services/#prices');
  await expect(page.getByRole('img', { name: /^Hafaloha’s ordering page/ })).toBeVisible();
  await expect(page.locator('main > section').last()).toHaveAttribute('id', 'contact');

  await page.goto('/services/care/');
  const site = page.getByRole('img', { name: /^Sample site/ });
  await expect(site).toHaveAccessibleName('Sample site for a café. Open Monday to Saturday. A photo of chicken kelaguen. No flyer yet.');
  for (const name of ['We’re closed Monday.', 'Here’s a new photo.', 'Can you post Friday’s flyer?']) await page.getByRole('button', { name }).press('Space');
  await expect(site).toHaveAccessibleName('Sample site for a café. Closed Monday. A new photo, of red rice. Friday’s flyer is up.');
});

for (const width of [320, 390, 440, 767]) {
  test(`Care’s messages and the site they change fit on one screen at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 664 });
    await page.goto('/services/care/');
    const buttons = page.locator('.keep-asks button');
    const places = () => page.locator('.keep-asks button, .keep-site').evaluateAll((boxes) => boxes.map((box) => { const { top, bottom } = box.getBoundingClientRect(); return [top + scrollY, bottom + scrollY]; }));
    const before = await places();
    expect(before[before.length - 1][1] - before[0][0]).toBeLessThan(620);
    const said = page.locator('.keep-asks [role="status"]');
    for (const [index, words] of ['The sample site now says Closed Monday.', 'The sample site has the new photo.', 'Friday’s flyer is on the sample site.'].entries()) {
      await buttons.nth(index).click();
      await expect(said).toHaveText(words);
      expect(await places()).toEqual(before);
    }
    await buttons.first().click();
    await expect(said).toHaveText('The sample site says Monday to Saturday again.');
  });
}

test('the AIRE clock rests while nobody can see it, and has the right time when they come back', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  const tab = (name: string) => page.locator('.try-tabs').getByRole('button', { name });
  const time = page.locator('.aire-time');
  await tab('AIRE').click();
  await page.getByRole('button', { name: 'Clock in' }).click();
  await page.clock.runFor(3000);
  await expect(time).toHaveText('0:00:03');

  await tab('HafaGolf').click();
  await page.clock.runFor(60_000);
  await expect(time).toHaveText('0:00:03');
  await tab('AIRE').click();
  await expect(time).toHaveText('0:01:03');

  const setHidden = (hidden: boolean) => page.evaluate((value) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => value });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (value ? 'hidden' : 'visible') });
    document.dispatchEvent(new Event('visibilitychange'));
  }, hidden);
  await setHidden(true);
  await page.clock.runFor(60_000);
  await expect(time).toHaveText('0:01:03');
  await setHidden(false);
  await expect(time).toHaveText('0:02:03');
  await page.clock.runFor(2000);
  await expect(time).toHaveText('0:02:05');
});
