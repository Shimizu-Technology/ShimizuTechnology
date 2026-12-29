import type { ContactTopicSlug } from '../../lib/contactTopic';
import { DEMO } from './facts';

export interface Project {
  slug: string;
  /** What a note sent from its page is about. */
  topic: ContactTopicSlug;
  name: string;
  /** Who it's for. */
  who: string;
  kind: string;
  status: string;
  /** What it does for them, in one line. */
  line: string;
  link?: { href: string; label: string };
  tileAlt: string;
  demo?: boolean;
}

/** The twelve projects with a page of their own, in the order the site shows them. */
export const projects: Project[] = [
  {
    slug: 'marianas-open', topic: 'website', name: 'Marianas Open', who: 'Marianas Open', kind: 'Tournament website and organizer tools', status: 'Live',
    line: 'A jiu-jitsu tournament people can follow in seven languages.',
    link: { href: 'https://marianasopen.com/', label: 'Visit Marianas Open' },
    tileAlt: 'Marianas Open’s events on a phone',
  },
  {
    slug: 'aire-services', topic: 'software', name: 'AIRE Services', who: 'AIRE Services', kind: 'Aviation website and staff timekeeping', status: 'Public site live. Staff tools in use',
    line: 'A flight school’s website, and the time clock its staff use.',
    link: { href: 'https://aire-services-guam.netlify.app/', label: 'Visit AIRE’s aviation website' },
    tileAlt: 'Fly Guam with AIRE, the flight school’s website on a phone',
  },
  {
    slug: 'cornerstone-payroll', topic: 'payroll', name: 'Cornerstone Payroll', who: 'Cornerstone Accounting', kind: 'Guam payroll software', status: 'Payroll live. Portal and app rolling out',
    line: 'Cornerstone Accounting runs Guam payroll on software we built.',
    link: { href: 'https://payroll.shimizu-technology.com/', label: 'Visit Cornerstone Payroll' },
    tileAlt: 'Payroll for Guam businesses, run by Cornerstone Accounting, on a phone',
  },
  {
    slug: 'hafaloha-orders', topic: 'events', name: 'Hafaloha Orders', who: 'Hafaloha', kind: 'VIP event ordering and pickup', status: 'Past events. Online ordering paused',
    line: '850+ VIP orders at one concert, every one fulfilled.',
    tileAlt: 'Hafaloha’s ordering page on a phone, from April 2025',
  },
  {
    slug: 'hafagolf', topic: 'events', name: 'HafaGolf', who: 'Our own product', kind: 'Tournament registration and operations', status: 'Live',
    line: 'Golf tournaments, from sign-up to the raffle.',
    link: { href: 'https://golf.shimizu-technology.com/', label: 'Visit HafaGolf' },
    tileAlt: 'HafaGolf on a phone: Golf tournament software built for event day',
  },
  {
    slug: 'giaa-golf-tournament', topic: 'events', name: 'GIAA Golf Tournament', who: 'Guam International Airport Authority', kind: 'Tournament registration and staff tools', status: 'Past event',
    line: 'Sign-ups and foursomes for the airport’s memorial tournament.',
    link: { href: 'https://www.guamairport.com/docs/pages/corporate/media-center/monthly-newsletter/giaa-monthly-newsletter-volume-fy26-issue-no-4-2026020907.pdf#page=12', label: 'Read the tournament recap' },
    tileAlt: 'The airport tournament’s registration dashboard on a phone', demo: true,
  },
  {
    slug: 'hafapass', topic: 'events', name: 'HåfaPass', who: 'Our own product', kind: 'Event ticketing and door check-in', status: 'Open to organizers',
    line: 'Tickets online, and a scanner at the door.',
    link: { href: 'https://hafapass.shimizu-technology.com/host', label: 'See how hosting works' },
    tileAlt: 'HåfaPass on a phone: Your night out on Guam starts here',
  },
  {
    slug: 'code-school-of-guam', topic: 'website', name: 'Code School of Guam', who: 'Also founded by Leon Shimizu', kind: 'Public website and learning platform', status: 'Live',
    line: 'A school site where visitors run real Python.',
    link: { href: 'https://codeschoolofguam.com/', label: 'Visit Code School of Guam' },
    tileAlt: 'Code School of Guam’s homepage on a phone: Where Guam learns to code, with a Python editor',
  },
  {
    slug: 'hafagpt', topic: 'ai', name: 'HåfaGPT', who: 'Our own product', kind: 'Chamorro learning web app', status: 'Live',
    line: 'A little Chamorro every day.',
    link: { href: 'https://hafagpt.com/', label: 'Visit HåfaGPT' },
    tileAlt: 'HåfaGPT on a phone, with today’s word: Ayuda',
  },
  {
    slug: 'hafa-recipes', topic: 'app', name: 'Håfa Recipes', who: 'Our own product', kind: 'Recipe organizer', status: 'iPhone app with a web preview',
    line: 'Family recipes, dinner plans and one grocery list.',
    link: { href: 'https://hafa-recipes.com/', label: 'Visit Håfa Recipes' },
    tileAlt: 'Chicken Kelaguen in the Håfa Recipes app', demo: true,
  },
  {
    slug: 'tracebuddy', topic: 'app', name: 'TraceBuddy', who: 'Our own product', kind: 'Drawing and tracing app', status: 'Live on iOS and web',
    line: 'Kids trace a picture onto real paper.',
    link: { href: 'https://tracebuddy-gu.netlify.app/', label: 'Try TraceBuddy' },
    tileAlt: 'TraceBuddy on a phone: A picture. A pencil. Your imagination.',
  },
  {
    slug: 'hafa-code', topic: 'software', name: 'Hafa Code', who: 'Our own product', kind: 'Browser coding playground', status: 'Live',
    line: 'Write code and run it, right in the browser.',
    link: { href: 'https://code.shimizu-technology.com/', label: 'Try Hafa Code' },
    tileAlt: 'Hafa Code on a phone: Write code, press Run, see what happens',
  },
];

/** A project's public address. */
export const pagePath = (slug: string) => `/work/${slug}/`;

export const bySlug = (slug: string) => projects.find((project) => project.slug === slug)!;

/** The one its page leads on to. */
export const after = (project: Project) => projects[(projects.indexOf(project) + 1) % projects.length];

export const altFor = ({ alt, demo }: { alt: string; demo?: boolean }) => (demo ? `${alt}. ${DEMO}` : alt);

/** Work and tools without a page of their own: an id older links use, a name, what it does and where it is. */
export const alsoBuilt = [
  ['cornerstone-accounting', 'Cornerstone Accounting', 'Tax clients send documents online, and each job has a checklist.', 'https://cornerstone-accounting.tax'],
  ['civic-engagement', 'Campaign field tools', 'Private outreach and field tools built for Guam campaigns.', ''],
  ['media-tools', 'Media Tools', 'Turns videos, recordings and PDFs into transcripts you can search.', 'https://media.shimizu-technology.com'],
  ['hafa-remote', 'Hafa Remote', 'A calm iPhone remote for smart TVs, now in private testing.', '/hafa-remote'],
  ['hafa-timezones', 'Hafa Timezones', 'Finds the hours a meeting can work for everyone.', 'https://hafa-timezones.com'],
] as const;
