import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const isDeploymentTest = process.env.DEPLOY_ROUTE_TEST === '1';

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

test('inline Netlify contact form validates, submits via mocked POST, and handles errors accessibly', async ({ page }) => {
  const requests: { url: string; body: string | null }[] = [];
  let shouldFail = false;

  await page.route('**/__forms.html', async (route) => {
    requests.push({ url: route.request().url(), body: route.request().postData() });
    if (shouldFail) {
      await route.fulfill({ status: 500, contentType: 'text/plain', body: 'Server error' });
      return;
    }
    await route.fulfill({ status: 200, contentType: 'text/html', body: 'ok' });
  });

  await page.goto('/services/');

  // Static form detection file is shipped in dist for Netlify build-time parsing.
  if (!isDeploymentTest) {
    const formsHtml = readFileSync('dist/__forms.html', 'utf8');
    expect(formsHtml).toContain('name="business-inquiry"');
    expect(formsHtml).toContain('netlify-honeypot="bot-field"');
  }

  // A service's link prefills the matching topic in the form.
  await page.getByRole('link', { name: 'Talk about custom software' }).click();
  await expect(page.getByLabel('Topic (optional)')).toHaveValue('Business Software');

  const form = page.getByRole('form', { name: 'Send a project note' });
  await expect(form.locator('input[name="form-name"]')).toHaveValue('business-inquiry');
  await expect(form.locator('input[name="bot-field"]')).toBeHidden();
  await expect(page.locator('#contact')).toContainText('we reply within 2 Guam business days.');

  // Sending empty fields marks each one and says so, without posting.
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect(form.getByRole('status')).toHaveText('Check the marked boxes.');
  await expect(form.getByLabel('What do you need?')).toBeFocused();
  for (const [label, warning] of [
    ['Your name', 'Please add your name.'], ['Email or phone', 'Please add an email or phone number.'], ['What do you need?', 'Please tell us a little about it.'],
  ]) {
    await expect(form.getByLabel(label)).toHaveAttribute('aria-invalid', 'true');
    await expect(form.getByLabel(label)).toHaveAccessibleDescription(new RegExp(warning.replace(/\./g, '\\.')));
    await expect(form.getByText(warning)).toBeVisible();
  }
  expect(requests).toHaveLength(0);

  // A contact detail nobody could answer is flagged on the way out of the field, and local and international numbers pass.
  const contact = form.getByLabel('Email or phone');
  for (const [text, bad] of [['x', true], ['483-0219', false], ['call me', true], ['+81 3 1234 5678', false], ['671-555-0199 ext 2', false], ['671-555-0199 ext. 2', false], ['(671) 555-0199 x2', false], ['ext 2', true], ['555 ext 12345', true], ['avery@', true], ['avery@example.com', false]] as const) {
    await contact.fill(text);
    await contact.blur();
    await expect(form.getByText('Check this email or phone number.')).toHaveCount(bad ? 1 : 0);
  }
  await contact.fill('x');
  await form.getByLabel('Your name').fill('Avery Lindqvist');
  await form.getByLabel('What do you need?').fill('Replace weekly spreadsheet tracking for our office.');
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect(contact).toBeFocused();
  expect(requests).toHaveLength(0);

  // Fill fields and test error handling (no page reload, typed values preserved).
  await form.getByLabel('Your name').fill('Avery Lindqvist');
  await form.getByLabel('Email or phone').fill('avery@example.com');
  await form.getByLabel('What do you need?').fill('Replace weekly spreadsheet tracking for our office.');

  shouldFail = true;
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect(form.getByRole('status').getByRole('link', { name: 'email us' })).toHaveAttribute('href', 'mailto:hello@shimizu-technology.com');
  await expect(form.getByRole('status')).toContainText('your note is still here');
  const height = (await page.locator('#contact').boundingBox())!.height;
  await expect(form.getByLabel('Your name')).toHaveValue('Avery Lindqvist');
  expect(requests).toHaveLength(1);

  // Retry succeeds with expected url-encoded payload.
  shouldFail = false;
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect(page.getByRole('heading', { name: 'Note received.', level: 3 })).toBeVisible();
  expect(requests).toHaveLength(2);

  const submitted = new URLSearchParams(requests[1].body ?? '');
  expect(submitted.get('form-name')).toBe('business-inquiry');
  expect(submitted.get('topic')).toBe('Business Software');
  expect(submitted.get('name')).toBe('Avery Lindqvist');
  expect(submitted.get('contact')).toBe('avery@example.com');
  expect(submitted.get('message')).toContain('spreadsheet tracking');
  expect(submitted.get('bot-field')).toBe('');
  expect([...submitted.keys()].sort()).toEqual(['bot-field', 'contact', 'form-name', 'message', 'name', 'topic']);

  // The page doesn't move under the reader, and another note can follow.
  expect((await page.locator('#contact').boundingBox())!.height).toBeCloseTo(height, 0);
  await page.getByRole('button', { name: 'Send another note' }).click();
  await expect(form.getByLabel('Your name')).toHaveValue('');
});

test('a form with its topic out of view still sends the topic', async ({ page }) => {
  let body = '';
  await page.route('**/__forms.html', async (route) => { body = route.request().postData() ?? ''; await route.fulfill({ status: 200, contentType: 'text/html', body: 'ok' }); });
  await page.goto('/services/care/');
  const form = page.getByRole('form', { name: 'Send a project note' });
  await form.getByLabel('Your name').fill('Avery Lindqvist');
  await form.getByLabel('Email or phone').fill('483-0219');
  await form.getByLabel('What do you need?').fill('Our site needs looking after.');
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect(page.getByRole('heading', { name: 'Note received.' })).toBeVisible();
  expect(new URLSearchParams(body).get('topic')).toBe('Ongoing Support');
});

test('/work/ omits the paused archive and a duplicate AIRE tile', async ({ page }) => {
  await page.goto('/work/');
  await expect(page.getByText('Project archive')).toHaveCount(0);
  await expect(page.getByText('Three Squares Grill')).toHaveCount(0);
  await expect(page.locator('main').getByRole('link', { name: /^AIRE Services/ })).toHaveCount(1);
  await expect(page.locator('main').getByRole('link', { name: /^TraceBuddy/ })).toBeVisible();
});

test('mobile header call link, brand touch target, and zero overflow on phone', async ({ page }) => {
  for (const width of [320, 390, 440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');

    const header = page.locator('header');
    const brand = header.getByRole('link', { name: 'Shimizu Technology home' });
    await expect(brand).toBeVisible();
    expect((await brand.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    // Where there's room, the phone number is in the header. The menu has it at every width.
    const call = header.getByRole('link', { name: /\(671\) 483-0219/ });
    if (width === 440) {
      await expect(call.first()).toBeVisible();
      expect((await call.first().boundingBox())?.height).toBeGreaterThanOrEqual(44);
    }
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Call (671) 483-0219' })).toHaveAttribute('href', 'tel:+16714830219');

    // No horizontal overflow at this width.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('homepage shows how a project goes, project links, and Guam SEO metadata', async ({ page }) => {
  await page.goto('/');

  // Homepage stories point to the relevant Work entries.
  await expect(page.locator('#projects a[href="/work/aire-services/"]')).toBeVisible();
  await expect(page.locator('#projects a[href="/work/marianas-open/"]')).toBeVisible();
  await expect(page.locator('#try a[href="/work/hafaloha-orders/"]')).toBeAttached();

  await expect(page.locator('#process ol > li')).toHaveCount(4);
  await expect(page.locator('#process')).toContainText('test each phase');
  await expect(page.locator('#process')).toContainText('fix bugs for 30 days');
  await expect(page.locator('#process')).not.toContainText(/\$\d/);

  // Code School of Guam linked in #about and footer.
  await expect(page.locator('#about a[href="https://codeschoolofguam.com"]')).toBeVisible();
  await expect(page.locator('footer a[href="https://codeschoolofguam.com"]')).toBeVisible();

  // Local business JSON-LD uses the public phone and email.
  const ldJson = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
  expect(ldJson['@type']).toEqual(['ProfessionalService', 'LocalBusiness']);
  expect(ldJson.telephone).toBe('+1-671-483-0219');
  expect(ldJson.email).toBe('hello@shimizu-technology.com');
  expect(ldJson.areaServed?.name).toBe('Guam');

  // Security headers and refreshed sitemap include the project URLs.
  if (!isDeploymentTest) {
    const headers = readFileSync('dist/_headers', 'utf8');
    expect(headers).toContain('X-Content-Type-Options: nosniff');
    expect(headers).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(headers).toContain('Permissions-Policy:');

    const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
    expect(sitemap).toContain('https://shimizu-technology.com/work/cornerstone-payroll/');
    expect(sitemap).toContain('https://shimizu-technology.com/work/hafaloha-orders/');
    expect(sitemap).toContain('https://shimizu-technology.com/work/marianas-open/');
    expect(sitemap).toContain('https://shimizu-technology.com/work/aire-services/');
  }
});
