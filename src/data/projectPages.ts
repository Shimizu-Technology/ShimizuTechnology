import type { ContactTopicSlug } from '../lib/contactTopic';

export const DEMO_DATA_LABEL = 'Demo data. All names fictional.';

export const GIAA_TOURNAMENT_RECAP_URL =
  'https://www.guamairport.com/docs/pages/corporate/media-center/monthly-newsletter/giaa-monthly-newsletter-volume-fy26-issue-no-4-2026020907.pdf#page=12';

/** A picture in /images/work/. Cropped so its smallest useful words can be read on a phone. */
export interface Screen {
  file: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  demo?: boolean;
}

export interface ProjectPageData {
  name: string;
  description: string;
  topic: ContactTopicSlug;
  /** The page's color, from site.css. */
  ground: string;
  facts: { client: string; type: string; status: string; link?: { href: string; label: string } };
  ownProduct?: boolean;
  /** Code School of Guam: Leon founded it too, so it isn't an outside client. */
  ourSchool?: boolean;
  /** Describes /images/work/<slug>.webp, the picture on its card. */
  cardAlt: string;
  /** What to do with the piece visitors can try at the top of the page. */
  tryIt?: string;
  /** The big picture at the top, for a project with nothing to press. */
  picture?: Screen;
  outcomes: string[];
  screens: Screen[];
  quote?: { words: string; attribution: string };
  contactNote?: string;
  related: [string, string, string];
}

export const hafalohaQuote = {
  words: 'The online ordering option is a valuable perk and adds to the VIP experience.',
  attribution: 'Hafaloha, March 2025 concert',
};

export const projectPages = {
  'marianas-open': {
    name: 'Marianas Open',
    description: 'Competitors and fans across Guam and the Asia-Pacific can find tournaments, registration, and rankings in seven languages.',
    topic: 'website', ground: 'mat',
    facts: {
      client: 'Marianas Open', type: 'Tournament website and organizer tools', status: 'Live',
      link: { href: 'https://marianasopen.com/', label: 'Visit Marianas Open' },
    },
    cardAlt: 'Poster for the Guam Marianas Pro Tokyo jiu-jitsu championship',
    tryIt: 'Pick a language. These are the site’s own words.',
    outcomes: [
      'Schedules, registration, rules and streams are in one place.',
      'Visitors can read the site in seven languages.',
      'Official ASJJF Marianas Pro rankings can be filtered by age, belt and division.',
      'Staff update events, results and translations themselves.',
    ],
    screens: [
      { file: 'marianas-open-event', width: 780, height: 760, title: 'Event calendar', caption: 'The date, the venue and the right registration link for each tournament.', alt: 'Guam Copa de Marianas 2027 on the calendar, January 30 at the University of Guam Calvo Fieldhouse, with Gi and No-Gi registration buttons' },
      { file: 'marianas-open-rankings', width: 780, height: 1260, title: 'Official rankings', caption: 'Filters for season, discipline, age group and belt.', alt: 'Official ASJJF Marianas Pro Ranking 2026 with filters for season, discipline, gender, age group and belt' },
    ],
    related: ['aire-services', 'hafaloha-orders', 'hafagolf'],
  },
  'cornerstone-payroll': {
    name: 'Cornerstone Payroll',
    description: 'Cornerstone Accounting runs Guam payroll on software we built. Its employer portal and employee web app are rolling out.',
    topic: 'payroll', ground: 'slate',
    facts: {
      client: 'Cornerstone Accounting', type: 'Guam payroll software', status: 'Payroll live. Portal and app rolling out',
      link: { href: 'https://payroll.shimizu-technology.com/', label: 'Visit Cornerstone Payroll' },
    },
    cardAlt: 'Cornerstone Payroll’s homepage: Payroll for Guam businesses, run by Cornerstone Accounting',
    picture: { file: 'cornerstone-payroll-home', width: 780, height: 1030, title: 'Public homepage', caption: 'What Cornerstone Accounting handles for Guam employers.', alt: 'Cornerstone Payroll’s public homepage, listing Guam pay runs, checks, pay stubs, W-2GU, Form 941, Form 500 and 1099s' },
    outcomes: [
      'Hours, pay runs and pay-period review are in one platform.',
      'Checks, pay stubs and filing materials are prepared for the firm to review.',
      'Employers can send hours and review payroll in their own portal.',
      'Employees can get pay stubs and published year-end documents.',
    ],
    screens: [
      { file: '../payroll/employer-review-phone', width: 390, height: 402, title: 'Employer portal', caption: 'Client managers review pay-period totals before payday.', alt: 'Employer payroll review with masked totals', demo: true },
      { file: 'cornerstone-payroll-sign-in', width: 780, height: 1100, title: 'Employee sign-in', caption: 'Invited employees have their own place to sign in.', alt: 'Employee app sign-in for a made-up company, Harbor Finch Kitchen', demo: true },
      { file: '../payroll/employee-home', width: 390, height: 827, title: 'Employee home', caption: 'Pay stubs and posted year-end forms, as access rolls out.', alt: 'Employee home with masked earnings', demo: true },
    ],
    contactNote: 'A live payroll demo is available on request.',
    related: ['aire-services', 'hafaloha-orders', 'marianas-open'],
  },
  'hafaloha-orders': {
    name: 'Hafaloha Orders',
    description: 'Guam brand Hafaloha used this ordering app for VIP orders and pickup at two 2025 concerts at Ypao Beach Park.',
    topic: 'events', ground: 'gold',
    facts: { client: 'Hafaloha', type: 'VIP event ordering and pickup', status: 'Past events. Online ordering paused' },
    cardAlt: 'Hafaloha musubi, from the ordering page',
    outcomes: [
      'Guests ordered on their phones and got pickup updates.',
      'Staff worked from one queue and marked orders ready.',
      'It ran VIP ordering for Part 3 with Common Kings on March 29 and Part 4 with Maoli on July 5, 2025.',
      '850+ VIP orders with 100% fulfillment and zero downtime on March 29, 2025.',
    ],
    screens: [
      { file: 'hafaloha-orders-home', width: 780, height: 780, title: 'Where guests started', caption: 'One button to start an order, from April 2025.', alt: 'The Hafaloha storefront on a phone with an Order Now button' },
      { file: 'hafaloha-orders-item', width: 780, height: 780, title: 'A menu item', caption: 'Each item had a photo, a description and a price.', alt: 'Popular Items with a photo and description of Musubi Spam' },
    ],
    quote: hafalohaQuote,
    related: ['hafapass', 'marianas-open', 'aire-services'],
  },
  'aire-services': {
    name: 'AIRE Services',
    description: 'AIRE’s public site brings flight training and tours together. Its staff tools handle clock-ins and review before payroll.',
    topic: 'software', ground: 'navy',
    facts: {
      client: 'AIRE Services', type: 'Aviation website and staff timekeeping', status: 'Public site live. Staff tools in use',
      link: { href: 'https://aire-services-guam.netlify.app/', label: 'Visit AIRE’s aviation website' },
    },
    cardAlt: 'AIRE’s phone clock-in: On the clock, Dispatch and Operations',
    tryIt: 'Staff clock in on a kiosk like this one. Punch any six numbers.',
    outcomes: [
      'Flight training, tours and aviation media services are on one website.',
      'Staff clock in on a phone or a shared kiosk.',
      'Managers check hours in one place and settle the shifts that look wrong.',
      'Approved time is ready to export for payroll.',
    ],
    screens: [
      { file: 'aire-services-flag', width: 624, height: 446, title: 'Approvals', caption: 'The real screen flags a missing clock-out and a shift added by hand.', alt: 'AIRE’s approvals screen: Juno, shift not finished. Orrin, added by hand', demo: true },
      { file: 'aire-services-phone', width: 780, height: 887, title: 'Clocked in on a phone', caption: 'Time worked, breaks and switching jobs.', alt: 'AIRE’s staff screen on a phone showing an active shift and break controls', demo: true },
      { file: 'aire-services-home', width: 780, height: 1140, title: 'Public website', caption: 'Training, tours and starting prices.', alt: 'Fly Guam with AIRE, the public homepage on a phone' },
    ],
    related: ['cornerstone-payroll', 'marianas-open', 'hafaloha-orders'],
  },
  'giaa-golf-tournament': {
    name: 'GIAA Golf Tournament',
    description: 'Guam International Airport Authority used this registration and staff workspace for the 5th Annual Edward A.P. Muna II Memorial Golf Tournament. Nearly 140 golfers played on January 9, 2026.',
    topic: 'events', ground: 'mist',
    facts: {
      client: 'Guam International Airport Authority', type: 'Tournament registration and staff operations', status: 'Past event',
      link: { href: GIAA_TOURNAMENT_RECAP_URL, label: 'Read the tournament recap' },
    },
    cardAlt: 'The staff screen for one hole, with its golfers listed',
    tryIt: 'Four golfers still need a group. Put them on a hole.',
    outcomes: [
      'Golfers sign up in four steps, with player details, waivers and payment.',
      'The system checks employee discounts and can open a waitlist when the field is full.',
      'Staff check payments, admit players and export the list from one roster.',
      'Staff arrange foursomes and starting holes by dragging players into place.',
    ],
    screens: [
      { file: 'giaa-golf-tournament-hole', width: 780, height: 916, title: 'Foursomes', caption: 'Each hole shows who is in the group.', alt: 'Hole 1A marked complete, with four golfers in its group', demo: true },
      { file: 'giaa-golf-tournament-sign-up', width: 780, height: 719, title: 'Sign-up', caption: 'The first of four short steps.', alt: 'Contact information form asking for a name, email and phone number', demo: true },
    ],
    related: ['hafagolf', 'marianas-open', 'hafapass'],
  },
  hafapass: {
    name: 'HåfaPass',
    description: 'HåfaPass brings Guam event listings, ticket checkout, and door check-in into one platform.',
    topic: 'events', ground: 'sky', ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Event ticketing and door operations', status: 'Open to organizers',
      link: { href: 'https://hafapass.shimizu-technology.com/host', label: 'See how hosting works' },
    },
    cardAlt: 'The green screen a door crew sees: Admitted, General Admission, Rowan Fairgrove',
    tryIt: 'Scan this ticket at the door.',
    outcomes: [
      'Event pages show local times, ticket options and upfront prices.',
      'Guests check out without an account and see an itemized total.',
      'Organizers follow sales, attendee lists and the door from one workspace.',
      'Door staff scan tickets on a phone for entry and exit, and can look people up by name.',
    ],
    screens: [
      { file: 'hafapass-event', width: 780, height: 439, title: 'Event page', caption: 'A made-up concert, as guests see it.', alt: 'Night Tide Live event page, marked fictional demo event', demo: true },
      { file: 'hafapass-tickets', width: 700, height: 1160, title: 'Tickets', caption: 'Prices include the fees from the start.', alt: 'General Admission at $30.40 and Sunset Deck at $51.40, each with its service fee shown', demo: true },
      { file: 'hafapass-scanner', width: 780, height: 1140, title: 'Door scanner', caption: 'One phone, for entry or exit.', alt: 'HåfaPass check-in on a phone with Entry and Exit buttons and a Start camera button', demo: true },
    ],
    related: ['hafagolf', 'hafaloha-orders', 'giaa-golf-tournament'],
  },
  hafagolf: {
    name: 'HafaGolf',
    description: 'HafaGolf helps golf committees handle sign-ups, sponsors, check-in, and raffles.',
    topic: 'events', ground: 'golf', ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Tournament registration and operations', status: 'Live',
      link: { href: 'https://golf.shimizu-technology.com/', label: 'Visit HafaGolf' },
    },
    cardAlt: 'HafaGolf’s homepage: Golf tournament software built for event day',
    tryIt: 'It’s tournament morning. Get everyone in before the carts roll.',
    outcomes: [
      'Each tournament gets its own page with team registration and entry limits.',
      'Sign-ups, payments and the waitlist share one roster.',
      'Volunteers confirm waivers and check teams in by phone.',
      'Sponsors fill their own player slots and get a place on a public wall.',
      'Raffle sales, the prize list and the draw board are built in.',
    ],
    screens: [
      { file: 'hafagolf-home', width: 780, height: 1010, title: 'Public website', caption: 'Where a committee starts.', alt: 'HafaGolf’s homepage on a phone: Golf tournament software built for event day' },
      { file: 'hafagolf-check-in', width: 702, height: 1264, title: 'The check-in preview', caption: 'The same made-up golfers on HafaGolf’s own site.', alt: 'HafaGolf morning check-in preview with two lanes of golfers, waivers and check-in buttons', demo: true },
    ],
    related: ['giaa-golf-tournament', 'marianas-open', 'hafapass'],
  },
  'code-school-of-guam': {
    name: 'Code School of Guam',
    description: 'The school website introduces coding in the browser. CSG Learn is where students and instructors work through the course.',
    topic: 'website', ground: 'crimson', ourSchool: true,
    facts: {
      client: 'Code School of Guam, also founded by Leon Shimizu', type: 'Public website and custom learning platform', status: 'Live',
      link: { href: 'https://codeschoolofguam.com/', label: 'Visit Code School of Guam' },
    },
    cardAlt: 'The school’s homepage: Where Guam learns to code',
    picture: { file: 'code-school-of-guam-home', width: 780, height: 1140, title: 'School website', caption: 'The homepage opens with Python visitors can change and run.', alt: 'Code School of Guam’s homepage with a Python editor and a Run button' },
    outcomes: [
      'Visitors run real Python on the school’s homepage.',
      'CSG Learn holds the lessons, exercises and class messages.',
      'Students find their next lesson, progress and feedback in one place.',
      'Instructors grade from one queue, and can write or dictate feedback.',
    ],
    screens: [
      { file: 'code-school-of-guam-today', width: 780, height: 890, title: 'A student’s day', caption: 'Class starts with the next lesson, one tap away.', alt: 'CSG Learn’s Today screen for a made-up student, with the next lesson and a Continue button', demo: true },
    ],
    related: ['hafa-code', 'hafagpt', 'aire-services'],
  },
  'hafa-code': {
    name: 'Hafa Code',
    description: 'Code School of Guam learners can write, run, and organize code right in the browser.',
    topic: 'software', ground: 'ink', ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Browser coding playground', status: 'Live',
      link: { href: 'https://code.shimizu-technology.com/', label: 'Try Hafa Code' },
    },
    cardAlt: 'A Python program’s output: a made-up coastal check for four Guam beaches',
    picture: { file: 'hafa-code-run', width: 1000, height: 750, title: 'Press Run', caption: 'A sample Python program and what it printed.', alt: 'Hafa Code’s output panel after a run, showing a made-up coastal check for Tumon Bay, Ypao Beach, Ritidian Point and Inarajan Pool' },
    outcomes: [
      'It runs Ruby, Python, JavaScript, TypeScript, Java, Go, SQL and web projects.',
      'Code runs in the browser, with its output and errors beside it.',
      'Projects are saved on the device, with files to create, rename and organize.',
      'Language guides and practice checks are there while learners work.',
    ],
    screens: [
      { file: 'hafa-code-home', width: 780, height: 1140, title: 'No account needed', caption: 'Pick a language and start.', alt: 'Hafa Code on a phone: Write code, press Run, see what happens, with a button for each language' },
    ],
    related: ['code-school-of-guam', 'hafagpt', 'tracebuddy'],
  },
  hafagpt: {
    name: 'HåfaGPT',
    description: 'HåfaGPT gives Chamorro learners a dictionary, interactive stories, and a guided path for daily practice.',
    topic: 'ai', ground: 'teal', ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Chamorro learning web app', status: 'Live',
      link: { href: 'https://hafagpt.com/', label: 'Visit HåfaGPT' },
    },
    cardAlt: 'A Chamorro story sentence with the word Håfa highlighted for its meaning',
    tryIt: 'Five greetings from its dictionary.',
    outcomes: [
      'A new Chamorro word every day, with audio and sources.',
      'A dictionary to search, with words grouped by everyday topics.',
      'Stories where learners tap a word to hear it and see its meaning.',
      'Short lessons, quizzes and flashcards in order.',
    ],
    screens: [
      { file: 'hafagpt-home', width: 780, height: 1140, title: 'Today', caption: 'The homepage, with the word of the day.', alt: 'HåfaGPT’s homepage on a phone: Håfa Adai, learn a little Chamorro every day' },
      { file: 'hafagpt-story', width: 780, height: 688, title: 'A story', caption: 'Tap a word for its sound and its meaning.', alt: 'The sentence Håfa Adai! Kao maolek hao? with Håfa selected and its English meaning below' },
    ],
    related: ['code-school-of-guam', 'hafa-code', 'hafa-recipes'],
  },
  'hafa-recipes': {
    name: 'Håfa Recipes',
    description: 'Håfa Recipes saves recipes from the web, helps plan dinners, and keeps a shared household grocery list.',
    topic: 'app', ground: 'leaf', ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'iOS recipe organizer and website', status: 'Live on iOS and web',
      link: { href: 'https://hafa-recipes.com/', label: 'Visit Håfa Recipes' },
    },
    cardAlt: 'Chicken Kelaguen in the Håfa Recipes app, with servings and times',
    tryIt: 'Cooking for a fiesta? Change the servings.',
    outcomes: [
      'Save a recipe from a video, a website, text or a photo.',
      'Cook from a clear view with timers and serving sizes you can change.',
      'Plan the week’s dinners and share the grocery list, sorted by recipe.',
      'The website previews the iPhone app and links to the App Store.',
    ],
    screens: [
      { file: 'hafa-recipes-library', width: 780, height: 1140, title: 'Library', caption: 'Saved recipes, with search and collections.', alt: 'Recipe library with CHamoru Red Rice and Kådun Pika', demo: true },
      { file: 'hafa-recipes-plan', width: 780, height: 1140, title: 'Plan', caption: 'Dinners for the week.', alt: 'Weekly meal plan with a dinner for each day', demo: true },
      { file: 'hafa-recipes-grocery', width: 780, height: 1140, title: 'Grocery list', caption: 'Shared at home, and grouped by recipe.', alt: 'Grocery list grouped by recipe, showing who added each item', demo: true },
    ],
    related: ['tracebuddy', 'hafagpt', 'hafa-code'],
  },
  tracebuddy: {
    name: 'TraceBuddy',
    description: 'TraceBuddy helps kids trace on paper or on screen and follow read-aloud drawing lessons.',
    topic: 'app', ground: 'coral', ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Drawing and tracing app for iOS and web', status: 'Live on iOS and web',
      link: { href: 'https://tracebuddy-gu.netlify.app/', label: 'Try TraceBuddy' },
    },
    cardAlt: 'A hot-air balloon colored in on TraceBuddy',
    picture: { file: 'tracebuddy-camera', width: 780, height: 940, title: 'Tracing on paper', caption: 'Prop up a phone or iPad and follow the lines onto real paper.', alt: 'A butterfly outline laid over a real sheet of paper through the camera' },
    outcomes: [
      'The camera lays a guide over real paper, and it can be moved, faded and locked.',
      'Kids can also trace and color on screen, with brushes, crayons and tap-to-fill.',
      'Drawing lessons read each step aloud and show the next stroke.',
      'Camera pictures stay on the device, and drawing works offline.',
    ],
    screens: [
      { file: 'tracebuddy-coloring', width: 780, height: 1140, title: 'Coloring', caption: 'Brushes, crayons and fill.', alt: 'A half-colored hot-air balloon with coloring tools below' },
      { file: 'tracebuddy-lesson', width: 780, height: 1140, title: 'A drawing lesson', caption: 'Step 4 of 6: draw curvy stripes down the body.', alt: 'A fish drawing with the next stroke highlighted' },
    ],
    related: ['hafa-recipes', 'hafa-code', 'hafagpt'],
  },
} satisfies Record<string, ProjectPageData>;

export type ProjectSlug = keyof typeof projectPages;
export const projectSlugs = Object.keys(projectPages) as ProjectSlug[];

export function getProjectPage(slug: ProjectSlug): ProjectPageData {
  return projectPages[slug];
}
