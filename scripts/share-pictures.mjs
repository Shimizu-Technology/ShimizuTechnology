// Draws the picture that shows when a page is shared: one for each company page and project. Run it after changing a name, a line or a screen.
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const vite = await createServer({ configFile: false, appType: 'custom', server: { middlewareMode: true, watch: null, ws: false } });
const { projects } = await vite.ssrLoadModule('/src/site/shared/projects.ts');
const { DEMO } = await vite.ssrLoadModule('/src/site/shared/facts.ts');
const { colors } = await vite.ssrLoadModule('/src/site/colors.ts');
await vite.close();

const data = async (path, type) => `data:${type};base64,${(await readFile(path)).toString('base64')}`;
const font = await data('src/site/fonts/instrument-sans-latin.woff2', 'font/woff2');
const logo = await data('public/images/shimizu-logo.png', 'image/png');
const dark = { top: '#0c131b', topInk: '#fff' };
const own = { 'hafaloha-orders': 'p/hafaloha-tile', 'giaa-golf-tournament': 'p/giaa-tile', 'marianas-open': 'tile/marianas-open' };
const wall = (slug) => own[slug] ?? `tile/${slug}-wall`;

const cards = [
  { file: 'share/home', ...dark, title: 'Websites and software, built on Guam.', line: 'Try five of our projects, right on the page.', screens: [wall('aire-services'), wall('hafapass')] },
  { file: 'share/work', ...dark, title: 'Twelve projects, built on Guam.', line: 'Websites, software, event tools and our own apps.', screens: [wall('marianas-open'), wall('tracebuddy')] },
  { file: 'share/services', ...dark, title: 'What do you need built?', line: 'Websites from $5,000. Software is quoted after planning.', screens: [wall('cornerstone-payroll'), wall('hafa-recipes')] },
  { file: 'share/care', top: '#17717f', topInk: '#fff', title: 'Someone to call after launch.', line: 'Monthly care from $250.', screens: [wall('code-school-of-guam')] },
  { file: 'share/payroll', ...colors['cornerstone-payroll'], title: 'Guam payroll with Cornerstone Accounting', line: 'Run on software we built.', screens: [wall('cornerstone-payroll')] },
  { file: 'share/events', ...dark, title: 'Get people registered and through the door.', line: 'Tickets, golf sign-ups and check-in.', screens: [wall('hafapass'), wall('hafagolf')] },
  { file: 'share/contact', top: '#17717f', topInk: '#fff', title: 'Tell us what slows you down.', line: 'The first 20-minute call is free. (671) 483-0219', screens: [] },
  ...projects.map(({ slug, name, line, demo }) => ({ file: `projects/og-${slug}`, ...colors[slug], title: name, line, note: demo && DEMO, screens: [wall(slug)] })),
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const { file, top, topInk, title, line, note, screens } of cards) {
  const pictures = await Promise.all(screens.map(async (name) => `<img class="s" onload="if (this.naturalHeight < 1000) this.className = 's low'" src="${await data(`src/site/img/${name}.webp`, 'image/webp')}">`));
  await page.setContent(`<style>
    @font-face { font-family: I; src: url(${font}); font-weight: 400 700; font-stretch: 75% 100%; }
    * { box-sizing: border-box; margin: 0; }
    body { position: relative; width: 1200px; height: 630px; overflow: hidden; padding: 56px 0 0 64px; background: ${top}; color: ${topInk}; font-family: I; }
    .b { display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 600; letter-spacing: -.01em; }
    .b img { width: 56px; border-radius: 12px; }
    .t { position: absolute; left: 64px; bottom: 60px; width: ${screens.length > 1 ? 500 : screens.length ? 650 : 1000}px; }
    h1 { font-size: ${title.length > 34 ? 70 : title.length > 21 ? 78 : 92}px; font-weight: 700; font-stretch: 92%; line-height: 1.02; letter-spacing: -.035em; text-wrap: balance; }
    p { margin-top: 24px; font-size: 32px; font-weight: 500; line-height: 1.3; text-wrap: balance; }
    small { display: block; margin-top: 14px; font-size: 22px; }
    .r { position: absolute; bottom: 0; right: 64px; top: ${screens.length > 1 ? 180 : 72}px; display: flex; align-items: flex-start; gap: 24px; }
    .s { width: ${screens.length > 1 ? 254 : 356}px; aspect-ratio: 780 / 1400; border-radius: 28px 28px 0 0; object-fit: cover; object-position: 50% 0; box-shadow: 0 0 0 1px rgb(255 255 255 / .18), 0 30px 60px -20px rgb(0 0 0 / .6); }
    .s + .s { margin-top: 48px; }
    /* A short screen stands on the bottom edge, whole. */
    .s.low { align-self: flex-end; aspect-ratio: auto; }
  </style><div class="b"><img src="${logo}">Shimizu Technology</div><div class="t"><h1>${title}</h1><p>${line}</p>${note ? `<small>${note}</small>` : ''}</div><div class="r">${pictures.join('')}</div>`);
  await page.evaluate(() => Promise.all([document.fonts.load('700 80px I'), ...[...document.images].map((image) => image.decode())]));
  await page.screenshot({ path: `public/images/${file}.png` });
}
await browser.close();
