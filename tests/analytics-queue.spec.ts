import { gunzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';
import { build, type Rollup } from 'vite';
import { buildPostHogInitOptions, cleanEvent, createAnalyticsQueue, DEFAULT_POSTHOG_HOST, type AnalyticsProperties } from '../src/lib/analyticsQueue';

function fakeClient() {
  const sent: Array<[string, AnalyticsProperties | undefined]> = [];
  return { sent, client: { capture: (event: string, properties?: AnalyticsProperties) => { sent.push([event, properties]); } } };
}

test('queues events until the client is ready, then flushes them in order', () => {
  const queue = createAnalyticsQueue();
  const { sent, client } = fakeClient();
  queue.track('page_viewed', { page: 'homepage' });
  queue.track('contact_email_clicked');
  expect(queue.pending()).toBe(2);
  expect(sent).toEqual([]);

  queue.ready(client);
  expect(sent).toEqual([['page_viewed', { page: 'homepage' }], ['contact_email_clicked', undefined]]);
  expect(queue.pending()).toBe(0);

  queue.track('project_link_clicked', { project_title: 'Marianas Open', url: 'https://marianasopen.com' });
  expect(sent.at(-1)).toEqual(['project_link_clicked', { project_title: 'Marianas Open', url: 'https://marianasopen.com' }]);
});

test('caps the queue and drops events when analytics is unavailable', () => {
  const queue = createAnalyticsQueue(3);
  for (let index = 0; index < 5; index += 1) queue.track('page_viewed', { index });
  expect(queue.pending()).toBe(3);

  queue.disable();
  expect(queue.pending()).toBe(0);
  const { sent, client } = fakeClient();
  queue.ready(client);
  queue.track('contact_phone_clicked');
  expect(sent).toEqual([]);
});

test('configures PostHog for manual inquiry events and default/custom host', () => {
  expect(buildPostHogInitOptions()).toEqual({
    api_host: DEFAULT_POSTHOG_HOST,
    disable_session_recording: true,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_performance: false,
    person_profiles: 'never',
    save_campaign_params: false,
    before_send: cleanEvent,
  });
  expect(buildPostHogInitOptions('  https://eu.i.posthog.com  ').api_host).toBe('https://eu.i.posthog.com');
});

test('the event that leaves the browser carries nothing from the address or the page before it', async ({ browser, baseURL, browserName }) => {
  // The SDK sends nothing from a browser that says it's automated, so this one doesn't.
  const context = await browser.newContext({ baseURL, userAgent: `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${browserName === 'webkit' ? 'AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15' : 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36'}` });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
    Object.defineProperty(navigator, 'userAgentData', { get: () => undefined });
  });
  const page = await context.newPage();
  // The site's own analytics code and the real SDK, built with a made-up key.
  const built = await build({
    configFile: false, publicDir: false, logLevel: 'error',
    define: { 'import.meta.env.VITE_PUBLIC_POSTHOG_KEY': '"phc_made_up_key_for_this_test"', 'import.meta.env.VITE_PUBLIC_POSTHOG_HOST': 'undefined' },
    build: { write: false, minify: false, lib: { entry: 'src/lib/analytics.ts', name: 'siteAnalytics', formats: ['iife'] }, rollupOptions: { output: { inlineDynamicImports: true } } },
  });
  const script = (built as Rollup.RollupOutput[])[0].output[0].code;

  // Every request to PostHog stops here.
  const sent: string[] = [];
  await context.route((url) => url.hostname.endsWith('posthog.com'), async (route) => {
    const raw = route.request().postDataBuffer();
    if (raw) sent.push((raw[0] === 0x1f && raw[1] === 0x8b ? gunzipSync(raw) : raw).toString('utf8'));
    await route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"status":1}' });
  });

  await page.goto('/contact/?topic=payroll&email=avery%40example.com&utm_source=avery-list&utm_term=lindqvist&gclid=click-1234#avery-fragment', { referer: 'https://mail.example.org/for/Avery-Lindqvist?name=Avery+Lindqvist#inbox-avery' });
  await page.addScriptTag({ content: script });
  // Twice, because the SDK keeps some of the first visit and adds it to later events.
  for (const count of [1, 2]) {
    await page.evaluate(() => (window as unknown as { siteAnalytics: { trackInquirySent: (topic: string) => void } }).siteAnalytics.trackInquirySent('Payroll'));
    await expect.poll(() => sent.join('').split('contact_form_submitted').length - 1, { timeout: 15_000 }).toBe(count);
  }

  const everything = sent.join('\n');
  expect(everything).toContain('phc_made_up_key_for_this_test');
  expect(decodeURIComponent(everything.replace(/%(?![0-9a-f]{2})/gi, '%25'))).not.toMatch(/avery|lindqvist|example\.com|click-1234|utm_|gclid/i);
  const events = sent.flatMap((body) => { const data = JSON.parse(body); return Array.isArray(data) ? data : data.batch ?? [data]; });
  expect(events).toHaveLength(2);
  for (const { event, properties } of events) {
    expect(event).toBe('contact_form_submitted');
    expect(properties.topic).toBe('Payroll');
    expect(properties.$current_url).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/contact\/$/);
    expect(properties.$referrer).toBe('https://mail.example.org');
  }
  await context.close();
});
