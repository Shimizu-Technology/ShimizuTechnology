import type { ReactNode } from 'react';
import { DEMO } from '../shared/facts';
import Payday from './Payday';
import { piece } from './pieces';
import { FillIn, Foursome, Grading, Servings, TapAWord, WebPage } from './tries';

/** A project's own colors, taken from the real product. Neighbors in the order never share one. */
export interface Colors {
  /** Under the opening. */
  top: string;
  topInk: string;
  /** Under every other dark section, and the end of the page. */
  dark: string;
  /** Under the light sections. */
  light: string;
  /** The button on the dark ground, and the words on it. */
  mark: string;
  onMark: string;
  /** A second bright ground for a screen. The opening's color, unless the product has another. */
  color?: string;
  colorInk?: string;
  /** The screen that stands for it at the end of another project's page. */
  tile?: string;
}

/** A dark screen goes on a light or bright ground, and a light screen on a dark one. */
type Ground = 'dark' | 'light' | 'color';

export interface Screen {
  /** Under src/_directions/img. A phone gets `${src}-m`, one readable part of it. */
  src: string;
  alt: string;
  /** The picture's own color, so there's never an empty box. */
  under: string;
  /** Under the screen, when there are two. */
  says?: string;
}

export type Part =
  | { kind: 'why'; ground: 'dark' | 'light'; title: string; rows: [string, string][] }
  /** `wide` is one desktop screen, `pair` is two phones, and `duo` is a phone and a close-up. */
  | { kind: 'wide' | 'pair' | 'duo'; ground: Ground; title: string; text: string; screens: Screen[]; demo?: boolean }
  | { kind: 'list'; title: string; items: [string, string][]; quote?: [string, string] }
  /** Names only, set large. */
  | { kind: 'names'; title: string; items: string[] };

export interface Story {
  /** A real number to lead with. */
  big?: string;
  say: string;
  star: ReactNode;
  hint: string;
  /** Said in the facts instead of "For" and who it's for. */
  who?: [string, string];
  parts: Part[];
}

const ours: [string, string] = ['Made by', 'Shimizu Technology'];

export const colors: Record<string, Colors> = {
  'marianas-open': { top: '#d9ab45', topInk: '#0b0b0c', dark: '#0b0b0c', light: '#f5f4f0', mark: '#d9ab45', onMark: '#0b0b0c', tile: 'p/mo-dates' },
  'aire-services': { top: '#38c3e8', topInk: '#08131f', dark: '#0a1524', light: '#f1f6f9', mark: '#38c3e8', onMark: '#08131f' },
  'cornerstone-payroll': { top: '#0f2548', topInk: '#fff', dark: '#0f2548', light: '#f9f7f1', mark: '#f7a823', onMark: '#0f2548' },
  'hafaloha-orders': { top: '#d2a13a', topInk: '#17130d', dark: '#17130d', light: '#fbf7ee', mark: '#d2a13a', onMark: '#17130d', tile: 'p/hafaloha-store' },
  hafagolf: { top: '#0b3b2e', topInk: '#fff', dark: '#0b3b2e', light: '#faf8f3', mark: '#d8b267', onMark: '#0b3b2e', color: '#d8b267', colorInk: '#0a2a21' },
  'giaa-golf-tournament': { top: '#1f3c8f', topInk: '#fff', dark: '#111f4d', light: '#f3f6fb', mark: '#fff', onMark: '#111f4d', tile: 'p/giaa-tile' },
  hafapass: { top: '#0b5e49', topInk: '#fff', dark: '#07261f', light: '#f2f8f5', mark: '#5ad1b0', onMark: '#07261f' },
  'code-school-of-guam': { top: '#9f1d2b', topInk: '#fff', dark: '#151a21', light: '#faf3e6', mark: '#f3e3c4', onMark: '#151a21' },
  hafagpt: { top: '#f4cf63', topInk: '#2c1410', dark: '#35130f', light: '#fdf8f0', mark: '#f4cf63', onMark: '#2c1410' },
  'hafa-recipes': { top: '#17614f', topInk: '#fff', dark: '#0d3029', light: '#fbf4e7', mark: '#f7e7cb', onMark: '#0d3029' },
  tracebuddy: { top: '#ff7f61', topInk: '#1a1f36', dark: '#1c2340', light: '#fff8ee', mark: '#ff7f61', onMark: '#1a1f36' },
  'hafa-code': { top: '#f1e2c8', topInk: '#1a1510', dark: '#17130f', light: '#fbf6ec', mark: '#f2b13c', onMark: '#17130f', color: '#f2b13c', colorInk: '#17130f' },
};

export const stories: Record<string, Story> = {
  'marianas-open': {
    big: '7',
    say: 'languages on one jiu-jitsu tournament site, for people across Guam and the Asia-Pacific.',
    star: piece('marianas-open'),
    hint: 'Pick a language. Every screen is from the live site.',
    parts: [
      {
        kind: 'why', ground: 'dark', title: '769 competitors came from 16 countries.',
        rows: [
          ['The hard part', 'That was one weekend, the Guam Marianas Open in October 2026. The 2027 series also stops in Tokyo, Manila and Taipei. People need dates, rules and registration in a language they read.'],
          ['What we built', 'One site in seven languages for the calendar, registration links, rules, streams, results and rankings.'],
          ['Now', 'It’s live. Staff update events, results and translations themselves.'],
        ],
      },
      {
        kind: 'wide', ground: 'light', title: 'Results from the whole event.', text: 'All 305 divisions of the October 2026 tournament, with medals by academy.',
        screens: [{ src: 'p/mo-results', under: '#0a0a0b', alt: 'Guam Marianas Open 2026 results: 769 competitors, 305 divisions, 16 countries and 61 academies' }],
      },
      {
        kind: 'pair', ground: 'color', title: 'Where to fight next, and where they stand.', text: 'The calendar and the rankings, as athletes see them on a phone.',
        screens: [
          { src: 'p/mo-dates', under: '#111217', says: 'Each stop has its date, its venue and the right registration links.', alt: 'The 2027 calendar on a phone, starting with the Guam Copa de Marianas on January 30' },
          { src: 'p/mo-rankings', under: '#0a0a0b', says: 'Official ASJJF Marianas Pro rankings, by season, age group and belt.', alt: 'Official ASJJF Marianas Pro Ranking 2026 on a phone, with filters' },
        ],
      },
    ],
  },
  'aire-services': {
    say: 'A website for a flight school, and the time clock its staff use.',
    star: piece('aire-services'),
    hint: `Clock Maria in, and watch what her manager sees. ${DEMO}`,
    parts: [
      {
        kind: 'why', ground: 'light', title: 'Hours get checked before payroll.',
        rows: [
          ['For staff', 'They clock in on a phone or a shared kiosk, and pick what they’re working on.'],
          ['For managers', 'Shifts that look wrong come up first. Once those are settled, approved time is ready to export for payroll.'],
          ['Now', 'The public site is live, and staff use the tools.'],
        ],
      },
      {
        kind: 'wide', ground: 'dark', demo: true, title: 'Two shifts need a look.', text: 'One was never clocked out. The other was added by hand. A manager reviews both.',
        screens: [{ src: 'p/aire-approvals', under: '#f3f6f9', alt: 'AIRE’s approvals screen, with one shift not finished and one added by hand' }],
      },
      {
        kind: 'wide', ground: 'color', demo: true, title: 'One kiosk for everyone.', text: 'Staff share a number pad, and each person clocks in or out with a PIN.',
        screens: [{ src: 'p/aire-kiosk', under: '#02061a', alt: 'AIRE’s shared kiosk, with a number pad and the words Waiting for PIN' }],
      },
      {
        kind: 'wide', ground: 'light', title: 'Training, tours and prices up front.', text: 'The public site brings flight training, scenic tours and media services together.',
        screens: [{ src: 'p/aire-site', under: '#1c2740', alt: 'AIRE’s homepage: Fly Guam with AIRE. Pilot training, scenic aerial tours and cinematic media packages' }],
      },
    ],
  },
  'cornerstone-payroll': {
    say: 'Cornerstone Accounting runs Guam payroll on software we built.',
    star: <Payday />,
    hint: `One payroll from both sides. Both screens are rolling out now. ${DEMO}`,
    parts: [
      {
        kind: 'why', ground: 'light', title: 'Clients send their hours in different ways.',
        rows: [
          ['The hard part', 'Hours come in as POS exports, spreadsheets and standard files. Each payroll then needs Guam and federal taxes, checks, pay stubs and the client’s okay.'],
          ['What we built', 'One system for hours, pay runs and review. It prepares the checks, pay stubs and filing materials, and the firm reviews them.'],
          ['Now', 'Payroll for Guam businesses runs on it. The employer portal and the employee app are rolling out.'],
        ],
      },
      {
        kind: 'wide', ground: 'dark', title: 'Where Guam employers start.', text: 'The public homepage says who runs the payroll, what’s covered and where to sign in.',
        screens: [{ src: 'p/pay-home', under: '#faf6ee', alt: 'Cornerstone Payroll’s homepage: Payroll for Guam businesses, run by Cornerstone Accounting' }],
      },
      {
        kind: 'list', title: 'Guam forms and federal forms.',
        items: [['W-2GU and Form 500', 'Guam wages and withholding'], ['Form 941 and 1099s', 'Federal, quarterly and year-end'], ['Checks and pay stubs', 'Every pay period']],
      },
    ],
  },
  'hafaloha-orders': {
    big: '850+',
    say: 'VIP orders at one concert, every one fulfilled. March\u00a029,\u00a02025.',
    star: piece('hafaloha-orders'),
    hint: 'Place an order, then be the crew. The order is made up. The price is from the April 2025 menu, shown below.',
    parts: [
      {
        kind: 'why', ground: 'light', title: 'Every guest had to know when their food was ready.',
        rows: [
          ['What we built', 'An ordering app for VIP guests. They ordered on their phones and got pickup updates. Staff worked from one queue and marked each order ready.'],
          ['How it went', 'No downtime at the March 29 concert. Hafaloha used it again on July 5, 2025.'],
          ['Now', 'Both events are over, and online ordering is paused.'],
        ],
      },
      {
        kind: 'duo', ground: 'dark', title: 'Guests ordered from here.', text: 'Hafaloha’s own food photos, one big button, and the cart always in the corner. This is the ordering page in April 2025.',
        screens: [
          { src: 'p/hafaloha-store', under: '#fff', alt: 'Hafaloha’s ordering page on a phone, with an Order Now button and Musubi Spam under Popular Items' },
          { src: 'p/hafaloha-menu', under: '#fff', alt: 'Musubi Spam on the menu for $5.00, with an Add to Cart button' },
        ],
      },
      {
        kind: 'list', title: 'Two concerts at Ypao Beach Park.',
        items: [['March 29, 2025', 'Common Kings'], ['July 5, 2025', 'Maoli']],
        quote: ['The online ordering option is a valuable perk and adds to the VIP experience.', 'Hafaloha, on the March 2025 concert'],
      },
    ],
  },
  hafagolf: {
    say: 'Golf tournaments, from sign-up to the raffle.',
    star: piece('hafagolf'),
    hint: `Get the last three golfers signed and checked in. ${DEMO}`,
    who: ours,
    parts: [
      {
        kind: 'why', ground: 'light', title: 'A tournament is three jobs in one.',
        rows: [
          ['Before the day', 'Each tournament gets its own page, with team sign-ups and entry limits. Sponsors name their players from their own link.'],
          ['That morning', 'Volunteers check golfers in by phone and confirm waivers. They can split the line by last name.'],
          ['At the banquet', 'Raffle sales, the prize list and the draw board are built in.'],
        ],
      },
      {
        kind: 'wide', ground: 'dark', demo: true, title: 'Who’s paid, who’s waiting, who’s here.', text: 'Sign-ups, payments and the waitlist share one roster.',
        screens: [{ src: 'p/golf-roster', under: '#eef3f9', alt: 'A tournament roster with nine teams paid, two payments pending, one on the waitlist and three checked in' }],
      },
      {
        kind: 'wide', ground: 'color', demo: true, title: 'Then draw the prizes.', text: 'The committee draws each prize from here. The winner can stay up on the projector until the next one.',
        screens: [{ src: 'p/golf-raffle', under: '#eef3f9', alt: 'The raffle screen, with six prizes, 24 tickets and a Draw button beside each prize' }],
      },
    ],
  },
  'giaa-golf-tournament': {
    say: 'Nearly 140 golfers played the airport’s memorial tournament on January\u00a09,\u00a02026.',
    star: <Foursome />,
    hint: `Put the last four golfers on a hole. Staff drag them there, and here you tap. ${DEMO}`,
    parts: [
      {
        kind: 'why', ground: 'light', title: 'Every golfer needs a group and a starting hole.',
        rows: [
          ['The event', 'The 5th Annual Edward A.P. Muna II Memorial Golf Tournament, for the Guam International Airport Authority.'],
          ['What we built', 'Online sign-up for golfers, and one place for staff to check payments, admit players and build the foursomes.'],
          ['Now', 'The tournament is over. The airport’s newsletter has the recap.'],
        ],
      },
      {
        kind: 'wide', ground: 'dark', demo: true, title: 'Staff worked from one roster.', text: 'It shows each golfer’s payment, status and check-in, and exports the list.',
        screens: [{ src: 'p/giaa-roster', under: '#f3f4f6', alt: 'The staff roster, with 24 golfers confirmed, 20 paid and seven checked in' }],
      },
      {
        kind: 'list', title: 'Golfers signed up in four steps.',
        items: [['1. Contact', 'Name, email and phone number'], ['2. Details', 'The player, and a checked discount for airport employees'], ['3. Waiver', 'Before anyone pays'], ['4. Payment', 'The last step']],
      },
    ],
  },
  hafapass: {
    say: 'Tickets online, and a scanner at the door.',
    star: piece('hafapass'),
    hint: `Scan the ticket, then try it again. ${DEMO}`,
    who: ours,
    parts: [
      {
        kind: 'wide', ground: 'dark', demo: true, title: 'The full price, before checkout.', text: 'This ticket is $28 plus a $2.40 fee, so the page says $30.40. Times are Guam times.',
        screens: [{ src: 'p/pass-event', under: '#fff', alt: 'A made-up event page for Night Tide Live, with two kinds of tickets and their prices' }],
      },
      {
        kind: 'why', ground: 'light', title: 'A ticket has to work at the door.',
        rows: [
          ['For guests', 'They check out without an account, and get tickets on their phone.'],
          ['For the door crew', 'Any phone can scan, with no app to install. Set up before the event, it keeps scanning if the Wi-Fi drops.'],
          ['Now', 'It’s open to organizers. Its first events are still ahead.'],
        ],
      },
      {
        kind: 'wide', ground: 'color', demo: true, title: 'Sales and the door in one place.', text: 'Organizers see tickets sold, money in and how many people are inside.',
        screens: [{ src: 'p/pass-host', under: '#f6f9fb', alt: 'An organizer’s page for the made-up event, with 22 of 250 tickets sold' }],
      },
    ],
  },
  'code-school-of-guam': {
    say: 'A school site where visitors run real Python, and the platform where students learn.',
    star: <Grading />,
    hint: `Grade Maya’s work, and see what she sees. ${DEMO}`,
    who: ['The school', 'Also founded by Leon Shimizu'],
    parts: [
      {
        kind: 'wide', ground: 'dark', title: 'Change one number and press Run.', text: 'The school’s homepage has a real Python editor. It runs in the browser.',
        screens: [{ src: 'p/csg-home', under: '#faf3e6', alt: 'Code School of Guam’s homepage: Where Guam learns to code, beside a Python program and its output' }],
      },
      {
        kind: 'why', ground: 'light', title: 'Students know what’s next.',
        rows: [
          ['For students', 'Lessons, exercises and class messages are in one place, with their progress and feedback.'],
          ['For instructors', 'They grade from one queue, and write or dictate feedback.'],
          ['Now', 'The website and the learning platform are both live.'],
        ],
      },
      {
        kind: 'wide', ground: 'color', demo: true, title: 'A student’s day starts here.', text: 'The next lesson is at the top. Work that’s waiting or graded is right below it.',
        screens: [{ src: 'p/csg-student', under: '#faf8f4', alt: 'A made-up student’s Today page, starting with the next lesson' }],
      },
    ],
  },
  hafagpt: {
    big: '10,000+',
    say: 'words in a Chamorro dictionary anyone can search, plus stories and short lessons.',
    star: <TapAWord />,
    hint: 'Tap a word to see what it means. In the app, an AI voice reads it too. HåfaGPT labels this story “Developing material”, because it’s still being checked.',
    who: ours,
    parts: [
      {
        kind: 'why', ground: 'light', title: 'Learners should know where a word comes from.',
        rows: [
          ['The hard part', 'Chamorro spelling can change with the source and the region.'],
          ['What we did', 'Words and lessons carry a label. “Source-backed” means there’s a named reference behind it. “Developing material” means it’s still being checked.'],
          ['Now', 'It’s live. Anyone can open the dictionary and the stories.'],
        ],
      },
      {
        kind: 'wide', ground: 'dark', title: 'A new word every day.', text: 'With its meaning, its label and an AI voice to hear. A native speaker’s review of the voice is still to come.',
        screens: [{ src: 'p/gpt-home', under: '#fdfaf5', alt: 'HåfaGPT’s homepage, with the day’s word: Åmariyu, yellow' }],
      },
      {
        kind: 'wide', ground: 'color', title: 'Look it up by topic.', text: 'This is Greetings & Basics. Words can be searched too.',
        screens: [{ src: 'p/gpt-words', under: '#fffdf9', alt: 'Chamorro greetings and their meanings, from adiós to felis biåhi' }],
      },
    ],
  },
  'hafa-recipes': {
    say: 'Family recipes, dinner plans and one grocery list.',
    star: <Servings />,
    hint: `Change the servings, and the amounts follow. ${DEMO}`,
    who: ours,
    parts: [
      {
        kind: 'why', ground: 'light', title: 'Good recipes end up everywhere.',
        rows: [
          ['The hard part', 'A video, a website, a card in someone’s handwriting, a message in the group chat.'],
          ['What we built', 'An app that keeps them in one library, with a clear view to cook from and timers.'],
          ['Now', 'The iPhone app is out, with a preview on the web.'],
        ],
      },
      {
        kind: 'pair', ground: 'dark', demo: true, title: 'Plan the week. Then shop for it.', text: 'What’s for dinner turns into one list the household shares.',
        screens: [
          { src: 'p/rec-plan', under: '#f7f7f5', says: 'Dinners for the week.', alt: 'A week’s dinner plan in Håfa Recipes, starting with Lemon Herb Salmon' },
          { src: 'p/rec-grocery', under: '#f7f7f5', says: 'What to buy, sorted by recipe.', alt: 'A shared grocery list, sorted by recipe, showing who added each item' },
        ],
      },
      {
        kind: 'list', title: 'Four ways to save one.',
        items: [['A link', 'From a video or a website'], ['Some text', 'Pasted in'], ['A photo', 'Of a card or a screenshot'], ['Your own', 'Typed from scratch']],
      },
    ],
  },
  tracebuddy: {
    say: 'Kids trace a picture onto real paper.',
    star: <FillIn />,
    hint: 'Pick a color and tap the turtle. It’s one of TraceBuddy’s own drawings.',
    who: ours,
    parts: [
      {
        kind: 'why', ground: 'dark', title: 'Real paper and a real pencil.',
        rows: [
          ['On paper', 'The camera lays a picture over the page. It can be moved, faded and locked, so it stays put while a child draws.'],
          ['On screen', 'Kids can trace and color with brushes, crayons and tap-to-fill.'],
          ['Now', 'It’s live on iOS and the web.'],
        ],
      },
      {
        kind: 'pair', ground: 'color', title: 'Trace it, or learn it step by step.', text: 'Two ways to end up with a drawing.',
        screens: [
          { src: 'p/trace-camera-trace', under: '#6b5a4a', says: 'A butterfly over real paper, seen through the camera.', alt: 'TraceBuddy’s camera view, with a butterfly outline over a sheet of paper' },
          { src: 'p/trace-drawing-lesson', under: '#fffdf8', says: 'Each step is read aloud, with the next stroke shown.', alt: 'A drawing lesson for a fish, on step four of six' },
        ],
      },
      {
        kind: 'list', title: 'Nothing to sign up for.',
        items: [['No account', 'And no ads'], ['Camera pictures', 'They stay on the device'], ['No internet', 'Drawing still works']],
      },
    ],
  },
  'hafa-code': {
    say: 'Write code and run it, right in the browser.',
    star: <WebPage />,
    hint: 'Change the words or the color, and the page changes. Your browser is really running it.',
    who: ours,
    parts: [
      {
        kind: 'why', ground: 'dark', title: 'Nothing to install.',
        rows: [
          ['Who it’s for', 'Code School of Guam learners, and anyone who wants to try. It doesn’t need an account.'],
          ['What we built', 'A workspace that runs code in the browser and shows the output and errors beside it.'],
          ['Now', 'It’s live. Projects are saved on the device, with files to create, rename and organize.'],
        ],
      },
      {
        kind: 'wide', ground: 'color', title: 'Press Run and read the answer.', text: 'Here, a sample Python program prints a report on four beaches.',
        screens: [{ src: 'p/code-run', under: '#17130f', alt: 'Hafa Code with a Python program on the left and its output on the right' }],
      },
      { kind: 'names', title: 'Eight ways to write it.', items: ['Ruby', 'Python', 'JavaScript', 'TypeScript', 'Java', 'Go', 'SQL', 'Web pages'] },
    ],
  },
};
