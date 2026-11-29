import { aireMedia, hafalohaMedia, marianasMedia, payrollMedia, type CaseStudyMedia } from './caseStudyMedia';
import type { ContactTopicSlug } from '../lib/contactTopic';

export type CaseStudySlug =
  | 'aire-services'
  | 'cornerstone-payroll'
  | 'hafaloha-orders'
  | 'marianas-open';

export interface CaseStudyCapability {
  title: string;
  detail: string;
  media?: CaseStudyMedia;
}

export interface CaseStudyAudience {
  title: string;
  detail: string;
}

export interface CaseStudyData {
  slug: CaseStudySlug;
  path: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Live' | 'Seasonal';
  headline: string;
  summary: string;
  facts: {
    client: string;
    sector: string;
    delivered: string;
    status: string;
  };
  liveLink?: { url: string; label: string };
  brand?: { src: string; alt: string; width: number; height: number };
  hero?: CaseStudyMedia;
  gallery?: CaseStudyMedia[];
  builtWith: string;
  contactTopic: ContactTopicSlug;
  contactEmail?: boolean;
  proofItems: ReadonlyArray<{ value: string; label: string }>;
  challenge: {
    heading: string;
    lead: string;
    points: string[];
  };
  whatWeBuilt: {
    heading: string;
    lead: string;
    capabilities: CaseStudyCapability[];
  };
  result: {
    heading: string;
    lead: string;
    outcomes: string[];
    boundaryNote?: string;
  };
  quote?: {
    text: string;
    attribution: string;
    context: string;
  };
  whoThisIsFor: {
    heading: string;
    lead: string;
    audiences: CaseStudyAudience[];
  };
  cta: {
    kicker: string;
    heading: string;
    body: string;
    primaryLabel: string;
  };
}

export const caseStudies: Record<CaseStudySlug, CaseStudyData> = {
  'aire-services': {
    slug: 'aire-services',
    path: '/work/aire-services/',
    title: 'AIRE Services',
    subtitle: 'Aviation Website & Workforce Software',
    category: 'Aviation & workforce operations',
    status: 'Live',
    headline: 'A public aviation website and timekeeping for the AIRE team.',
    summary: 'Visitors can explore flight training, scenic tours, and aviation media services. AIRE staff clock in on phones or a kiosk, and managers review hours before payroll.',
    facts: {
      client: 'AIRE Services',
      sector: 'Aviation',
      delivered: 'Public aviation website and staff timekeeping',
      status: 'Public site live · Staff software in use',
    },
    liveLink: { url: 'https://aire-services-guam.netlify.app/', label: 'Visit AIRE’s aviation website' },
    hero: aireMedia.hero,
    gallery: aireMedia.gallery,
    builtWith: 'React, with Ruby on Rails for workforce operations.',
    contactTopic: 'software',
    proofItems: [
      { value: 'Public aviation site', label: 'Flight training, scenic tours, and media services' },
      { value: 'Phone and kiosk', label: 'Clock-in and clock-out for staff' },
      { value: 'Manager review', label: 'Hours checked before payroll' },
    ],
    challenge: {
      heading: 'Visitors and staff needed different things from AIRE’s software.',
      lead: 'People considering a flight or training program had to find the right information and know how to reach AIRE. Staff needed an everyday way to record shifts, and managers needed to check hours before payroll.',
      points: [
        'Explain flight training, scenic tours, and media options on the public site.',
        'Make shift clock-ins available on personal phones and a shared kiosk.',
        'Give managers a place to review time before payroll.',
      ],
    },
    whatWeBuilt: {
      heading: 'An aviation website and a timekeeping workflow.',
      lead: 'The website gives visitors the information they need to contact AIRE. The staff tools cover clock-ins and manager review.',
      capabilities: [
        {
          title: 'Aviation website',
          detail: 'Visitors can browse programs and tours, learn about media packages, and contact AIRE about scheduling.',
          media: aireMedia.programs,
        },
        {
          title: 'Staff clock-in on phones and kiosks',
          detail: 'Staff record the start and end of a shift from a phone or a shared kiosk.',
          media: aireMedia.clock,
        },
        {
          title: 'Manager review before payroll',
          detail: 'Managers review staff hours and resolve time-entry issues before the approved hours go to payroll.',
          media: aireMedia.manager,
        },
      ],
    },
    result: {
      heading: 'The website is live and the team uses the timekeeping tools.',
      lead: 'Visitors can find AIRE’s aviation options and get in touch. Staff record their hours, and managers check them before payroll.',
      outcomes: [
        'A public place to learn about AIRE’s flight training, scenic tours, and aviation media.',
        'A phone or kiosk clock-in for AIRE staff.',
        'A manager review step before payroll.',
      ],
    },
    whoThisIsFor: {
      heading: 'For teams serving customers and running daily operations.',
      lead: 'AIRE’s project covers both the information visitors need and the tools staff use every day.',
      audiences: [
        { title: 'Aviation and tour operators', detail: 'Present programs and services clearly and give visitors a way to inquire.' },
        { title: 'Teams that work shifts', detail: 'Give staff a practical way to clock in from their phone or a shared device.' },
        { title: 'Managers reviewing time', detail: 'Review staff hours before sending them to payroll.' },
      ],
    },
    cta: {
      kicker: 'Get in touch',
      heading: 'Need staff software that fits the way your team works?',
      body: 'Tell Leon how your team records time and what managers need to review.',
      primaryLabel: 'Talk about staff software',
    },
  },

  'cornerstone-payroll': {
    slug: 'cornerstone-payroll',
    path: '/work/cornerstone-payroll/',
    title: 'Cornerstone Payroll',
    subtitle: 'Guam Payroll, Client Portal & Employee App',
    category: 'Business software',
    status: 'Live',
    headline: 'Guam payroll software for Cornerstone Accounting.',
    summary:
      'Cornerstone Accounting runs payroll for Guam employers. Its client portal for hours and approvals and its employee app for pay stubs and W-2s are rolling out.',
    facts: {
      client: 'Cornerstone Accounting',
      sector: 'Accounting & payroll',
      delivered: 'Guam payroll software, client portal, and employee app',
      status: 'Payroll in production · Portal and app rolling out',
    },
    liveLink: { url: '/payroll/', label: 'Payroll product overview' },
    brand: { src: '/images/cornerstone-payroll-cp.svg', alt: 'Cornerstone Payroll CP logo', width: 48, height: 48 },
    builtWith: 'React and Ruby on Rails.',
    contactTopic: 'payroll',
    contactEmail: true,
    proofItems: [
      { value: 'In production', label: 'Payroll at Cornerstone Accounting' },
      { value: 'Client portal', label: 'Hours, files, and approvals · Rolling out' },
      { value: 'Employee app', label: 'Pay stubs and W-2s · Rolling out' },
    ],
    challenge: {
      heading: 'One accounting team serves employers with different payroll needs.',
      lead: 'Cornerstone Accounting needed to bring time records from several sources together, apply Guam and federal tax rules, and keep a record of who approved each payroll.',
      points: [
        'Employers track hours in POS reports, spreadsheets, and time clocks.',
        'Staff need dependable tax calculations and a record of changes and approvals.',
        'Managers need access to employee records, and employees need their own pay documents.',
      ],
    },
    whatWeBuilt: {
      heading: 'Payroll tools for the firm, its clients, and their employees.',
      lead: 'The software supports Guam payroll and filing preparation, with access tailored to each role.',
      capabilities: [
        {
          title: 'Payroll and filing preparation',
          detail:
            'Guam and federal tax calculations, checks, pay stubs, and preparation for quarterly and year-end payroll filings.',
        },
        {
          title: 'Hours and file imports',
          detail:
            'Support for time records from POS reports, time clocks, and spreadsheets.',
        },
        {
          title: 'Client portal',
          media: payrollMedia.review,
          detail:
            'A place for authorized business owners and managers to submit hours, approve payroll, and access reports.',
        },
        {
          title: 'Employee management',
          detail:
            'Employers can give managers permission to maintain employee records.',
        },
        {
          title: 'Employer-branded employee app',
          media: payrollMedia.employee,
          detail:
            'Employees can access their own pay stubs and W-2s and choose paperless delivery.',
        },
        {
          title: 'Access and audit history',
          detail:
            'Role-based permissions govern access. Audit history records changes and approvals.',
        },
      ],
    },
    result: {
      heading: 'Cornerstone Accounting runs payroll in production.',
      lead: 'The firm uses the software for pay runs, checks, pay stubs, tax summaries, and filing preparation.',
      outcomes: [
        'The client portal and employee app are in rollout.',
      ],
    },
    whoThisIsFor: {
      heading: 'Built for accounting staff, employers, and employees.',
      lead: 'Each group has access to the information and tools it needs.',
      audiences: [
        {
          title: 'Cornerstone Accounting staff',
          detail:
            'Manage payroll and prepare payroll tax documents for Guam employers.',
        },
        {
          title: 'Business owners and managers',
          detail:
            'Submit hours, approve payroll, and manage employee records as permitted.',
        },
        {
          title: 'Employees',
          detail:
            'Access their own pay stubs and W-2s.',
        },
      ],
    },
    cta: {
      kicker: 'Get in touch',
      heading: 'Have a payroll project in mind?',
      body: 'Tell us about your payroll needs. A live demo is available on request.',
      primaryLabel: 'Talk about payroll',
    },
  },

  'hafaloha-orders': {
    slug: 'hafaloha-orders',
    path: '/work/hafaloha-orders/',
    title: 'Hafaloha Orders',
    subtitle: 'Online Ordering & Event Fulfillment',
    category: 'Commerce & fulfillment',
    status: 'Seasonal',
    headline: '850+ VIP orders, 100% fulfillment, and zero event-day downtime.',
    summary:
      'A custom online ordering, retail, and event fulfillment platform built for Guam brand Hafaloha—connecting customer purchases directly to inventory, payments, shipping labels, and staff administration.',
    facts: {
      client: 'Hafaloha',
      sector: 'Food, retail & live events',
      delivered: 'VIP ordering, payments, and fulfillment dashboard',
      status: 'Seasonal · June 2026 concert',
    },
    hero: hafalohaMedia.hero,
    gallery: hafalohaMedia.gallery,
    builtWith: 'React and Ruby on Rails, with EasyPost for shipping labels and customs documentation.',
    contactTopic: 'events',
    proofItems: [
      { value: '850+', label: 'VIP orders processed for the June 2026 concert' },
      { value: '100%', label: 'Fulfillment completed' },
      { value: 'Zero', label: 'Event-day downtime' },
    ],
    challenge: {
      heading: 'High-volume concert VIP drops leave no margin for lost orders or slow checkouts.',
      lead: 'When hundreds of guests order ahead for a live concert or seasonal launch, customer checkout is only half the job. Staff still have to manage inventory, VIP access, shipping, pickup queues, and order status in real time.',
      points: [
        'Handle concentrated bursts of VIP concert ordering without checkout slowdowns or missed entries.',
        'Keep menu and merchandise inventory, payments, refunds, and staff administration synchronized in one place.',
        'Give staff clear fulfillment tools on event day so every customer order is tracked through completion.',
      ],
    },
    whatWeBuilt: {
      heading: 'Customer ordering tied directly to inventory, shipping, and staff operations.',
      lead: 'We built Hafaloha Orders as a dedicated ordering and fulfillment suite designed for both mobile guests and busy back-of-house operators.',
      capabilities: [
        {
          title: 'Mobile-first storefront & VIP ordering',
          media: hafalohaMedia.ordering,
          detail:
            'Fast menu and merchandise browsing, cart and checkout, reservations, VIP access flows, and staff or house account support.',
        },
        {
          title: 'Payments, refunds & order tracking',
          detail:
            'Integrated payment handling, refund support, automated customer notifications, and real-time order status visibility.',
        },
        {
          title: 'EasyPost shipping & customs labels',
          detail:
            'Built-in EasyPost integration for shipping labels and customs documentation when orders ship beyond local pickup.',
        },
        {
          title: 'Staff admin dashboard & reporting',
          media: hafalohaMedia.fulfillment,
          detail:
            'Operational views for tracking incoming orders, managing fulfillment, reviewing reports, and keeping event-day handoffs organized.',
        },
      ],
    },
    result: {
      heading: 'Hafaloha fulfilled every VIP order.',
      lead: 'Hafaloha used the platform for VIP ordering and pickup at its June 2026 concert.',
      outcomes: [
        '850+ VIP orders processed through the custom ordering experience.',
        '100% fulfillment completed using the connected admin and tracking workflows.',
        'Zero event-day downtime during live concert operations.',
      ],
      boundaryNote: 'This case study covers the June 2026 concert. Online ordering is seasonal.',
    },
    quote: {
      text: 'It was incredible seeing what was only a discussion of an idea come to life. The online ordering option is a valuable perk and adds to the VIP experience.',
      attribution: 'Hafaloha',
      context: 'Owner feedback after the concert launch',
    },
    whoThisIsFor: {
      heading: 'Built for local brands that run drops, pre-orders, or busy event days.',
      lead: 'When generic storefront templates fight your pickup schedule, VIP perks, or back-of-house workflow, custom ordering software pays off fast.',
      audiences: [
        {
          title: 'Restaurants & food brands',
          detail:
            'Guam food and beverage operators managing pre-orders, seasonal menus, catering, or event-day pickup windows.',
        },
        {
          title: 'Concert & festival organizers',
          detail:
            'Event teams offering VIP packages, merchandise pre-sales, or timed fulfillment around a live event.',
        },
        {
          title: 'Local retail & shipping teams',
          detail:
            'Businesses that need checkout connected cleanly to inventory counts, staff queues, notifications, and shipping labels.',
        },
      ],
    },
    cta: {
      kicker: 'Plan a dependable launch',
      heading: 'Need ordering or event fulfillment that holds up under load?',
      body: 'Tell us what you are launching or where manual order tracking slows your team down. We start with a 20–30-minute call and follow up with a clear, scoped proposal.',
      primaryLabel: 'Start a conversation',
    },
  },

  'marianas-open': {
    slug: 'marianas-open',
    path: '/work/marianas-open/',
    title: 'Marianas Open',
    subtitle: 'International BJJ Tournament Platform',
    category: 'Multilingual public platform',
    status: 'Live',
    headline: 'One multilingual platform for an international tournament series.',
    summary:
      'A live 7-language web platform and administrative workflow built for Marianas Open—helping competitors, academies, and fans across Guam and the Asia-Pacific region find events, rules, streams, and official rankings.',
    facts: {
      client: 'Marianas Open',
      sector: 'Sports & events',
      delivered: 'Multilingual tournament site, rankings, and organizer dashboard',
      status: 'Live · Recurring tournament series',
    },
    liveLink: { url: 'https://marianasopen.com', label: 'Visit Marianas Open' },
    hero: marianasMedia.hero,
    gallery: marianasMedia.gallery,
    builtWith: 'React and Ruby on Rails, with organizer tools for refreshing translations and importing results.',
    contactTopic: 'website',
    proofItems: [
      { value: '7 languages', label: 'EN, JA, KO, FIL, ZH-CN, ZH-TW & PT live' },
      { value: 'Asia-Pacific', label: 'Guam, Japan, Korea, Philippines, Taiwan & Hong Kong' },
      { value: 'Live rankings', label: 'Filterable official ASJJF Marianas Pro standings' },
    ],
    challenge: {
      heading: 'Serving international competitors across seven languages and multiple countries.',
      lead: 'Marianas Open hosts championship and Pro Series events across Guam, Japan, South Korea, the Philippines, Taiwan, and Hong Kong. Competitors, coaches, and fans need accurate dates, rules, registration links, streams, and standings—without staff rebuilding pages by hand every season.',
      points: [
        'Athletes and academies travel from across the Pacific and need tournament details in their own language.',
        'Each season brings multiple venues, Gi and No-Gi registration paths, schedules, rules guides, and past-event archives.',
        'Behind the public site, organizers need repeatable admin tools for importing results, refreshing translations, managing galleries, and updating sponsors.',
      ],
    },
    whatWeBuilt: {
      heading: 'A fast public tournament experience backed by practical event operations.',
      lead: 'We paired a crisp, mobile-ready public site with administrative workflows built specifically for recurring international tournaments.',
      capabilities: [
        {
          title: '7-language public experience',
          detail:
            'Built-in language switching across English, Japanese, Korean, Filipino, Simplified Chinese, Traditional Chinese, and Portuguese, paired with admin translation refresh tools.',
        },
        {
          title: 'Multi-country event calendar & archive',
          media: marianasMedia.calendar,
          detail:
            'Upcoming Pro Series calendar with venue details and Gi/No-Gi registration links, alongside structured past-event pages spanning multiple seasons.',
        },
        {
          title: 'Filterable ASJJF Marianas Pro rankings',
          media: marianasMedia.rankings,
          detail:
            'Synced standings filterable by season, discipline (Gi and No-Gi), individual or team ranking, and division categories.',
        },
        {
          title: 'Organizer admin tooling',
          detail:
            'Reusable event setup, results preview and import, competition rules guides, live-stream watch links, gallery/media management, sponsors, and accommodation offers.',
        },
      ],
    },
    result: {
      heading: 'A live international hub built for repeat seasons.',
      lead: 'Marianas Open operates a single public platform for competitors, academies, sponsors, and fans across Guam and the wider Asia-Pacific tournament circuit.',
      outcomes: [
        'Public calendar and past-event archives cover multi-year tournament series across Guam, Japan, South Korea, the Philippines, Taiwan, and Hong Kong.',
        'Competitors and coaches can switch across 7 languages and filter official ASJJF Marianas Pro rankings from any desktop or phone.',
        'Organizers update recurring events, results, galleries, and sponsor information through dedicated admin workflows rather than static edits.',
      ],
      boundaryNote:
        'Development note: Integrated merchandise ordering and fulfillment for Marianas Open is currently in staging and preview development, separate from the live tournament site.',
    },
    whoThisIsFor: {
      heading: 'Built for organizations whose public website has to power real recurring operations.',
      lead: 'When your site needs to inform international audiences while giving your team clean tools to publish updates quickly, a custom platform beats brittle templates.',
      audiences: [
        {
          title: 'Tournament & event organizers',
          detail:
            'Sports leagues, annual conferences, and multi-stop series that publish recurring schedules, rules, sponsors, and results.',
        },
        {
          title: 'Tourism, hospitality & regional brands',
          detail:
            'Guam organizations serving visitors from Japan, Korea, Taiwan, the Philippines, and beyond that need dependable multilingual publishing.',
        },
        {
          title: 'Associations & community hubs',
          detail:
            'Teams tired of fighting static page builders whenever dates, venues, directories, or announcements change.',
        },
      ],
    },
    cta: {
      kicker: 'Talk about your platform',
      heading: 'Need a public site backed by cleaner team workflows?',
      body: 'Tell us what your audience needs to find and what your staff spends too long updating manually. We start with a short 20–30-minute conversation.',
      primaryLabel: 'Start a conversation',
    },
  },
};

export const caseStudyOrder: readonly CaseStudySlug[] = [
  'cornerstone-payroll',
  'hafaloha-orders',
  'marianas-open',
  'aire-services',
] as const;

export function resolveCaseStudySlug(pathname: string, datasetSlug?: string): CaseStudySlug {
  const normalized = pathname.replace(/(?:\/index\.html)?\/?$/, '');
  return caseStudyOrder.find((slug) => slug === datasetSlug)
    ?? caseStudyOrder.find((slug) => normalized === '/work/' + slug)
    ?? 'cornerstone-payroll';
}
