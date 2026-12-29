import type { ProjectPageData, ProjectScreen } from './projectPages';

export const GIAA_TOURNAMENT_RECAP_URL =
  'https://www.guamairport.com/docs/pages/corporate/media-center/monthly-newsletter/giaa-monthly-newsletter-volume-fy26-issue-no-4-2026020907.pdf#page=12';

function capture(
  id: string,
  title: string,
  caption: string,
  options: Pick<ProjectScreen, 'height' | 'demo' | 'layout'> = { height: 700 },
): ProjectScreen {
  return { id, width: 1120, alt: caption, title, caption, ...options };
}

export const roundFourProjects = {
  hafagolf: {
    name: 'HafaGolf',
    category: 'Our product · Golf tournaments',
    description: 'HafaGolf helps golf committees handle sign-ups, sponsors, check-in, and raffles.',
    topic: 'events',
    ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Tournament registration and operations', status: 'Live',
      link: { href: 'https://golf.shimizu-technology.com/', label: 'Visit HafaGolf' },
    },
    hero: capture('hafagolf-platform-desktop', 'HafaGolf platform', 'Committees can preview how a charity tournament looks on HafaGolf.', { height: 700, demo: true }),
    outcomes: [
      'Put tournament details, team registration, and entry limits on branded event pages.',
      'Brought sign-ups, payment status, and the waitlist into one roster.',
      'Let volunteers verify payment and waivers while checking in teams by phone.',
      'Gave sponsors a portal to fill player slots and a public wall to recognize them.',
      'Built digital raffle sales, a prize list, and a public draw board.',
    ],
    screens: [
      capture('hafagolf-registrations-desktop', 'Team roster', 'Organizers track registrations, payments, and the waitlist.', { height: 934, demo: true, layout: 'wide' }),
      capture('hafagolf-sponsors-desktop', 'Sponsor workspace', 'Organizers assign player slots and share access with sponsors.', { height: 770, demo: true }),
      capture('hafagolf-raffle-desktop', 'Raffle workspace', 'Raffle staff manage prizes, ticket sales, and the banquet draw.', { height: 786, demo: true }),
      capture('hafagolf-check-in-phone', 'Mobile check-in', 'Volunteers look up teams, confirm waivers, and mark golfers checked in.', { height: 3045, demo: true, layout: 'phone' }),
    ],
  },
  'giaa-golf-tournament': {
    name: 'GIAA Golf Tournament',
    category: 'Sports & events',
    description: 'Guam International Airport Authority used this registration and staff workspace for the 5th Annual Edward A.P. Muna II Memorial Golf Tournament. Nearly 140 golfers played on January 9, 2026.',
    topic: 'events',
    facts: {
      client: 'Guam International Airport Authority', type: 'Tournament registration and staff operations', status: 'Past event',
      link: { href: GIAA_TOURNAMENT_RECAP_URL, label: 'Read the tournament recap' },
    },
    hero: capture('giaa-registration-desktop', 'Tournament registration', 'Golfers start registration with their contact details.', { height: 669, demo: true }),
    outcomes: [
      'Built a four-step sign-up covering player details, waivers, and payment.',
      'Checked employee discounts and can open a waitlist when the field is full.',
      'Gave staff a roster for checking payments, admitting players, and exporting entries.',
      'Let staff arrange foursomes and assign starting holes by dragging players into place.',
    ],
    screens: [
      capture('giaa-registration-detail', 'Registration form', 'The first step shows golfers what they need to enter before continuing.', { height: 605, demo: true, layout: 'wide' }),
      capture('giaa-dashboard-desktop', 'Staff roster', 'Staff see capacity, payment status, and check-in progress.', { height: 879, demo: true }),
      capture('giaa-foursomes-desktop', 'Foursomes and starting holes', 'Staff can see who still needs a group and assign a starting hole.', { height: 747, demo: true }),
    ],
  },
  hafapass: {
    name: 'HåfaPass',
    category: 'Our product · Ticketing',
    description: 'HåfaPass brings Guam event listings, ticket checkout, and door check-in into one platform.',
    topic: 'events',
    ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Event ticketing and door operations', status: 'Open to organizers',
      link: { href: 'https://hafapass.shimizu-technology.com/host', label: 'See how hosting on HåfaPass works' },
    },
    hero: capture('hafapass-event-desktop', 'Public event page', 'Guests see event artwork, Guam-time details, and ticket prices with fees included.', { height: 700, demo: true }),
    outcomes: [
      'Published event pages with local times, ticket options, and upfront prices.',
      'Built guest checkout with an itemized total and ticket delivery details.',
      'Gave organizers one workspace for sales, attendee lists, and door operations.',
      'Made a phone-friendly QR scanner for entry, exit, and attendee lookup.',
    ],
    screens: [
      capture('hafapass-checkout-desktop', 'Guest checkout', 'Guests review tickets and fees before entering their delivery details.', { height: 1027, demo: true }),
      capture('hafapass-organizer-desktop', 'Organizer workspace', 'Organizers see ticket sales and door counts in one place.', { height: 722, demo: true }),
      [
        capture('hafapass-door-scanner-phone', 'Door scanner', 'Staff select an event and scan tickets for entry or exit.', { height: 2407, demo: true, layout: 'phone' }),
        capture('hafapass-admission-confirmed-phone', 'Admission confirmation', 'A valid ticket gives staff a clear instruction to admit the guest.', { height: 2579, demo: true, layout: 'phone' }),
      ],
    ],
  },
  'hafa-code': {
    name: 'Hafa Code',
    category: 'Our product · Education',
    description: 'Code School of Guam learners can write, run, and organize code right in the browser.',
    topic: 'software',
    ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Browser coding playground', status: 'Live',
      link: { href: 'https://code.shimizu-technology.com/', label: 'Try Hafa Code' },
    },
    hero: capture('hafa-code-home-desktop', 'Hafa Code homepage', 'Learners can open a starter project and begin coding without an account.'),
    outcomes: [
      'Built a browser workspace for Ruby, Python, JavaScript, TypeScript, Java, Go, SQL, and web projects.',
      'Let learners run code in the browser and inspect output and errors.',
      'Saved projects locally and made it possible to create, rename, and organize files.',
      'Added language guides and practice checks learners can use as they work.',
    ],
    screens: [
      capture('hafa-code-editor-desktop', 'Code editor', 'Learners switch languages and read syntax-highlighted code.', { height: 700, demo: true, layout: 'wide' }),
      capture('hafa-code-run-output-desktop', 'Run output', 'Running the sample Python script shows its formatted output beside the editor.', { height: 700, demo: true }),
      capture('hafa-code-files-desktop', 'Project files', 'Learners edit HTML, CSS, and JavaScript in one project with a live preview.'),
    ],
  },
  hafagpt: {
    name: 'HåfaGPT',
    category: 'Our product · Chamorro learning',
    description: 'HåfaGPT gives Chamorro learners a dictionary, interactive stories, and a guided path for daily practice.',
    topic: 'ai',
    ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Chamorro learning web app', status: 'Live',
      link: { href: 'https://hafagpt.com/', label: 'Visit HåfaGPT' },
    },
    hero: capture('hafagpt-home-desktop', 'Daily practice', 'The homepage leads with Word of the Day and its audio pronunciation.'),
    outcomes: [
      'Published a daily Chamorro word with pronunciation audio and source citations.',
      'Made the Chamorro dictionary searchable and grouped words by everyday topics.',
      'Built stories that let learners tap a word to hear it and look up its meaning.',
      'Organized short lessons, quizzes, and flashcards into a guided learning path.',
    ],
    screens: [
      capture('hafagpt-story-lesson-desktop', 'Interactive story', 'Readers can tap a Chamorro word for its pronunciation and English meaning.', { height: 700, layout: 'wide' }),
      capture('hafagpt-learning-desktop', 'Guided learning', 'Short lessons introduce Chamorro fundamentals in order.'),
      capture('hafagpt-dictionary-desktop', 'Chamorro dictionary', 'Learners can search words or browse by everyday topic.'),
    ],
  },
  'hafa-recipes': {
    name: 'Håfa Recipes',
    category: 'Our product · Food & home',
    description: 'Håfa Recipes saves recipes from the web, helps plan dinners, and keeps a shared household grocery list.',
    topic: 'app',
    ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'iOS recipe organizer and website', status: 'iPhone app with a web preview',
      link: { href: 'https://hafa-recipes.com/', label: 'Visit Håfa Recipes' },
    },
    hero: capture('hafa-recipes-home-desktop', 'Håfa Recipes website', 'The homepage introduces recipe import from links, text, and photos.'),
    outcomes: [
      'Made it possible to save recipes from videos, websites, text, or photos.',
      'Built a cooking view with serving adjustments and timers.',
      'Connected the weekly meal plan to a shared grocery list grouped by recipe.',
      'Published a website that previews the iPhone app and links to the App Store.',
    ],
    screens: [
      capture('hafa-recipes-recipe-page-desktop', 'Sample recipe screen', 'A made-up Chicken Kelaguen recipe shows ingredients and cooking steps.', { height: 794, demo: true, layout: 'wide' }),
      [
        capture('hafa-recipes-ios-library-phone', 'Recipe library', 'Cooks can search saved recipes or browse their collections.', { height: 2434, demo: true, layout: 'phone' }),
        capture('hafa-recipes-ios-recipe-phone', 'Cooking view', 'The recipe shows servings, timing, and an ingredient checklist.', { height: 2434, demo: true, layout: 'phone' }),
      ],
      [
        capture('hafa-recipes-ios-plan-phone', 'Weekly meal plan', 'Households can plan dinners for the week and add them to the grocery list.', { height: 2434, demo: true, layout: 'phone' }),
        capture('hafa-recipes-ios-grocery-phone', 'Shared grocery list', 'Ingredients are grouped by recipe and show who added them.', { height: 2434, demo: true, layout: 'phone' }),
      ],
    ],
  },
  tracebuddy: {
    name: 'TraceBuddy',
    category: 'Our product · Creative',
    description: 'TraceBuddy helps kids trace on paper or on screen and follow read-aloud drawing lessons.',
    topic: 'app',
    ownProduct: true,
    facts: {
      client: 'Shimizu Technology', type: 'Drawing and tracing app for iOS and web', status: 'Live on iOS and web',
      link: { href: 'https://tracebuddy-gu.netlify.app/', label: 'Try TraceBuddy' },
    },
    hero: capture('tracebuddy-web-home-desktop', 'TraceBuddy website', 'Families can choose paper tracing or on-screen drawing from the website.'),
    outcomes: [
      'Built a camera overlay with an adjustable, lockable guide for tracing onto paper.',
      'Added on-screen tracing and coloring with brushes, crayons, and tap-to-fill.',
      'Created drawing lessons that read each step aloud and animate the stroke.',
      'Kept camera processing on the device and made drawing available offline.',
    ],
    screens: [
      [
        capture('tracebuddy-ios-camera-trace-phone', 'Paper tracing', 'An adjustable butterfly outline guides tracing onto real paper.', { height: 2434, demo: true, layout: 'phone' }),
        capture('tracebuddy-ios-screen-trace-phone', 'On-screen tracing', 'Kids trace over guide lines using simple colors and brush sizes.', { height: 2434, demo: true, layout: 'phone' }),
      ],
      [
        capture('tracebuddy-ios-drawing-lesson-phone', 'Drawing lesson', 'The lesson reads instructions aloud and highlights the next stroke.', { height: 2434, demo: true, layout: 'phone' }),
        capture('tracebuddy-ios-coloring-phone', 'Coloring canvas', 'Kids can choose drawing tools or fill an area in one tap.', { height: 2434, demo: true, layout: 'phone' }),
      ],
    ],
  },
  'code-school-of-guam': {
    name: 'Code School of Guam',
    category: 'Website & learning software',
    description: 'The school website introduces coding in the browser. CSG Learn is where students and instructors work through the course.',
    topic: 'website',
    ourSchool: true,
    facts: {
      client: 'Code School of Guam, also founded by Leon Shimizu', type: 'Public website and custom learning platform', status: 'Live',
      link: { href: 'https://codeschoolofguam.com/', label: 'Visit Code School of Guam' },
    },
    hero: capture('csg-website-home-desktop', 'School website', 'The homepage opens with a Python example learners can edit and run.'),
    outcomes: [
      'Put a live Python playground on the school website.',
      'Built CSG Learn for cohorts, lessons, exercises, and class messaging.',
      'Gave students one place to find their next lesson, progress, and feedback.',
      'Gave instructors a grading queue with batch review and written or dictated feedback.',
    ],
    screens: [
      capture('csg-learn-student-dashboard-desktop', 'Student Today view', 'Students see their next lesson, progress, and graded feedback.', { height: 700, demo: true }),
      capture('csg-learn-student-lesson-desktop', 'Lesson workspace', 'A lesson includes readings, code examples, and an exercise submission prompt.', { height: 700, demo: true }),
      capture('csg-learn-instructor-grading-desktop', 'Instructor grading', 'Instructors review work and leave written or dictated feedback.', { height: 700, demo: true }),
      capture('csg-learn-instructor-batch-review-desktop', 'Batch review', 'Instructors compare submissions for the same exercise in one view.', { height: 700, demo: true }),
      [
        capture('csg-website-home-phone', 'School website on mobile', 'The Python playground is available from the mobile homepage.', { height: 2424, layout: 'phone' }),
        capture('csg-learn-student-dashboard-phone', 'Student view on mobile', 'Upcoming lessons, submissions, and recent grades are on the mobile dashboard.', { height: 2424, demo: true, layout: 'phone' }),
      ],
    ],
  },
} satisfies Record<string, ProjectPageData>;
