import { expect, test, type Page } from '@playwright/test';

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

const key = (page: Page, name: string | RegExp) => page.getByRole('main').getByRole('button', { name, exact: typeof name === 'string' });

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`the ticket gets in once and starts over, by keyboard (motion: ${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    for (const path of ['/', '/work/hafapass/', '/events/']) {
      await page.goto(path);
      const verdict = page.locator('.verdict');
      const position = () => page.locator('.scan-act').evaluate((element) => element.getBoundingClientRect().top + scrollY);
      const before = await position();
      await key(page, 'Scan the ticket').press('Enter');
      await expect(verdict).toContainText('Admitted');
      await expect(verdict).toHaveAttribute('role', 'status');
      await expect(key(page, 'Scan it again')).toBeFocused();
      await page.keyboard.press('Space');
      await expect(verdict).toContainText('Already admitted');
      expect(await position()).toBe(before);
      await page.keyboard.press('Enter');
      await expect(verdict).toBeEmpty();
      await expect(key(page, 'Scan the ticket')).toBeFocused();
    }
  });
}

test('the clock runs, tells the manager, and starts over', async ({ page }) => {
  await page.goto('/');
  const status = page.locator('.boss-sees');
  await expect(status).toContainText('Maria is off the clock');
  await key(page, 'Aircraft Maintenance').press('Enter');
  await key(page, 'Clock in').press('Enter');
  await expect(status).toContainText('Maria is on the clock, Aircraft Maintenance');
  await expect(page.getByRole('timer')).toHaveAccessibleName(/Worked 0:00:0[1-3]/);
  await key(page, 'Clock out').press('Enter');
  await expect(status).toContainText(/worked 0:00:0\d, Aircraft Maintenance\. Ready to approve\./);
  await key(page, 'Start over').press('Enter');
  await expect(page.getByRole('timer')).toHaveAccessibleName('Not clocked in');
});

test('Marianas Open changes language and says which one it is', async ({ page }) => {
  for (const path of ['/', '/work/marianas-open/']) {
    await page.goto(path);
    await key(page, '한국어').press('Enter');
    await expect(key(page, '한국어')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.tongues [lang="ko"]').first()).toContainText('괌을 대표하는 주짓수 대회');
    await expect(page.getByRole('group', { name: 'Language' }).getByRole('button')).toHaveCount(7);
  }
});

test('AIRE’s kiosk takes six numbers and its manager settles the week', async ({ page }) => {
  await page.goto('/work/aire-services/');
  const pin = page.locator('.pin');
  for (const digit of '12345') await key(page, digit).press('Enter');
  await expect(pin).toContainText('5 of 6 numbers entered');
  await key(page, 'Clear').press('Enter');
  await expect(pin).toContainText('0 of 6 numbers entered');
  for (const digit of '123450') await key(page, digit).press('Enter');
  await expect(pin).toContainText(/You’re on the clock\. \d{1,2}:\d{2}\s[AP]M, Guam time/);
  await expect(key(page, '0')).toBeFocused();
  await key(page, 'Again').press('Enter');
  await expect(pin).toContainText('0 of 6 numbers entered');

  await key(page, 'Set 3:45 PM, Juno').press('Enter');
  await expect(key(page, 'Fixed, Juno')).toBeFocused();
  await key(page, 'Approve, Orrin').press('Enter');
  await expect(page.locator('.left-count')).toHaveText('0 left. The week is ready to export for payroll.');
  await key(page, 'Start over').press('Enter');
  await expect(page.locator('.left-count')).toContainText('2 shifts need a look');
});

test('golf check-in asks for a waiver first, then counts everyone in', async ({ page }) => {
  for (const path of ['/events/', '/work/hafagolf/']) {
    await page.goto(path);
    await expect(page.locator('.left-count')).toHaveText('1 of 4 golfers checked in');
    for (const name of ['Avery Lindqvist', 'Milo Tarrant']) {
      await key(page, `Sign waiver, ${name}`).press('Enter');
      await key(page, `Check in, ${name}`).press('Enter');
    }
    await key(page, 'Check in, Greer Halvorsen').press('Enter');
    await expect(page.locator('.left-count')).toHaveText('4 of 4 in. Carts can roll.');
    await key(page, 'Start over').press('Enter');
    await expect(page.locator('.left-count')).toHaveText('1 of 4 golfers checked in');
  }
});

test('foursomes, recipes, phrases, store hours and care plans respond to the keyboard', async ({ page }) => {
  await page.goto('/work/giaa-golf-tournament/');
  for (const name of ['Sable Birchcombe', 'Hollis Alder', 'Ione Stonecrop', 'Beck Silverby']) await key(page, `Place ${name}`).press('Enter');
  await expect(page.locator('.hole')).toContainText('Complete');
  await key(page, 'Start over').press('Enter');
  await expect(page.locator('.hole')).toContainText('0 of 4 players');

  await page.goto('/work/hafa-recipes/');
  await key(page, 'More servings').press('Enter');
  await expect(page.locator('.recipe')).toContainText('6 servings');
  await expect(page.locator('.recipe li').first()).toHaveText('2¼ lb boneless chicken thighs');
  await key(page, 'Back to four').press('Enter');
  await expect(page.locator('.recipe li').first()).toHaveText('1½ lb boneless chicken thighs');

  await page.goto('/work/hafagpt/');
  await key(page, 'bien binidu').press('Enter');
  await expect(page.locator('.phrase')).toContainText('welcome, greetings, hearty reception');

  await page.goto('/services/');
  await key(page, 'Close an hour later').press('Enter');
  await expect(page.locator('.hours-sign')).toHaveText('Open today until 7:00 PM');
  await key(page, 'Closed for the holiday').press('Enter');
  await expect(page.locator('.hours-sign')).toHaveText('Closed today for the holiday');
  await key(page, 'Start over').press('Enter');
  await expect(page.locator('.hours-sign')).toHaveText('Open today until 6:00 PM');

  await page.goto('/services/care/');
  await key(page, 'Most weeks').press('Enter');
  await expect(page.locator('.care-says')).toHaveText('Care+ fits. $450 a month covers 3 hours of changes.');
  await key(page, 'Most weeks').press('Enter');
  await expect(page.locator('.care-says')).toContainText('Pick one');
});

test('the seven client marks load near the top of the homepage', async ({ page }) => {
  await page.goto('/');
  const marks = page.getByRole('region', { name: 'Built with Guam teams' }).getByRole('img');
  await expect(marks).toHaveCount(7);
  for (const mark of await marks.all()) await expect.poll(() => mark.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
});

test('nothing but transform and opacity animates, and reduced motion stops all of it', async ({ page }) => {
  const moving = () => page.evaluate(() => [...document.querySelectorAll('*')].flatMap((element) => [null, '::before', '::after'].map((part) => {
    const style = getComputedStyle(element, part);
    const durations = style.transitionDuration.split(', ').map(parseFloat);
    return style.transitionProperty.split(', ').filter((_, index) => durations[index % durations.length] > 0);
  })).flat());
  for (const path of ['/', '/work/aire-services/', '/events/', '/services/']) {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(path);
    expect((await moving()).filter((property) => !['transform', 'opacity'].includes(property)), path).toEqual([]);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await moving(), path).toEqual([]);
  }
});
