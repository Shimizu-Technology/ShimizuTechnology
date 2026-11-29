export interface CaseStudyScreen {
  src: string;
  width: number;
  height: number;
  srcSet?: string;
  alt: string;
  mobile?: Pick<CaseStudyScreen, 'src' | 'width' | 'height' | 'srcSet'>;
}

export interface CaseStudyMedia extends CaseStudyScreen {
  title: string;
  caption: string;
  label?: string;
  portrait?: boolean;
  dark?: boolean;
  zoom?: boolean;
}

const cases = '/images/case-studies';
const payroll = '/images/payroll';
const demo = 'Fictional demo data · illustrative recreation';

export const payrollMedia = {
  review: {
    title: 'Client portal',
    src: payroll + '/employer-review.webp',
    width: 1440, height: 341,
    mobile: { src: payroll + '/employer-review-phone.webp', width: 390, height: 402 },
    alt: 'Client portal pay-period summary with masked gross and net pay, ready for owner review',
    caption: 'Owners see each pay period’s totals before Cornerstone finalizes payroll.',
    label: 'Demo data · all names fictional',
  },
  employee: {
    title: 'Employee app',
    src: payroll + '/employee-home.webp',
    width: 390, height: 827,
    alt: 'Employee app home screen showing pay amounts masked for a fictional employer',
    caption: 'Employees can check their pay on their phone. Amounts stay hidden until tapped.',
    label: 'Demo data · all names fictional',
    portrait: true,
  },
} satisfies Record<string, CaseStudyMedia | CaseStudyMedia[]>;

export const hafalohaMedia = {
  hero: {
    title: 'VIP concert ordering',
    src: cases + '/hafaloha-vip-1440.webp',
    srcSet: cases + '/hafaloha-vip-800.webp 800w, ' + cases + '/hafaloha-vip-1440.webp 1440w',
    width: 1440, height: 660,
    alt: 'Recreated Hafaloha VIP menu and pickup order with fictional demo items',
    caption: 'Guests could choose menu items and review their pickup order from a phone.',
    label: demo,
  },
  ordering: {
    title: 'Mobile order review',
    src: cases + '/hafaloha-vip-phone.webp',
    width: 390, height: 760,
    alt: 'Phone-sized fictional concert menu and bag with items queued for VIP pickup',
    caption: 'The mobile layout keeps the menu, order summary, and pickup step in one flow.',
    label: demo,
    portrait: true,
  },
  fulfillment: {
    title: 'Concert staff dashboard',
    src: cases + '/hafaloha-fulfillment-1440.webp',
    srcSet: cases + '/hafaloha-fulfillment-800.webp 800w, ' + cases + '/hafaloha-fulfillment-1440.webp 1440w',
    width: 1440, height: 510,
    alt: 'Fictional fulfillment dashboard grouping VIP orders by new, preparing, and ready for pickup',
    caption: 'Staff could see which orders were new, in preparation, or ready for pickup.',
    label: demo,
  },
  gallery: [{
    title: 'Guest pickup status',
    src: cases + '/hafaloha-pickup-phone.webp',
    width: 390, height: 500,
    alt: 'Fictional guest order status showing two items ready for VIP pickup',
    caption: 'Guests can check when their order is ready for pickup.',
    label: demo,
    portrait: true,
  }, {
    title: 'Pickup queue on a phone',
    src: cases + '/hafaloha-fulfillment-phone.webp',
    width: 390, height: 720,
    alt: 'Phone view stacking fictional concert orders by preparation and pickup status',
    caption: 'The demo shows how order status can be read on a smaller screen.',
    label: demo,
    portrait: true,
  }],
} satisfies Record<string, CaseStudyMedia | CaseStudyMedia[]>;

export const marianasMedia = {
  hero: {
    title: 'Marianas Open tournament website',
    src: cases + '/marianas-home-1440.webp',
    srcSet: cases + '/marianas-home-800.webp 800w, ' + cases + '/marianas-home-1440.webp 1440w',
    width: 1440, height: 615,
    alt: 'Marianas Open championship homepage with buttons to explore events and past tournaments',
    caption: 'The public homepage takes competitors from the championship to the tournament calendar.',
    dark: true,
  },
  calendar: {
    title: 'Multilingual event calendar',
    src: cases + '/marianas-open-calendar.webp',
    srcSet: cases + '/marianas-open-calendar-900.webp 900w, ' + cases + '/marianas-open-calendar.webp 1600w',
    width: 1600, height: 1000,
    alt: 'Marianas Open calendar with a seven-language selector open above Asia-Pacific Pro Series events',
    caption: 'Competitors can switch languages and find the Gi and No-Gi registration links.',
    dark: true,
    zoom: true,
  },
  rankings: {
    title: 'Official ASJJF team rankings',
    src: cases + '/marianas-open-rankings.webp',
    srcSet: cases + '/marianas-open-rankings-900.webp 900w, ' + cases + '/marianas-open-rankings.webp 1600w',
    width: 1600, height: 1000,
    alt: 'Public team rankings filtered to 2026 Gi Team Adults with academy standings and points',
    caption: 'Fans and teams can filter by season, discipline, division, and team or individual standings.',
    dark: true,
    zoom: true,
  },
  gallery: [{
    title: 'Championship homepage on a phone',
    src: cases + '/marianas-home-phone.webp',
    width: 390, height: 480,
    alt: 'Mobile Marianas Open championship homepage with a link to explore events',
    caption: 'The championship homepage puts the tournament schedule within reach on a phone.',
    portrait: true,
    dark: true,
  }, {
    title: 'Upcoming tournaments on a phone',
    src: cases + '/marianas-calendar-phone.webp',
    width: 390, height: 838,
    alt: 'Marianas Open mobile event calendar showing Guam Copa de Marianas 2027',
    caption: 'Competitors can see the date, venue, and next step from a phone.',
    portrait: true,
    dark: true,
  }],
} satisfies Record<string, CaseStudyMedia | CaseStudyMedia[]>;

export const aireMedia = {
  hero: {
    title: 'AIRE Services’ live aviation website',
    src: cases + '/aire-aviation-1440.webp',
    srcSet: cases + '/aire-aviation-800.webp 800w, ' + cases + '/aire-aviation-1440.webp 1440w',
    width: 1440, height: 828,
    alt: 'AIRE aviation homepage introducing pilot training, scenic aerial tours, and media packages',
    caption: 'The live aviation homepage gives visitors a starting point for exploring services or contacting AIRE.',
    dark: true,
  },
  programs: {
    title: 'Public programs and services page',
    src: cases + '/aire-aviation-programs.webp',
    width: 680, height: 658,
    alt: 'AIRE programs page with links to ask about scheduling or a discovery flight',
    caption: 'Visitors can see what AIRE offers and follow the links to ask about scheduling.',
    dark: true,
  },
  clock: {
    title: 'Staff time clock on a phone',
    src: cases + '/aire-clock-phone.webp',
    width: 390, height: 560,
    alt: 'Fictional staff time clock showing that a demo worker is ready to clock in',
    caption: 'Staff can start and end a shift from their phones or the shared kiosk.',
    label: demo,
    portrait: true,
  },
  manager: {
    title: 'Manager time review',
    src: cases + '/aire-manager-1440.webp',
    srcSet: cases + '/aire-manager-800.webp 800w, ' + cases + '/aire-manager-1440.webp 1440w',
    width: 1440, height: 720,
    alt: 'Fictional manager review showing demo hours grouped by ready, needs attention, and approved',
    caption: 'Managers can review hours and resolve exceptions before handing approved time to payroll.',
    label: demo,
  },
  gallery: [{
    title: 'Public aviation site on a phone',
    src: cases + '/aire-aviation-phone.webp',
    width: 390, height: 475,
    alt: 'AIRE aviation website on a phone with Explore services and Contact AIRE links',
    caption: 'Visitors can find aviation services and reach AIRE on a smaller screen.',
    portrait: true,
    dark: true,
  }, {
    title: 'Shared staff kiosk',
    src: cases + '/aire-kiosk.webp',
    width: 390, height: 500,
    alt: 'Fictional kiosk view showing a demo worker clocked in and ready to end a shift',
    caption: 'The shared kiosk gives staff another way to record a shift.',
    label: demo,
    portrait: true,
  }],
} satisfies Record<string, CaseStudyMedia | CaseStudyMedia[]>;
