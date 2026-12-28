import type { WorkFilter } from '../lib/workFilter';
import { getProjectPage, projectSlugs, type ProjectPageData, type ProjectSlug } from './projectPages';

type WorkCategory = Exclude<WorkFilter, 'all'>;

interface WorkDetails {
  categories: readonly WorkCategory[];
  /** One line for the card, when the project page's own description is too long for it. */
  outcome?: string;
  past?: boolean;
  /** An id that older links to the Work page still use. */
  anchorAlias?: string;
}

const details: Record<ProjectSlug, WorkDetails> = {
  'marianas-open': {
    categories: ['websites', 'events-commerce'],
    outcome: 'Competitors find events, registration, and rankings in seven languages.',
  },
  'cornerstone-payroll': {
    categories: ['business-software'],
    outcome: 'Cornerstone Accounting runs Guam payroll, with a client portal and employee app rolling out.',
  },
  'hafaloha-orders': {
    categories: ['events-commerce'],
    outcome: 'Hafaloha handled 850+ VIP orders with 100% fulfillment and zero downtime at its March 29, 2025 concert.',
    past: true,
  },
  'aire-services': {
    categories: ['websites', 'business-software'],
    outcome: 'Visitors can find flight training and tours. Staff clock in and managers review hours before payroll.',
  },
  hafagolf: { categories: ['events-commerce', 'our-products'], anchorAlias: 'golf-for-wishes' },
  'giaa-golf-tournament': {
    categories: ['events-commerce'],
    outcome: 'The airport authority took sign-ups and set foursomes for nearly 140 golfers on January 9, 2026.',
    past: true,
  },
  hafapass: { categories: ['events-commerce', 'our-products'] },
  'hafa-code': { categories: ['our-products'] },
  hafagpt: { categories: ['our-products'] },
  'hafa-recipes': { categories: ['our-products'] },
  tracebuddy: { categories: ['our-products'] },
  'code-school-of-guam': {
    categories: ['websites', 'our-products', 'business-software'],
    outcome: 'Visitors run Python on the school’s website. Students and instructors work in CSG Learn.',
    anchorAlias: 'csg-learn',
  },
};

export interface WorkProject extends WorkDetails {
  id: ProjectSlug;
  title: string;
  outcome: string;
  page: ProjectPageData;
}

export const work: WorkProject[] = projectSlugs.map((id) => {
  const page = getProjectPage(id);
  return { id, title: page.name, page, ...details[id], outcome: details[id].outcome ?? page.description };
});

export interface OtherWork {
  id: string;
  title: string;
  description: string;
  categories: readonly WorkCategory[];
  link?: string;
}

/** Client work without a page of its own. */
export const otherWork: OtherWork[] = [
  {
    id: 'cornerstone-accounting',
    categories: ['websites', 'business-software'],
    title: 'Cornerstone Accounting',
    description: 'Cornerstone Accounting takes in tax clients online, keeps their documents together, and tracks each job with a checklist.',
    link: 'https://cornerstone-accounting.tax',
  },
  {
    id: 'civic-engagement',
    categories: ['business-software'],
    title: 'Campaign field tools',
    description: 'Private outreach and field tools built for Guam campaigns.',
  },
];

/** Tools built for our own use. */
export const tools = [
  {
    title: 'Media Tools',
    description: 'Turns videos, recordings, and PDFs into transcripts and summaries you can search and ask questions about.',
    link: 'https://media.shimizu-technology.com',
  },
  {
    title: 'Hafa Remote',
    description: 'A calm iPhone remote for compatible smart TVs, now in private testing.',
    link: '/hafa-remote',
  },
  {
    title: 'Hafa Timezones',
    description: 'Compares times across time zones and finds the hours a meeting can work for everyone.',
    link: 'https://hafa-timezones.com',
  },
];
