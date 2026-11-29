import { projects, type Project, type WorkCategory } from '.';

export type WorkFilter = 'all' | WorkCategory;

export const workFilters: ReadonlyArray<{ id: WorkFilter; label: string }> = [
  { id: 'all', label: 'All work' },
  { id: 'websites', label: 'Websites' },
  { id: 'business-software', label: 'Business software' },
  { id: 'events-commerce', label: 'Events & commerce' },
  { id: 'our-products', label: 'Our products' },
];

interface WorkCardDetails {
  category: string;
  outcome: string;
  image: string;
  alt: string;
  linkLabel: string;
  homeHref?: string;
  workHref?: string;
  statusLabel?: string;
  workLinkLabel?: string;
  imageLabel?: string;
}

export type WorkCardData = Project & WorkCardDetails;

const cardDetails = {
  'marianas-open': {
    category: 'Sports & events',
    outcome: 'Competitors find events, registration, and rankings in seven languages.',
    image: 'marianas-calendar',
    alt: 'Marianas Open event calendar with its seven-language menu open',
    linkLabel: 'Read the Marianas Open case study',
  },
  'cornerstone-payroll': {
    category: 'Business software',
    outcome: 'Cornerstone Accounting runs Guam payroll, with a client portal and employee app rolling out.',
    image: 'cornerstone-payroll',
    alt: 'Cornerstone Payroll’s public product page introducing its Guam payroll software',
    linkLabel: 'Read the Cornerstone Payroll case study',
  },
  'hafaloha-orders': {
    category: 'Event ordering',
    outcome: '850+ VIP orders, 100% fulfillment, and zero event-day downtime at Hafaloha’s June 2026 concert.',
    image: 'hafaloha-orders',
    alt: 'Fictional Hafaloha concert demo showing a VIP menu with items in an order bag',
    linkLabel: 'Read the Hafaloha case study',
    statusLabel: 'Seasonal',
    imageLabel: 'Fictional demo data',
  },
  'aire-services': {
    category: 'Workforce operations',
    outcome: 'Staff clock in on phones and kiosks, and managers review hours before payroll.',
    image: 'aire-workforce',
    alt: 'Fictional AIRE workforce demo with a manager’s time review and the kiosk clock-in screen',
    linkLabel: 'See AIRE Services in our work',
    homeHref: '/work/#aire-services',
    workHref: '/contact/?topic=software',
    workLinkLabel: 'Ask about workforce software',
    imageLabel: 'Fictional demo data',
    statusLabel: 'Private production',
  },
  'aire-aviation': {
    category: 'Aviation website',
    outcome: 'Visitors can explore flight training, scenic tours, and aviation media services in one place.',
    image: 'aire-aviation',
    alt: 'AIRE Services’ live aviation website showing options for pilot training, scenic tours, and media services',
    linkLabel: 'Visit the AIRE aviation website',
  },
  hafagolf: {
    category: 'Our product · Golf tournaments',
    outcome: 'Charity, memorial, and alumni golf committees run registration, sponsors, check-in, and raffles in one place.',
    image: 'hafagolf',
    alt: 'HafaGolf sample tournament page with fictional event names',
    linkLabel: 'Explore HafaGolf',
  },
  'hafa-code': {
    category: 'Our product · Education',
    outcome: 'Code School of Guam learners can write and run code directly in the browser.',
    image: 'hafa-code',
    alt: 'Hafa Code’s Ruby playground with example code and completed output',
    linkLabel: 'Try Hafa Code',
  },
  hafapass: {
    category: 'Our product · Ticketing',
    outcome: 'Organizers can sell tickets online and check guests in at the door. The public marketplace has no upcoming events listed.',
    image: 'hafapass',
    alt: 'HafaPass marketplace showing its ticket and event discovery interface',
    linkLabel: 'Visit HafaPass',
  },
} satisfies Record<string, WorkCardDetails>;

const selectedIds = ['marianas-open', 'cornerstone-payroll', 'hafaloha-orders', 'aire-services', 'hafagolf', 'hafa-code'] as const;

function workCard(id: keyof typeof cardDetails): WorkCardData {
  const project = projects.find((project) => project.id === id);
  if (!project) throw new Error(`Missing portfolio project: ${id}`);
  return { ...project, ...cardDetails[id] };
}

export const selectedWork = selectedIds.map(workCard);
// Put AIRE’s two projects side by side on the desktop gallery.
export const galleryWork = [
  ...selectedWork.slice(0, 3),
  workCard('hafagolf'),
  workCard('aire-services'),
  workCard('aire-aviation'),
  workCard('hafa-code'),
  workCard('hafapass'),
];
