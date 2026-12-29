import { DEMO } from './facts';

export interface Shot {
  /** Under src/_directions/img. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  demo?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  /** Who it's for. */
  who: string;
  kind: string;
  status: string;
  /** What it does for them, in one line. */
  line: string;
  about: string;
  points: string[];
  link?: { href: string; label: string };
  tileAlt: string;
  demo?: boolean;
  shots: Shot[];
}

const phone = (src: string, alt: string, caption: string, demo = false): Shot => ({ src: `tile/${src}`, width: 780, height: 1520, alt, caption, demo });

/** The twelve projects with a page of their own, in the order the site shows them. */
export const projects: Project[] = [
  {
    slug: 'marianas-open', name: 'Marianas Open', who: 'Marianas Open', kind: 'Tournament website and organizer tools', status: 'Live',
    line: 'A jiu-jitsu tournament people can follow in seven languages.',
    about: 'Competitors and fans across Guam and the Asia-Pacific find tournaments, follow the registration links and check rankings, in seven languages.',
    points: [
      'Schedules, registration links, rules and streams are in one place.',
      'Visitors can read the site in seven languages.',
      'Official ASJJF Marianas Pro rankings can be filtered by age, belt and division.',
      'Staff update events, results and translations themselves.',
    ],
    link: { href: 'https://marianasopen.com/', label: 'Visit Marianas Open' },
    tileAlt: 'Marianas Open on a phone: Guam’s premier international Brazilian jiu-jitsu championship',
    shots: [
      { src: 'mo-calendar', width: 1800, height: 1139, alt: 'The 2027 calendar with tournaments in Guam, Tokyo, Manila and Taiwan', caption: 'The calendar gives each tournament its date, venue and the right registration links.' },
      { src: 'mo-rank-m', width: 780, height: 1520, alt: 'Official ASJJF Marianas Pro Ranking 2026 on a phone, with filters', caption: 'Official rankings, by season, age group and belt.' },
    ],
  },
  {
    slug: 'aire-services', name: 'AIRE Services', who: 'AIRE Services', kind: 'Aviation website and staff timekeeping', status: 'Public site live. Staff tools in use',
    line: 'A flight school’s website, and the time clock its staff use.',
    about: 'AIRE’s public site brings flight training and tours together. Its staff tools handle clock-ins and review before payroll.',
    points: [
      'Flight training, tours and aviation media services are on one website.',
      'Staff clock in on a phone or a shared kiosk.',
      'Managers check hours in one place and settle the shifts that look wrong.',
      'Approved time is ready to export for payroll.',
    ],
    link: { href: 'https://aire-services-guam.netlify.app/', label: 'Visit AIRE’s aviation website' },
    tileAlt: 'Fly Guam with AIRE, the flight school’s website on a phone',
    shots: [
      { src: 'aire-wide', width: 2000, height: 1139, alt: 'Fly Guam with AIRE, the flight school’s homepage', caption: 'The public site, with training, tours and starting prices.' },
      { src: 'aire-approvals', width: 1120, height: 700, alt: 'AIRE’s approvals screen, with two shifts that need a look', caption: 'Managers see the shifts that need a look first.', demo: true },
      { src: 'aire-kiosk', width: 1120, height: 700, alt: 'AIRE’s shared kiosk, with a number pad for staff PINs', caption: 'A shared kiosk for clocking in and out.', demo: true },
    ],
  },
  {
    slug: 'cornerstone-payroll', name: 'Cornerstone Payroll', who: 'Cornerstone Accounting', kind: 'Guam payroll software', status: 'Payroll live. Portal and app rolling out',
    line: 'Cornerstone Accounting runs Guam payroll on software we built.',
    about: 'Cornerstone Accounting runs Guam payroll on software we built. Its employer portal and employee web app are rolling out.',
    points: [
      'Hours, pay runs and pay-period review are in one platform.',
      'Checks, pay stubs and filing materials are prepared for the firm to review.',
      'Employers can send hours and review payroll in their own portal, as it rolls out.',
      'Employees can get pay stubs and published year-end documents, as access rolls out.',
    ],
    link: { href: 'https://payroll.shimizu-technology.com/', label: 'Visit Cornerstone Payroll' },
    tileAlt: 'Payroll for Guam businesses, run by Cornerstone Accounting, on a phone',
    shots: [{ src: 'pay-wide', width: 2000, height: 1007, alt: 'Cornerstone Payroll’s public homepage', caption: 'The public homepage for Guam employers.' }],
  },
  {
    slug: 'hafaloha-orders', name: 'Hafaloha Orders', who: 'Hafaloha', kind: 'VIP event ordering and pickup', status: 'Past events. Online ordering paused',
    line: '850+ VIP orders at one concert, every one fulfilled.',
    about: 'Guam brand Hafaloha used this ordering app for VIP orders and pickup at two 2025 concerts at Ypao Beach Park.',
    points: [
      'Guests ordered on their phones and got pickup updates.',
      'Staff worked from one queue and marked orders ready.',
      'It ran VIP ordering for Part 3 with Common Kings on March 29 and Part 4 with Maoli on July 5, 2025.',
      '850+ VIP orders with 100% fulfillment and zero downtime on March 29, 2025.',
    ],
    tileAlt: 'Hafaloha’s ordering page on a phone, from April 2025',
    shots: [{ src: 'musubi', width: 1180, height: 560, alt: 'Three kinds of Hafaloha musubi', caption: 'Musubi, from the ordering page.' }],
  },
  {
    slug: 'hafagolf', name: 'HafaGolf', who: 'Our own product', kind: 'Tournament registration and operations', status: 'Live',
    line: 'Golf tournaments, from sign-up to the raffle.',
    about: 'HafaGolf helps golf committees handle sign-ups, sponsors, check-in and raffles.',
    points: [
      'Each tournament gets its own page with team registration and entry limits.',
      'Sign-ups, payments and the waitlist share one roster.',
      'Volunteers confirm waivers and check teams in by phone.',
      'Raffle sales, the prize list and the draw board are built in.',
    ],
    link: { href: 'https://golf.shimizu-technology.com/', label: 'Visit HafaGolf' },
    tileAlt: 'HafaGolf on a phone: Golf tournament software built for event day',
    shots: [{ src: 'golf-wide', width: 2000, height: 1056, alt: 'HafaGolf’s homepage', caption: 'Where a committee starts.' }],
  },
  {
    slug: 'giaa-golf-tournament', name: 'GIAA Golf Tournament', who: 'Guam International Airport Authority', kind: 'Tournament registration and staff tools', status: 'Past event',
    line: 'Sign-ups and foursomes for the airport’s memorial tournament.',
    about: 'The airport authority used this registration and staff workspace for the 5th Annual Edward A.P. Muna II Memorial Golf Tournament. Nearly 140 golfers played on January 9, 2026.',
    points: [
      'Golfers sign up in four steps, with player details, waivers and payment.',
      'The system checks employee discounts and can open a waitlist when the field is full.',
      'Staff check payments, admit players and export the list from one roster.',
      'Staff arrange foursomes and starting holes by dragging players into place.',
    ],
    link: { href: 'https://www.guamairport.com/docs/pages/corporate/media-center/monthly-newsletter/giaa-monthly-newsletter-volume-fy26-issue-no-4-2026020907.pdf#page=12', label: 'Read the tournament recap' },
    tileAlt: 'A starting hole with its four golfers', demo: true,
    shots: [{ src: 'giaa-hole', width: 780, height: 916, alt: 'Hole 1A marked complete, with four golfers', caption: 'Each hole shows who’s in the group.', demo: true }],
  },
  {
    slug: 'hafapass', name: 'HåfaPass', who: 'Our own product', kind: 'Event ticketing and door check-in', status: 'Open to organizers',
    line: 'Tickets online, and a scanner at the door.',
    about: 'HåfaPass brings Guam event listings, ticket checkout and door check-in into one platform.',
    points: [
      'Event pages show local times, ticket options and upfront prices.',
      'Guests check out without an account and see an itemized total.',
      'Organizers follow sales, attendee lists and the door from one workspace.',
      'Door staff scan tickets on a phone, and can look people up by name.',
    ],
    link: { href: 'https://hafapass.shimizu-technology.com/host', label: 'See how hosting works' },
    tileAlt: 'HåfaPass on a phone: Your night out on Guam starts here',
    shots: [
      phone('hafapass-admitted', 'The green screen a door crew sees: Admitted, General Admission, Rowan Fairgrove', 'What the door crew sees when a ticket is good.', true),
      phone('hafapass-door', 'The HåfaPass door scanner on a phone, set to Entry', 'One phone scans people in and out.', true),
    ],
  },
  {
    slug: 'code-school-of-guam', name: 'Code School of Guam', who: 'Also founded by Leon Shimizu', kind: 'Public website and learning platform', status: 'Live',
    line: 'A school site where visitors run real Python.',
    about: 'The school website introduces coding in the browser. Its learning platform is where students and instructors work through the course.',
    points: [
      'Visitors run real Python on the school’s homepage.',
      'Lessons, exercises and class messages are in one place.',
      'Students find their next lesson, progress and feedback.',
      'Instructors grade from one queue, and can write or dictate feedback.',
    ],
    link: { href: 'https://codeschoolofguam.com/', label: 'Visit Code School of Guam' },
    tileAlt: 'Code School of Guam’s homepage on a phone: Where Guam learns to code, with a Python editor',
    shots: [phone('csg-learn', 'A made-up student’s day, starting with the next lesson', 'Class starts with the next lesson.', true)],
  },
  {
    slug: 'hafagpt', name: 'HåfaGPT', who: 'Our own product', kind: 'Chamorro learning web app', status: 'Live',
    line: 'A little Chamorro every day.',
    about: 'HåfaGPT gives Chamorro learners a dictionary, interactive stories and a guided path for daily practice.',
    points: [
      'A new Chamorro word every day, with audio and sources.',
      'A dictionary to search, with words grouped by everyday topics.',
      'Stories where learners tap a word to hear it and see its meaning.',
      'Short lessons, quizzes and flashcards in order.',
    ],
    link: { href: 'https://hafagpt.com/', label: 'Visit HåfaGPT' },
    tileAlt: 'HåfaGPT on a phone, with today’s word: Ayuda',
    shots: [{ src: 'gpt-wide', width: 2000, height: 1250, alt: 'HåfaGPT’s homepage with the word of the day', caption: 'Today’s word, on the homepage.' }],
  },
  {
    slug: 'hafa-recipes', name: 'Håfa Recipes', who: 'Our own product', kind: 'Recipe organizer', status: 'iPhone app with a web preview',
    line: 'Family recipes, dinner plans and one grocery list.',
    about: 'Håfa Recipes saves recipes from the web, helps plan dinners, and keeps a shared household grocery list.',
    points: [
      'Save a recipe from a video, a website, text or a photo.',
      'Cook from a clear view with timers and serving sizes you can change.',
      'Plan the week’s dinners and share the grocery list, sorted by recipe.',
    ],
    link: { href: 'https://hafa-recipes.com/', label: 'Visit Håfa Recipes' },
    tileAlt: 'Chicken Kelaguen in the Håfa Recipes app', demo: true,
    shots: [phone('recipes-library', 'A recipe library with CHamoru Red Rice and Kådun Pika', 'Saved recipes, with search and collections.', true)],
  },
  {
    slug: 'tracebuddy', name: 'TraceBuddy', who: 'Our own product', kind: 'Drawing and tracing app', status: 'Live on iOS and web',
    line: 'Kids trace a picture onto real paper.',
    about: 'TraceBuddy helps kids trace on paper or on screen and follow read-aloud drawing lessons.',
    points: [
      'The camera lays a guide over real paper, and it can be moved, faded and locked.',
      'Kids can also trace and color on screen, with brushes, crayons and tap-to-fill.',
      'Drawing lessons read each step aloud and show the next stroke.',
      'Camera pictures stay on the device, and drawing works offline.',
    ],
    link: { href: 'https://tracebuddy-gu.netlify.app/', label: 'Try TraceBuddy' },
    tileAlt: 'TraceBuddy on a phone: A picture. A pencil. Your imagination.',
    shots: [phone('tracebuddy-color', 'A hot-air balloon colored in on TraceBuddy', 'Coloring, with brushes, crayons and fill.')],
  },
  {
    slug: 'hafa-code', name: 'Hafa Code', who: 'Our own product', kind: 'Browser coding playground', status: 'Live',
    line: 'Write code and run it, right in the browser.',
    about: 'Code School of Guam learners can write, run and organize code right in the browser.',
    points: [
      'It runs Ruby, Python, JavaScript, TypeScript, Java, Go, SQL and web projects.',
      'Code runs in the browser, with its output and errors beside it.',
      'Projects are saved on the device, with files to create, rename and organize.',
    ],
    link: { href: 'https://code.shimizu-technology.com/', label: 'Try Hafa Code' },
    tileAlt: 'Hafa Code on a phone: Write code, press Run, see what happens',
    shots: [],
  },
];

/** The project named in the address. Previews use one page for all twelve. */
export function fromAddress(fallback: string) {
  const slug = new URLSearchParams(window.location.search).get('p');
  return projects.find((project) => project.slug === slug) ?? bySlug(fallback);
}

export const bySlug = (slug: string) => projects.find((project) => project.slug === slug)!;

export const altFor = ({ alt, demo }: { alt: string; demo?: boolean }) => (demo ? `${alt}. ${DEMO}` : alt);

/** Work and tools without a page of their own. */
export const alsoBuilt = [
  ['Cornerstone Accounting', 'Tax clients send documents online, and each job has a checklist.', 'https://cornerstone-accounting.tax'],
  ['Campaign field tools', 'Private outreach and field tools built for Guam campaigns.', ''],
  ['Media Tools', 'Turns videos, recordings and PDFs into transcripts you can search.', 'https://media.shimizu-technology.com'],
  ['Hafa Remote', 'A calm iPhone remote for smart TVs, now in private testing.', '/hafa-remote'],
  ['Hafa Timezones', 'Finds the hours a meeting can work for everyone.', 'https://hafa-timezones.com'],
] as const;
