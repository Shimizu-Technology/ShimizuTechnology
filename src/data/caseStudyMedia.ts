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
  hero: {
    title: 'Guam payroll product page',
    src: '/images/work/cornerstone-payroll-1120.webp',
    srcSet: '/images/work/cornerstone-payroll-560.webp 560w, /images/work/cornerstone-payroll-1120.webp 1120w',
    width: 1120, height: 700,
    alt: 'Cornerstone Payroll’s public product page introducing Guam payroll for businesses',
    caption: 'The public product page introduces payroll run by Cornerstone Accounting.',
  },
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
  gallery: [{
    title: 'Public product overview on a phone',
    src: cases + '/payroll-product-phone.webp',
    width: 390, height: 735,
    alt: 'Mobile Cornerstone Payroll product page showing Guam payroll forms and checks',
    caption: 'The payroll overview lists forms and records the platform helps prepare.',
    portrait: true,
  }],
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
