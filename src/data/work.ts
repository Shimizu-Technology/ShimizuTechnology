import { projects, type Project } from '.';
import { projectPages, type ProjectImage } from './projectPages';

interface WorkCardDetails {
  category: string;
  outcome: string;
  cardImage: string | ProjectImage | { src: string; width: number; height: number };
  alt?: string;
  linkLabel: string;
  statusLabel?: string;
}

export type WorkCardData = Project & WorkCardDetails;

const cardDetails = {
  'marianas-open': {
    category: projectPages['marianas-open'].category,
    outcome: 'Competitors find events, registration, and rankings in seven languages.',
    cardImage: projectPages['marianas-open'].hero,
    linkLabel: 'See the project',
  },
  'cornerstone-payroll': {
    category: projectPages['cornerstone-payroll'].category,
    outcome: 'Cornerstone Accounting runs Guam payroll, with a client portal and employee app rolling out.',
    cardImage: projectPages['cornerstone-payroll'].hero,
    linkLabel: 'See the project',
  },
  'hafaloha-orders': {
    category: projectPages['hafaloha-orders'].category,
    outcome: 'Hafaloha handled 850+ VIP orders with 100% fulfillment and zero downtime at its March 29, 2025 concert.',
    cardImage: projectPages['hafaloha-orders'].hero,
    linkLabel: 'See the project',
    statusLabel: 'Past event',
  },
  'aire-services': {
    category: projectPages['aire-services'].category,
    outcome: 'Visitors can find flight training and tours. Staff clock in and managers review hours before payroll.',
    cardImage: projectPages['aire-services'].hero,
    linkLabel: 'See the project',
  },
  hafagolf: {
    category: 'Our product · Golf tournaments',
    outcome: 'Charity, memorial, and alumni golf committees run registration, sponsors, check-in, and raffles in one place.',
    cardImage: 'hafagolf',
    alt: 'HafaGolf sample tournament page with fictional event names',
    linkLabel: 'Explore HafaGolf',
  },
  'hafa-code': {
    category: 'Our product · Education',
    outcome: 'Code School of Guam learners can write and run code directly in the browser.',
    cardImage: 'hafa-code',
    alt: 'Hafa Code’s Ruby playground with example code and completed output',
    linkLabel: 'Try Hafa Code',
  },
  hafapass: {
    category: 'Our product · Ticketing',
    outcome: 'Organizers can sell tickets online and check guests in at the door.',
    cardImage: 'hafapass',
    alt: 'HafaPass marketplace showing its ticket and event discovery interface',
    linkLabel: 'Visit HafaPass',
  },
  tracebuddy: {
    category: 'Our product · Creative',
    outcome: 'People trace reference pictures onto paper with a phone or tablet camera, then practice with step-by-step drawing lessons.',
    cardImage: { src: '/images/tracebuddy-icon.webp', width: 512, height: 512 },
    alt: 'TraceBuddy app icon: a smiling crayon drawing a star',
    linkLabel: 'Try TraceBuddy',
  },
} satisfies Record<string, WorkCardDetails>;

const selectedIds = ['marianas-open', 'cornerstone-payroll', 'hafaloha-orders', 'aire-services', 'hafagolf', 'hafa-code'] as const;

function workCard(id: keyof typeof cardDetails): WorkCardData {
  const project = projects.find((project) => project.id === id);
  if (!project) throw new Error(`Missing portfolio project: ${id}`);
  return { ...project, ...cardDetails[id] };
}

export const selectedWork = selectedIds.map(workCard);
export const galleryWork = [...selectedWork, workCard('hafapass'), workCard('tracebuddy')];
