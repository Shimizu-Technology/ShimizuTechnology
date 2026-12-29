import type { ContactTopicSlug } from '../lib/contactTopic';
import { roundFourProjects } from './roundFourProjects';

export const DEMO_DATA_LABEL = 'Demo data · all names fictional';

export interface ProjectImage {
  id: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectScreen extends ProjectImage {
  title: string;
  caption: string;
  demo?: boolean;
  pairedPhone?: boolean;
  layout?: 'wide' | 'phone';
}

export function projectScreenAlt({ alt, demo }: Pick<ProjectScreen, 'alt' | 'demo'>) {
  return demo ? `${alt.replace(/\.$/, '')}. ${DEMO_DATA_LABEL}` : alt;
}

export interface ProjectPageData {
  name: string;
  category: string;
  description: string;
  topic: ContactTopicSlug;
  facts: { client: string; type: string; status: string; link?: { href: string; label: string } };
  ownProduct?: boolean;
  /** Code School of Guam: Leon founded it too, so it isn't an outside client. */
  ourSchool?: boolean;
  hero: ProjectScreen;
  outcomes: string[];
  screens: (ProjectScreen | [ProjectScreen, ProjectScreen])[];
  quote?: { words: string; attribution: string };
  contactNote?: string;
}

export const hafalohaQuote = {
  words: 'The online ordering option is a valuable perk and adds to the VIP experience.',
  attribution: 'Hafaloha · March 2025 concert',
};

export const projectPages = {
  'marianas-open': {
    name: 'Marianas Open',
    category: 'Sports & events',
    description: 'Competitors and fans across Guam and the Asia-Pacific can find tournaments, follow the registration links, and check rankings in seven languages.',
    topic: 'website',
    facts: {
      client: 'Marianas Open', type: 'Tournament website and organizer tools', status: 'Live',
      link: { href: 'https://marianasopen.com/', label: 'Visit Marianas Open' },
    },
    hero: {
      id: 'marianas-home', width: 1120, height: 700,
      alt: 'Marianas Open homepage with the Brazilian jiu-jitsu championship headline',
      title: 'Tournament homepage', caption: 'Competitors can find upcoming events and past results.',
    },
    outcomes: [
      'Put schedules, registration, rules, and streams in one place.',
      'Made it possible to browse the site in seven languages.',
      'Published official, filterable ASJJF Marianas Pro rankings.',
      'Gave staff tools to update events, results, and translations.',
    ],
    screens: [
      {
        id: 'marianas-calendar', width: 1120, height: 807,
        alt: 'Marianas Open event calendar with illustrated tournament posters for Guam and Tokyo',
        title: 'Event calendar', caption: 'The schedule brings tournaments across the region into one view.',
      },
      {
        id: 'marianas-registration', width: 1120, height: 700,
        alt: 'Guam Copa de Marianas event page with gi and no-gi registration links',
        title: 'Tournament registration', caption: 'Competitors can find the venue, date, and registration links for each division.',
      },
      {
        id: 'marianas-championship', width: 1120, height: 700,
        alt: 'Guam Marianas Open championship page with a match photograph and photo gallery link',
        title: 'Championship recap', caption: 'Fans can revisit the championship through photos and results.',
      },
    ],
  },
  'cornerstone-payroll': {
    name: 'Cornerstone Payroll',
    category: 'Business software',
    description: 'Cornerstone Accounting runs Guam payroll on the platform. Its employer portal and employee web app are rolling out.',
    topic: 'payroll',
    facts: {
      client: 'Cornerstone Accounting', type: 'Guam payroll software', status: 'Payroll live · Portal and app rolling out',
      link: { href: 'https://payroll.shimizu-technology.com/', label: 'Visit Cornerstone Payroll' },
    },
    hero: {
      id: 'cornerstone-home', width: 1120, height: 585,
      alt: 'Cornerstone Payroll’s public homepage for Guam employers',
      title: 'Payroll homepage', caption: 'Guam employers can learn what Cornerstone Accounting handles.',
    },
    outcomes: [
      'Brought hours, pay runs, and pay-period review into one platform.',
      'Prepared checks, pay stubs, and filing materials for firm review.',
      'Built an employer portal to submit hours and review payroll.',
      'Built employee access to pay stubs and published year-end documents.',
    ],
    screens: [
      {
        id: 'payroll-employer', width: 1440, height: 341, demo: true,
        alt: 'Employer payroll review with masked totals',
        title: 'Employer portal', caption: 'Client managers review pay-period totals before payday.',
      },
      {
        id: 'cornerstone-employee-sign-in', width: 1120, height: 2108, demo: true,
        alt: 'Employee app sign-in for Harbor Finch Kitchen',
        title: 'Employee sign-in', caption: 'Invited employees have their own place to sign in.',
      },
      {
        id: 'payroll-employee', width: 390, height: 827, demo: true,
        alt: 'Employee home with masked earnings',
        title: 'Employee home', caption: 'Employees can find pay stubs and posted year-end forms as access rolls out.',
      },
    ],
    contactNote: 'A live payroll demo is available on request.',
  },
  'hafaloha-orders': {
    name: 'Hafaloha Orders',
    category: 'Event ordering',
    description: 'Guam brand Hafaloha used its legacy ordering app for VIP orders and pickup at two 2025 concerts at Ypao Beach Park.',
    topic: 'events',
    facts: {
      client: 'Hafaloha', type: 'VIP event ordering and pickup', status: 'Past events · Online ordering paused',
    },
    hero: {
      id: 'hafaloha-home', width: 1120, height: 700,
      alt: 'Hafaloha’s legacy storefront with photographs of its menu and an Order Now button',
      title: 'Legacy storefront', caption: 'The public ordering home from April 2025.',
    },
    outcomes: [
      'Let guests order on their phones and receive pickup updates.',
      'Gave staff one queue to track orders and mark them ready.',
      'Supported VIP ordering for Part 3 with Common Kings on March 29 and Part 4 with Maoli on July 5, 2025.',
      'Handled 850+ VIP orders with 100% fulfillment and zero downtime on March 29, 2025.',
    ],
    screens: [
      {
        id: 'hafaloha-menu', width: 1120, height: 1000,
        alt: 'Popular Items section with a Musubi Spam item on the legacy storefront',
        title: 'Menu details', caption: 'The storefront showed item photos, descriptions, and prices.',
      },
      {
        id: 'hafaloha-phone', width: 1120, height: 2075,
        alt: 'The legacy Hafaloha storefront on a phone with an Order Now button',
        title: 'Mobile storefront', caption: 'Guests could start an order from their phones.',
      },
    ],
    quote: hafalohaQuote,
  },
  'aire-services': {
    name: 'AIRE Services',
    category: 'Aviation & staff operations',
    description: 'AIRE’s public site brings flight training and tours together. Its staff tools handle clock-ins and review before payroll.',
    topic: 'software',
    facts: {
      client: 'AIRE Services', type: 'Aviation website and staff timekeeping', status: 'Public site live · Staff tools in use',
      link: { href: 'https://aire-services-guam.netlify.app/', label: 'Visit AIRE’s aviation website' },
    },
    hero: {
      id: 'aire-home', width: 1120, height: 700,
      alt: 'Fly Guam with AIRE homepage showing flight training, scenic tours, and media services',
      title: 'Aviation homepage', caption: 'Visitors can find training, tours, and ways to get in touch.',
    },
    outcomes: [
      'Put flight training, tours, and aviation media services on one website.',
      'Let staff clock in on a phone or a shared kiosk.',
      'Gave managers one place to check hours and settle the shifts that look wrong.',
      'Made approved time available for payroll export.',
    ],
    screens: [
      {
        id: 'aire-kiosk', width: 1120, height: 700, demo: true,
        alt: 'AIRE kiosk with a numeric keypad and a waiting-for-PIN message',
        title: 'Shared kiosk', caption: 'Staff use a shared PIN keypad to clock in or out.',
      },
      {
        id: 'aire-manager-review', width: 1120, height: 793, demo: true,
        alt: 'AIRE timecards showing a manager’s week of staff hours and flagged shifts',
        title: 'Manager time review', caption: 'Managers review a week of staff hours and spot shifts that still need attention before payroll.',
      },
      {
        id: 'aire-phone-clockin', width: 1120, height: 2872, demo: true, pairedPhone: true,
        alt: 'AIRE staff clock-in screen on a phone with a menu of job types',
        title: 'Phone clock-in', caption: 'An employee selects a work type and clocks in from their phone.',
      },
      {
        id: 'aire-phone-confirm', width: 1120, height: 2872, demo: true, pairedPhone: true,
        alt: 'AIRE staff screen on a phone showing an active shift, timer, and break controls',
        title: 'Phone confirmation', caption: 'After clock-in, the phone shows elapsed time and controls for breaks or switching work.',
      },
      {
        id: 'aire-manager-approvals', width: 1120, height: 700, demo: true,
        alt: 'AIRE approvals inbox with missing clock-out and manual time entries',
        title: 'Manager approvals', caption: 'The approvals inbox flags a missing clock-out and a manually entered shift for review.',
      },
      {
        id: 'aire-admin', width: 1120, height: 700, demo: true,
        alt: 'AIRE admin team roster with roles, permissions, and attendance',
        title: 'Admin roster', caption: 'Admins see staff roles, departments, attendance, and access settings in one roster.',
      },
    ],
  },
  ...roundFourProjects,
} satisfies Record<string, ProjectPageData>;

export type ProjectSlug = keyof typeof projectPages;
export const projectSlugs = Object.keys(projectPages) as ProjectSlug[];

export function getProjectPage(slug: ProjectSlug): ProjectPageData {
  return projectPages[slug];
}
