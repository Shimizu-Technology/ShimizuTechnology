import type { ContactTopic } from './contactTopic';
import { buildPostHogInitOptions, createAnalyticsQueue, INQUIRY_SENT_EVENT } from './analyticsQueue';

const queue = createAnalyticsQueue();
let started = false;

export function trackInquirySent(topic: ContactTopic | '') {
  queue.track(INQUIRY_SENT_EVENT, { topic: topic || 'unspecified' });

  if (started) return;
  started = true;
  const apiKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY;
  if (!apiKey) {
    queue.disable();
    return;
  }

  import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(apiKey, buildPostHogInitOptions(import.meta.env.VITE_PUBLIC_POSTHOG_HOST));
      queue.ready(posthog);
    })
    .catch(() => queue.disable());
}
