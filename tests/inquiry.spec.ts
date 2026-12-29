import { expect, test, type Page } from '@playwright/test';

const formOn = (page: Page) => page.getByRole('form', { name: 'Send a project note' });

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
  // Contact brings them back to the note on its way.
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }).click();
  await expect(note).toBeInViewport();
  await expect(page).toHaveURL(/\/(#contact)?$/);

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

test.describe('anything but a confirmed send gets one message, and the note stays', () => {
  async function start(page: Page) {
    await page.clock.install();
    const sends = await holdSends(page);
    await page.goto('/contact/?topic=payroll');
    const form = formOn(page);
    await expect(form).toHaveAttribute('novalidate', '');
    await form.getByLabel('What do you need?').fill('We track shifts on paper.');
    await form.getByLabel('Your name').fill('Sample Person');
    await form.getByLabel('Email or phone').fill('483-0219');
    const button = form.getByRole('button');
    const expectUnconfirmed = async () => {
      const says = form.getByRole('status');
      await expect(says).toHaveText('We couldn’t confirm that went through, and your note is still here. Try again, or email us.');
      await expect(says.getByRole('link', { name: 'email us' })).toHaveAttribute('href', 'mailto:hello@shimizu-technology.com');
      await expect(form.getByLabel('What do you need?')).toHaveValue('We track shifts on paper.');
      await expect(form.getByLabel('What do you need?')).toBeEditable();
      await expect(form.getByLabel('Your name')).toHaveValue('Sample Person');
      await expect(form.getByLabel('Email or phone')).toHaveValue('483-0219');
      await expect(form.getByLabel('Topic (optional)')).toHaveValue('Payroll');
      await expect(button).toHaveText('Send your note');
    };
    return { form, sends, button, expectUnconfirmed };
  }

  for (const status of [500, 504]) {
    test(`a ${status}, then a send that works`, async ({ page }) => {
      const { sends, button, expectUnconfirmed } = await start(page);
      await button.click();
      await expect.poll(() => sends.length).toBe(1);
      await sends[0].answer(status);
      await expectUnconfirmed();
      await button.click();
      await expect.poll(() => sends.length).toBe(2);
      await sends[1].answer(200);
      await expect(page.getByRole('heading', { name: 'Note received.' })).toBeVisible();
    });
  }

  test('offline', async ({ page, context }) => {
    const { button, expectUnconfirmed } = await start(page);
    await page.route('**/__forms.html', (route) => route.abort('internetdisconnected'));
    await context.setOffline(true);
    await button.click();
    await expectUnconfirmed();
  });

  for (const late of [200, 500]) {
    test(`no answer in 30 seconds. A second press sends nothing more, and a late ${late} changes nothing`, async ({ page }) => {
      const { sends, button, expectUnconfirmed } = await start(page);
      await button.dblclick();
      await expect.poll(() => sends.length).toBe(1);
      await button.click({ force: true });
      await button.press('Enter');
      await page.clock.runFor(29_000);
      await expect(button).toHaveText('Sending');
      await page.clock.runFor(1_500);
      await expectUnconfirmed();
      // The page has stopped listening, so the browser may refuse the answer outright.
      await sends[0].answer(late).catch(() => undefined);
      await page.clock.runFor(5_000);
      await expectUnconfirmed();
      await expect(page.getByRole('heading', { name: 'Note received.' })).toHaveCount(0);
      expect(sends).toHaveLength(1);
    });
  }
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

test.describe('the header, menu and footer Contact links', () => {
  const press = {
    header: { width: 1440, find: async (page: Page) => page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }) },
    menu: { width: 390, find: async (page: Page) => {
      await page.getByRole('button', { name: 'Menu' }).click();
      return page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Contact' });
    } },
    footer: { width: 390, find: async (page: Page) => page.getByRole('contentinfo').getByRole('link', { name: 'Contact' }) },
  };
  const pages = [['/services/', 'Events'], ['/services/care/', 'Ongoing Support'], ['/contact/?topic=payroll', 'Payroll']];

  for (const [where, { width, find }] of Object.entries(press)) {
    for (const blocked of [false, true]) {
      test(`${where}: a note someone has begun stays, and so do they${blocked ? ', with storage blocked' : ''}`, async ({ page }) => {
        if (blocked) await page.addInitScript(() => {
          for (const name of ['sessionStorage', 'localStorage']) Object.defineProperty(window, name, { get() { throw new DOMException('Blocked', 'SecurityError'); } });
        });
        await page.setViewportSize({ width, height: 844 });
        const form = formOn(page);
        const topic = form.locator('[name="topic"]');
        for (const [path, about] of pages) {
          await page.goto(path);
          await expect(form).toHaveAttribute('novalidate', '');
          if (path === '/services/') await topic.selectOption(about);
          await expect(topic).toHaveValue(about);
          await form.getByLabel('What do you need?').fill('We track shifts on paper.');
          await form.getByLabel('Your name').fill('Sample Person');
          await page.evaluate(() => window.scrollTo(0, 0));
          const address = page.url();
          await (await find(page)).click();
          await expect(page.locator('#ct-title')).toBeInViewport();
          await expect(page.locator('#ct-title')).toBeFocused();
          expect(page.url()).toBe(address);
          await expect(form.getByLabel('What do you need?')).toHaveValue('We track shifts on paper.');
          await expect(form.getByLabel('Your name')).toHaveValue('Sample Person');
          await expect(topic).toHaveValue(about);
          await expect(page.locator('#hd-panel')).toBeHidden();
          // The page can be used again, and nothing of the note is kept anywhere else.
          await form.getByLabel('Email or phone').click();
          await expect(form.getByLabel('Email or phone')).toBeFocused();
          if (!blocked) expect(await page.evaluate(() => sessionStorage.length + localStorage.length)).toBe(0);
        }
      });
    }

    test(`${where}: a new tab is still a new tab`, async ({ page, context, browserName }) => {
      test.skip(browserName === 'webkit', 'Playwright’s WebKit opens no tab for these clicks.');
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/services/');
      const form = formOn(page);
      await expect(form).toHaveAttribute('novalidate', '');
      await form.getByLabel('Your name').fill('Sample Person');
      for (const how of [{ modifiers: ['ControlOrMeta' as const] }, { modifiers: ['Shift' as const] }, { button: 'middle' as const }]) {
        const link = await find(page);
        const opened = context.waitForEvent('page');
        await link.click(how);
        const tab = await opened;
        await expect(tab).toHaveURL(/\/contact\/$/);
        await tab.close();
        await expect(page).toHaveURL(/\/services\/$/);
        await expect(form.getByLabel('Your name')).toHaveValue('Sample Person');
        if (where === 'menu' && await page.locator('#hd-panel').isVisible()) await page.keyboard.press('Escape');
      }
    });

    for (const size of where === 'footer' ? [390, 1440] : [width]) {
      test(`${where}: our first line with their own words after it is a note, at ${size}`, async ({ page }) => {
        await page.setViewportSize({ width: size, height: 844 });
        await page.goto('/work/hafagolf/');
        const form = formOn(page);
        const note = form.getByLabel('What do you need?');
        await expect(note).not.toHaveValue('');
        const words = `${await note.inputValue()} For 72 golfers in May.`;
        await note.fill(words);
        await page.evaluate(() => window.scrollTo(0, 0));
        const address = page.url();
        await (await find(page)).click();
        await expect(note).toBeInViewport();
        expect(page.url()).toBe(address);
        await expect(note).toHaveValue(words);
        await expect(form.locator('[name="topic"]')).toHaveValue('Events');
      });
    }

    test(`${where}: a first line of ours isn’t a note`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/work/hafagolf/');
      await expect(formOn(page).getByLabel('What do you need?')).not.toHaveValue('');
      await (await find(page)).click();
      await expect(page).toHaveURL(/\/contact\/$/);
      await expect(formOn(page).getByLabel('What do you need?')).toHaveValue('');
    });
  }
});
