import { expect, test, type Page } from '@playwright/test';

const paths = ['/', '/work/', '/services/', '/services/care/', '/payroll/', '/events/', '/contact/', '/404.html', ...[
  'marianas-open', 'aire-services', 'cornerstone-payroll', 'hafaloha-orders', 'hafagolf', 'giaa-golf-tournament',
  'hafapass', 'code-school-of-guam', 'hafagpt', 'hafa-recipes', 'tracebuddy', 'hafa-code',
].map((slug) => `/work/${slug}/`)];

test.beforeEach(async ({ context }) => {
  await context.route((url) => url.hostname.endsWith('posthog.com'), (route) => route.abort());
});

/** Every line of text on the page that's under 4.5:1 against the ground it's drawn on. Large text needs 3:1. */
const faint = (page: Page) => page.evaluate(() => {
  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
  const rgba = (color: string) => {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = color;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = (top: number[], under: number[]) => [0, 1, 2].map((at) => top[at] * top[3] + under[at] * (1 - top[3])).concat(1);
  const light = (color: number[]) => {
    const [r, g, b] = color.map((value) => value / 255).map((value) => (value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4));
    return .2126 * r + .7152 * g + .0722 * b;
  };
  const found: string[] = [];
  const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (words.nextNode()) {
    const text = words.currentNode.textContent!.trim();
    const element = words.currentNode.parentElement!;
    if (!text || element.closest('script, style, option, .sr, .hd-skip, svg') || !element.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    // Text drawn by a page of a demo that's faded or covered for now is checked once it's shown.
    let shown = true;
    const grounds: number[][] = [];
    for (let at: HTMLElement | null = element; at; at = at.parentElement) {
      const style = getComputedStyle(at);
      if (Number(style.opacity) < 1 && !at.matches('[disabled], [aria-disabled]')) shown = false;
      const ground = rgba(style.backgroundColor);
      if (ground[3]) grounds.push(ground);
      if (ground[3] === 1) break;
    }
    if (!shown) continue;
    const ground = grounds.reverse().reduce((under, top) => over(top, under), [255, 255, 255, 1]);
    const style = getComputedStyle(element);
    const [a, b] = [light(over(rgba(style.color), ground)), light(ground)].sort((x, y) => y - x);
    const ratio = (a + .05) / (b + .05);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) found.push(`${ratio.toFixed(2)} ${text.slice(0, 50)}`);
  }
  return found;
});

for (const width of [390, 1280]) {
  test(`all text has AA contrast on its own ground at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      await page.goto(path);
      expect(await faint(page), path).toEqual([]);
    }
  });
}

test('text keeps its contrast in every state of the interactive parts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/services/');
  for (const button of await page.locator('.jobs-names button').all()) {
    await button.click();
    expect(await faint(page), await button.innerText()).toEqual([]);
  }
  await page.goto('/services/care/');
  for (const button of await page.locator('.keep-asks button').all()) await button.click();
  expect(await faint(page)).toEqual([]);
  // The form's warnings.
  await page.getByRole('button', { name: 'Send your note' }).click();
  await expect(page.getByText('Please add your name.')).toBeVisible();
  expect(await faint(page)).toEqual([]);
  // The menu, on a phone.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible();
  expect(await faint(page)).toEqual([]);
});
