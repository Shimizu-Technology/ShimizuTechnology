import { projects, type Project } from '.';
import { getProjectPage, projectSlugs, type ProjectSlug } from './projectPages';

interface WorkCardDetails {
  outcome?: string;
  statusLabel?: string;
  anchorAlias?: string;
}

export type WorkCardData = Project & WorkCardDetails & { slug: ProjectSlug };

const cardDetails: Partial<Record<ProjectSlug, WorkCardDetails>> = {
  'marianas-open': {
    outcome: 'Competitors find events, registration, and rankings in seven languages.',
  },
  'cornerstone-payroll': {
    outcome: 'Cornerstone Accounting runs Guam payroll, with a client portal and employee app rolling out.',
  },
  'hafaloha-orders': {
    outcome: 'Hafaloha handled 850+ VIP orders with 100% fulfillment and zero downtime at its March 29, 2025 concert.',
    statusLabel: 'Past event',
  },
  'aire-services': {
    outcome: 'Visitors can find flight training and tours. Staff clock in and managers review hours before payroll.',
  },
  'giaa-golf-tournament': {
    statusLabel: 'Past event',
  },
  hafagolf: {
    anchorAlias: 'golf-for-wishes',
  },
  'code-school-of-guam': {
    anchorAlias: 'csg-learn',
  },
} satisfies Partial<Record<ProjectSlug, WorkCardDetails>>;

const selectedSlugs = ['marianas-open', 'cornerstone-payroll', 'hafaloha-orders', 'aire-services', 'hafagolf', 'hafa-code'] as const;

function workCard(slug: ProjectSlug): WorkCardData {
  const project = projects.find(({ projectPath }) => projectPath === `/work/${slug}/`);
  if (!project) throw new Error(`Missing portfolio project: ${slug}`);
  return {
    ...project,
    slug,
    outcome: getProjectPage(slug).description,
    ...cardDetails[slug],
  };
}

export const selectedWork = selectedSlugs.map(workCard);
export const galleryWork = [
  ...selectedWork,
  ...projectSlugs.filter((slug) => !selectedWork.some((project) => project.slug === slug)).map(workCard),
];
