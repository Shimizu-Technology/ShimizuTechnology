export type CaseStudySlug =
  | 'cornerstone-payroll'
  | 'hafaloha-orders'
  | 'marianas-open';

export interface CaseStudyCapability {
  title: string;
  detail: string;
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
  liveUrl: string;
  liveUrlLabel: string;
  tags: string[];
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

export interface WorkflowStepItem {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  stageLabel: string;
  summary: string;
  actor: string;
  systemRole: string;
  handoff: string;
  diagramNote: string;
}

export const payrollWorkflowSteps: readonly WorkflowStepItem[] = [
  {
    id: 'submit',
    number: '01',
    shortTitle: 'Send hours',
    title: 'Clients submit hours and files',
    stageLabel: 'Intake and imports',
    summary:
      'An owner or manager sends hours and files for the pay period. Inputs can include a Revel POS report, a business’s own workbook, Cornerstone’s Excel or CSV template, or clock-in data from AIRE Services.',
    actor: 'Business owner or manager',
    systemRole: 'Client portal and imports',
    handoff: 'Hours and files for the pay period',
    diagramNote: 'Hours received',
  },
  {
    id: 'calculate',
    number: '02',
    shortTitle: 'Calculate payroll',
    title: 'Cornerstone reviews hours and calculates payroll',
    stageLabel: 'Staff review',
    summary:
      'Cornerstone Accounting reviews hours and adjustments, calculates pay with Guam and federal taxes, and checks the totals before sending the run for approval.',
    actor: 'Cornerstone Accounting staff',
    systemRole: 'Payroll workspace',
    handoff: 'Calculated pay run for client review',
    diagramNote: 'Totals reviewed',
  },
  {
    id: 'approve',
    number: '03',
    shortTitle: 'Approve the run',
    title: 'Clients review and approve the run',
    stageLabel: 'Client approval',
    summary:
      'An owner or manager reviews the calculated run in the client portal and approves it for Cornerstone to finalize.',
    actor: 'Business owner or manager',
    systemRole: 'Client portal',
    handoff: 'Approved pay run',
    diagramNote: 'Run approved',
  },
  {
    id: 'commit',
    number: '04',
    shortTitle: 'Finalize payroll',
    title: 'Cornerstone commits payroll and prepares checks and stubs',
    stageLabel: 'Checks and stubs',
    summary:
      'Cornerstone Accounting finalizes the approved run, prepares checks and pay stubs, and retains the audit history.',
    actor: 'Cornerstone Accounting staff',
    systemRole: 'Payroll workspace',
    handoff: 'Checks, pay stubs, and payroll records',
    diagramNote: 'Run committed',
  },
  {
    id: 'view-stubs',
    number: '05',
    shortTitle: 'View pay stubs',
    title: 'Employees view pay stubs in the app',
    stageLabel: 'Employee access',
    summary:
      'Invited employees can sign in at their employer’s web address to view pay stubs. The app also provides access to W-2s and offers a paperless option.',
    actor: 'Employee',
    systemRole: 'Employer-branded employee app',
    handoff: 'Pay stubs available to employees',
    diagramNote: 'Stubs available',
  },
] as const;

export const caseStudies: Record<CaseStudySlug, CaseStudyData> = {
  'cornerstone-payroll': {
    slug: 'cornerstone-payroll',
    path: '/work/cornerstone-payroll/',
    title: 'Cornerstone Payroll',
    subtitle: 'Guam Payroll, Client Portal & Employee App',
    category: 'Business software',
    status: 'Live',
    headline: 'Guam payroll, from submitted hours to employee pay stubs.',
    summary:
      'Cornerstone Accounting runs Guam payroll in production. We built a client portal for submitting hours and approving payroll, and an employee app for pay stubs and W-2s. Both are in rollout.',
    liveUrl: 'https://payroll.shimizu-technology.com',
    liveUrlLabel: 'Visit Cornerstone Payroll',
    tags: ['Guam Payroll', 'React', 'Ruby on Rails'],
    proofItems: [
      { value: 'In production', label: 'Payroll at Cornerstone Accounting' },
      { value: 'Client portal', label: 'Hours, files, and approvals' },
      { value: 'Employee app', label: 'Pay stubs and W-2s' },
    ],
    challenge: {
      heading: 'Hours arrive in different formats. Payroll still has to add up.',
      lead: 'Cornerstone Accounting runs payroll for multiple Guam employers. Each pay period, the firm needs to collect hours, calculate Guam and federal taxes, confirm who approved the run, and get pay documents to the right people.',
      points: [
        'Employers track hours in POS reports, spreadsheets, and time clocks.',
        'Staff need to review calculations and track approvals before preparing checks and pay stubs.',
        'Managers need a way to update employee records, and employees need access to their pay documents.',
      ],
    },
    whatWeBuilt: {
      heading: 'A payroll workspace, a client portal, and an employee app.',
      lead: 'Cornerstone Accounting runs payroll and prepares tax documents. The portal gives businesses a way to send hours and approve runs, and the app gives employees access to their own pay documents.',
      capabilities: [
        {
          title: 'Payroll and filing preparation',
          detail:
            'Calculate Guam and federal taxes, review and commit pay runs, and prepare checks and pay stubs. Prepare W-2GU, Form 941, Form 500, and 1099s for quarterly and year-end filings.',
        },
        {
          title: 'Hours and file imports',
          detail:
            'Send a Revel POS report or your own workbook each pay period. Businesses without a POS can use Cornerstone’s ready-made Excel or CSV template. Managers can enter extra hours and split regular time from overtime.',
        },
        {
          title: 'Client portal',
          detail:
            'Business owners and managers can review and approve payroll, find reports, pay stubs, and documents, and manage roles and departments.',
        },
        {
          title: 'Employee management',
          detail:
            'Businesses can give managers permission to add, edit, terminate, and rehire employees. Cornerstone verifies changes. The Pay setup checklist blocks pay until setup is complete.',
        },
        {
          title: 'Employer-branded employee app',
          detail:
            'Employees sign up by invitation at their employer’s own web address, with its logo. They can view pay stubs and W-2s, choose paperless delivery, find job details in My job, reach employer-set help contacts, and add the app to their Home Screen.',
        },
        {
          title: 'Access and audit history',
          detail:
            'Role-based access includes view-only client logins. Audit history records changes and approvals. The system supports two-step sign-in for staff and managers.',
        },
      ],
    },
    result: {
      heading: 'Cornerstone Accounting runs payroll in production.',
      lead: 'The firm uses the payroll workspace for pay runs, check printing, pay stubs, tax summaries, and filing preparation.',
      outcomes: [
        'The client portal and employee app are in rollout.',
      ],
      boundaryNote:
        'Scope covers payroll and payroll filing preparation for Guam employers.',
    },
    whoThisIsFor: {
      heading: 'Who handles each part of payroll?',
      lead: 'Cornerstone staff manage the pay run, business owners and managers approve it, and employees can access their own pay documents.',
      audiences: [
        {
          title: 'Cornerstone Accounting staff',
          detail:
            'Review submissions, verify employee changes, calculate and commit payroll, and prepare checks and filing documents.',
        },
        {
          title: 'Business owners and managers',
          detail:
            'Send hours and files, review and approve payroll, and update employee records when permitted.',
        },
        {
          title: 'Employees',
          detail:
            'Accept an invitation to view pay stubs and W-2s, choose paperless delivery, or find the right person to contact for help.',
        },
      ],
    },
    cta: {
      kicker: 'Talk about operations & payroll',
      heading: 'Want to connect your workflow or simplify payroll?',
      body: 'Start with a 20–30-minute conversation about how your team tracks time, approves work, or runs payroll today. If there is a useful next step, you receive a clear proposal before any work begins.',
      primaryLabel: 'Start a conversation',
    },
  },

  'hafaloha-orders': {
    slug: 'hafaloha-orders',
    path: '/work/hafaloha-orders/',
    title: 'Hafaloha Orders',
    subtitle: 'Online Ordering & Event Fulfillment',
    category: 'Commerce & fulfillment',
    status: 'Seasonal',
    headline: '850+ concert VIP orders fulfilled with zero event-day downtime.',
    summary:
      'A custom online ordering, retail, and event fulfillment platform built for Guam brand Hafaloha—connecting customer purchases directly to inventory, payments, shipping labels, and staff administration.',
    liveUrl: 'https://hafaloha-orders.com',
    liveUrlLabel: 'Visit Hafaloha Orders',
    tags: ['E-commerce', 'Event Fulfillment', 'EasyPost', 'React', 'Ruby on Rails'],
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
          detail:
            'Operational views for tracking incoming orders, managing fulfillment, reviewing reports, and keeping event-day handoffs organized.',
        },
      ],
    },
    result: {
      heading: 'Proven under real event-day volume.',
      lead: 'Hafaloha ran its June 2026 concert VIP ordering and fulfillment on the platform without downtime or fulfillment gaps.',
      outcomes: [
        '850+ VIP orders processed cleanly through the custom ordering experience.',
        '100% fulfillment completed using the connected admin and tracking workflows.',
        'Zero event-day downtime during live concert operations.',
      ],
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
            'Event teams offering VIP packages, merchandise pre-sales, or timed fulfillment where downtime hurts the guest experience.',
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
    liveUrl: 'https://marianasopen.com',
    liveUrlLabel: 'Visit Marianas Open',
    tags: ['Multilingual', 'Events & Sports', 'Admin Tooling', 'React', 'Ruby on Rails'],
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
          detail:
            'Upcoming Pro Series calendar with venue details and Gi/No-Gi registration links, alongside structured past-event pages spanning multiple seasons.',
        },
        {
          title: 'Filterable ASJJF Marianas Pro rankings',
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
] as const;

export function resolveCaseStudySlug(pathname: string, datasetSlug?: string): CaseStudySlug {
  if (
    datasetSlug === 'cornerstone-payroll' ||
    datasetSlug === 'hafaloha-orders' ||
    datasetSlug === 'marianas-open'
  ) {
    return datasetSlug;
  }
  const normalized = pathname.replace(/\/+$/, '');
  if (normalized.endsWith('/hafaloha-orders')) return 'hafaloha-orders';
  if (normalized.endsWith('/marianas-open')) return 'marianas-open';
  return 'cornerstone-payroll';
}
