import { expect, test, type Page } from '@playwright/test';

const formOn = (page: Page) => page.getByRole('form', { name: 'Send a project note' });
const kept = (page: Page) => page.evaluate(() => sessionStorage.length);

/** No note here ever reaches the real form. Each send waits until it's answered. */
async function holdSends(page: Page) {
  const sends: { body: URLSearchParams; answer: (status: number) => Promise<void> }[] = [];
  await page.route('**/__forms.html', (route) => {
    sends.push({ body: new URLSearchParams(route.request().postData() ?? ''), answer: (status) => route.fulfill({ status, contentType: 'text/html', body: '' }) });
  });
  return sends;
}

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

test('a note can’t change while it’s being sent, and all of it is back when that fails', async ({ page }) => {
  const sends = await holdSends(page);
  await page.goto('/');
  const form = formOn(page);
  const [note, name, contact] = [form.getByLabel('What do you need?'), form.getByLabel('Your name'), form.getByLabel('Email or phone')];
  await page.getByRole('link', { name: 'Ask our team for a demo' }).click();
  const words = await note.inputValue();
  expect(words).toContain('a demo of a website');
  await name.fill('Sample Person');
  await contact.fill('sample@example.com');
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect.poll(() => sends.length).toBe(1);

  for (const field of [note, name, contact]) await expect(field).not.toBeEditable();

  // The demo's own button writes the first line of the note, and leaves this one alone.
  await page.getByRole('group', { name: 'What to show' }).getByRole('button', { name: 'Staff hours' }).click();
  await page.getByRole('link', { name: 'Ask our team for a demo' }).click();
  await expect(note).toHaveValue(words);
  // Contact brings them back to the note on its way, and copies nothing.
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }).click();
  await expect(note).toBeInViewport();
  await expect(page).toHaveURL(/\/(#contact)?$/);
  expect(await kept(page)).toBe(0);

  await sends[0].answer(500);
  await expect(form.getByRole('status')).toContainText('your note is still here');
  await expect(note).toHaveValue(words);
  await expect(name).toHaveValue('Sample Person');
  for (const field of [note, name, contact]) await expect(field).toBeEditable();

  await contact.fill('483-0219');
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect.poll(() => sends.length).toBe(2);
  expect(Object.fromEntries(sends[1].body)).toEqual({ 'form-name': 'business-inquiry', 'bot-field': '', message: words, name: 'Sample Person', contact: '483-0219', topic: 'Not sure yet' });
  await sends[1].answer(200);
  await expect(page.getByRole('heading', { name: 'Note received.' })).toBeVisible();
});

test('with no answer in 30 seconds, it says so without calling the note unsent', async ({ page }) => {
  await page.clock.install();
  const sends = await holdSends(page);
  await page.goto('/contact/');
  const form = formOn(page);
  await expect(form).toHaveAttribute('novalidate', '');
  await form.getByLabel('What do you need?').fill('We track shifts on paper.');
  await form.getByLabel('Your name').fill('Sample Person');
  await form.getByLabel('Email or phone').fill('483-0219');
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect.poll(() => sends.length).toBe(1);
  await page.clock.runFor(29_000);
  await expect(form.getByRole('button')).toHaveText('Sending');
  await page.clock.runFor(1_500);

  const says = form.getByRole('status');
  await expect(says).toHaveText('We couldn’t confirm that went through, and your note is still here. Call or text us at (671) 483-0219 to check, or send it again.');
  await expect(says.getByRole('link', { name: '(671) 483-0219' })).toHaveAttribute('href', 'tel:+16714830219');
  await expect(form.getByLabel('What do you need?')).toHaveValue('We track shifts on paper.');
  await expect(form.getByLabel('What do you need?')).toBeEditable();

  // An answer that says no keeps the plain words.
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect.poll(() => sends.length).toBe(2);
  await sends[1].answer(500);
  await expect(says).toContainText('That didn’t send, and your note is still here.');
  await expect(says).not.toContainText('couldn’t confirm');
});

test('the topic waits while its note is being sent', async ({ page }) => {
  const sends = await holdSends(page);
  await page.goto('/services/');
  const form = formOn(page);
  const topic = form.getByLabel('Topic (optional)');
  await form.getByLabel('What do you need?').fill('We track shifts on paper.');
  await form.getByLabel('Your name').fill('Sample Person');
  await form.getByLabel('Email or phone').fill('483-0219');
  await topic.selectOption('Events');
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect.poll(() => sends.length).toBe(1);
  expect(sends[0].body.get('topic')).toBe('Events');
  await expect(topic).toBeDisabled();
  await page.getByRole('link', { name: 'Talk about a website' }).click();
  await expect(topic).toHaveValue('Events');
  await sends[0].answer(500);
  await expect(topic).toBeEnabled();
  await expect(topic).toHaveValue('Events');
});

test('a link to the form leaves the hidden topic of a note being sent alone', async ({ page }) => {
  const sends = await holdSends(page);
  await page.goto('/services/care/');
  const form = formOn(page);
  const topic = form.locator('[name="topic"]');
  await form.getByLabel('What do you need?').fill('Our site needs looking after.');
  await form.getByLabel('Your name').fill('Sample Person');
  await form.getByLabel('Email or phone').fill('483-0219');
  await topic.evaluate((field: HTMLInputElement) => { field.value = 'Not sure yet'; });
  await form.getByRole('button', { name: 'Send your note' }).click();
  await expect.poll(() => sends.length).toBe(1);
  await page.getByRole('main').getByRole('link', { name: 'Ask about monthly care' }).first().click();
  await expect(topic).toHaveValue('Not sure yet');
  await sends[0].answer(500);
  await expect(form.getByRole('status')).toContainText('your note is still here');
  await expect(topic).toHaveValue('Not sure yet');
});

test.describe('a note on its way to the contact page', () => {
  /** Starts a note, presses Contact, and loses the connection before the page arrives. Says which address it was going to. */
  async function strand(page: Page) {
    await page.goto('/work/cornerstone-payroll/');
    const form = formOn(page);
    await form.getByLabel('What do you need?').fill('Payroll for nine people.');
    await form.getByLabel('Your name').fill('Sample Person');
    await form.getByLabel('Email or phone').fill('sample@example.com');
    const arriving = (url: URL) => url.pathname === '/contact/';
    await page.route(arriving, (route) => route.abort());
    const stopped = page.waitForEvent('requestfailed', (request) => new URL(request.url()).pathname === '/contact/');
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }).click();
    const going = (await stopped).url();
    await page.unroute(arriving);
    return going;
  }
  async function expectEmpty(page: Page) {
    await expect(formOn(page)).toHaveAttribute('novalidate', '');
    await expect(formOn(page).getByLabel('Your name')).toHaveValue('');
    await expect(formOn(page).getByLabel('Email or phone')).toHaveValue('');
    await expect(formOn(page).getByLabel('What do you need?')).not.toHaveValue(/nine people/);
    expect(await kept(page)).toBe(0);
  }

  for (const path of ['/services/', '/work/hafagolf/']) {
    test(`never shows up in the form on ${path}`, async ({ page }) => {
      await strand(page);
      await page.goto(path);
      await expectEmpty(page);
      await page.goto('/contact/');
      await expectEmpty(page);
    });
  }

  test('is dropped on a page with no form', async ({ page }) => {
    await strand(page);
    await page.goto('/payroll/');
    await expect.poll(() => kept(page)).toBe(0);
  });

  test('comes back once at the address it was sent to, under its own topic', async ({ page }) => {
    const going = await strand(page);
    await page.goto(going);
    await expect(formOn(page).getByLabel('What do you need?')).toHaveValue('Payroll for nine people.');
    await expect(formOn(page).getByLabel('Your name')).toHaveValue('Sample Person');
    await expect(formOn(page).getByLabel('Topic (optional)')).toHaveValue('Payroll');
    expect(new URL(page.url()).search).toBe('');
    expect(await kept(page)).toBe(0);
    // A second visit to that address, in a new page, has nothing to bring back.
    await page.goto('/');
    await page.goto(going);
    await expectEmpty(page);
  });

  // Typed, saved or from another page of ours: none of them is the note's own visit.
  for (const referer of ['', '/work/cornerstone-payroll/', '/hafa-remote']) {
    test(`is dropped when the contact page is opened ${referer ? `from ${referer}` : 'directly'}`, async ({ page }) => {
      const going = await strand(page);
      await page.goto('/contact/?topic=software#contact', referer ? { referer: new URL(referer, going).href } : {});
      await expectEmpty(page);
      await expect(formOn(page).getByLabel('Topic (optional)')).toHaveValue('Business Software');
    });
  }

  test('never comes back under another topic, or with another note’s number', async ({ page }) => {
    const going = await strand(page);
    await page.goto(`${going}&topic=software`);
    await expectEmpty(page);
    await strand(page);
    await page.goto('/contact/?note=something-else');
    await expectEmpty(page);
  });

  test('is dropped after a few minutes', async ({ page }) => {
    const going = await strand(page);
    await page.clock.setSystemTime(Date.now() + 6 * 60_000);
    await page.goto(going);
    await expectEmpty(page);
  });

  test('is dropped once a note is sent', async ({ page }) => {
    await page.route('**/__forms.html', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '' }));
    await strand(page);
    // Back on the page it was written on, with the note still there.
    if (!page.url().includes('/work/cornerstone-payroll/')) await page.goBack();
    const form = formOn(page);
    await page.evaluate(() => sessionStorage.setItem('half-written-note', sessionStorage.getItem('half-written-note') ?? 'an older note'));
    await form.getByLabel('What do you need?').fill('Payroll for nine people.');
    await form.getByLabel('Your name').fill('Sample Person');
    await form.getByLabel('Email or phone').fill('sample@example.com');
    await form.getByRole('button', { name: 'Send your note' }).click();
    await expect(page.getByRole('heading', { name: 'Note received.' })).toBeVisible();
    expect(await kept(page)).toBe(0);
  });
});
