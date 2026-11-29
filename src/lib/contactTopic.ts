export const CONTACT_TOPICS = [
  'Websites & Online Presence',
  'Business Software',
  'Integrations & Automation',
  'Mobile Applications',
  'Practical AI',
  'Ongoing Support',
  'Payroll',
  'Events',
  'Not sure yet',
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

const topicBySlug = {
  website: 'Websites & Online Presence',
  software: 'Business Software',
  automation: 'Integrations & Automation',
  app: 'Mobile Applications',
  ai: 'Practical AI',
  care: 'Ongoing Support',
  payroll: 'Payroll',
  events: 'Events',
  general: 'Not sure yet',
} as const satisfies Record<string, ContactTopic>;

export type ContactTopicSlug = keyof typeof topicBySlug;

export function contactLink(topic: ContactTopicSlug = 'general') {
  return `/contact/?topic=${topic}`;
}

export function resolveContactTopic(raw: string | null | undefined): ContactTopic | '' {
  const normalized = raw?.trim().toLowerCase();
  if (!normalized) return '';
  const exact = CONTACT_TOPICS.find((topic) => topic.toLowerCase() === normalized);
  if (exact) return exact;
  if (Object.prototype.hasOwnProperty.call(topicBySlug, normalized)) return topicBySlug[normalized as ContactTopicSlug];
  if (normalized.includes('payroll')) return 'Payroll';
  if (normalized.includes('event') || normalized.includes('ticket') || normalized.includes('golf')) return 'Events';
  if (normalized.includes('web')) return 'Websites & Online Presence';
  if (normalized.includes('software')) return 'Business Software';
  if (normalized.includes('integrat') || normalized.includes('auto')) return 'Integrations & Automation';
  if (normalized.includes('mobile') || normalized.includes('app')) return 'Mobile Applications';
  if (normalized.includes('support') || normalized.includes('retainer') || normalized.includes('ongoing')) return 'Ongoing Support';
  return '';
}
