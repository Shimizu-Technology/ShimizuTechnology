import React from 'react';
import {
  Languages,
  Utensils,
  ShoppingCart,
  Plane,

  BookOpen,
  GraduationCap,
  Smartphone,
  Globe2,
  Code2,
  FileText,
  Clock,
  Swords,
  ShieldCheck,
  Ticket,
  Dumbbell,
} from 'lucide-react';
import csgWide800 from '../assets/case-studies/csglearn-wide-800.webp';
import csgWide1600 from '../assets/case-studies/csglearn-wide-1600.webp';
import csgFocus560 from '../assets/case-studies/csglearn-focus-560.webp';
import csgFocus1120 from '../assets/case-studies/csglearn-focus-1120.webp';
import moWide800 from '../assets/case-studies/marianasopen-wide-800.webp';
import moWide1600 from '../assets/case-studies/marianasopen-wide-1600.webp';
import moFocus560 from '../assets/case-studies/marianasopen-focus-560.webp';
import moFocus1120 from '../assets/case-studies/marianasopen-focus-1120.webp';

export const GIAA_TOURNAMENT_RECAP_URL = "https://www.guamairport.com/docs/pages/corporate/media-center/monthly-newsletter/giaa-monthly-newsletter-volume-fy26-issue-no-4-2026020907.pdf#page=12";

// Types
export type WorkCategory = 'websites' | 'business-software' | 'events-commerce' | 'our-products';

export interface Project {
  id: string;
  categories: readonly WorkCategory[];
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageStyle?: string;
  gradientBg?: string;
  link?: string;
  projectPath?: string;
  appStoreLink?: string;
  icon: React.ReactNode;
  accentColor: string;
  features: string[];
  tags: string[];
  isFeatured?: boolean;
  selectedOrder?: number;
  /** Product screenshots for a selected project: a 4:3 product crop and the full 16:10 page. */
  caseImage?: CaseImage;
  /** Extra classes for the small logo tile on /work (e.g. a dark tile for a white logo). */
  logoTileClass?: string;
  status?: ProjectStatus;
}

export type ProjectStatus = "Live" | "Live pilot" | "Live demo" | "Seasonal" | "Prototype" | "In development" | "Private deployment" | "Private pilot" | "Paused" | "Past event";

export interface CaseImage {
  alt: string;
  focus: { small: string; large: string; width: number; height: number };
  wide: { small: string; large: string; width: number; height: number };
}

export interface InternalTool {
  title: string;
  description: string;
  link?: string;
  image?: string;
  icon: React.ReactNode;
  accentColor: string;
  features: string[];
  tags: string[];
}

//
// FEATURED PROJECTS DATA
//
export const projects: Project[] = [
  {
    id: "hafagpt",
    projectPath: "/work/hafagpt/",
    categories: ['our-products'],
    title: "HåfaGPT",
    subtitle: "Chamorro Language Learning",
    description: "AI-powered platform for learning Chamorro, the indigenous language of Guam. Combines modern AI with practical lessons, stories, and study tools.",
    image: "/images/hafagpt-icon.webp",
    imageStyle: "object-contain bg-[#f5f0e6] p-6",
    link: "https://hafagpt.com",
    icon: <Languages className="w-5 h-5" />,
    accentColor: "bg-amber-500",
    features: [
      "AI tutor for Chamorro practice",
      "Interactive flashcards, quizzes, and stories",
      "Built for Guam's language learners"
    ],
    tags: ["AI/ML", "React", "FastAPI"],
    isFeatured: true,
    status: "Live"
  },
  {
    id: "hafa-code",
    projectPath: "/work/hafa-code/",
    categories: ['our-products'],
    title: "Hafa Code",
    subtitle: "Browser Coding Playground",
    description: "A browser-based coding workspace for Code School of Guam students, alumni, and anyone practicing without a local setup.",
    image: "/images/hafa-code-logo.webp",
    imageStyle: "object-contain bg-[#f8efe0] p-6",
    link: "https://code.shimizu-technology.com",
    icon: <Code2 className="w-5 h-5" />,
    accentColor: "bg-sky-600",
    features: [
      "Ruby, JavaScript, Python, and web projects in-browser",
      "Private local projects with optional cloud sync",
      "Share links and checkpoints for students"
    ],
    tags: ["Education", "TypeScript", "WASM"],
    isFeatured: true,
    status: "Live"
  },
  {
    id: "code-school-of-guam",
    projectPath: "/work/code-school-of-guam/",
    categories: ['websites', 'our-products', 'business-software'],
    title: "Code School of Guam",
    subtitle: "School Website & CSG Learn",
    description: "A public coding school website with a Python playground and a learning platform for students and instructors.",
    image: "/images/csg-logo.png",
    caseImage: {
      alt: "CSG Learn sign-in page with an illustrative learning path showing lesson progress, recordings, and course messages",
      focus: { small: csgFocus560, large: csgFocus1120, width: 1120, height: 840 },
      wide: { small: csgWide800, large: csgWide1600, width: 1600, height: 1000 },
    },
    imageStyle: "object-contain bg-slate-950 p-8",
    icon: <GraduationCap className="w-5 h-5" />,
    accentColor: "bg-red-600",
    features: [
      "Lessons, exercises, recordings, and workshops",
      "Student progress and instructor workflows",
      "Real production platform powering the school"
    ],
    tags: ["Education", "React", "Rails"],
    isFeatured: true,
    selectedOrder: 3,
    status: "Live"
  },
  {
    id: "cornerstone-payroll",
    categories: ['business-software'],
    title: "Cornerstone Payroll",
    subtitle: "Guam Payroll, Client Portal & Employee App",
    description: "Guam payroll software, live for Cornerstone Accounting, with a client portal for hours and approvals and an employee app for pay stubs and W-2s, both now rolling out.",
    image: "/images/cornerstone-payroll-cp.svg",
    imageStyle: "object-contain bg-slate-50 p-8",
    projectPath: "/work/cornerstone-payroll/",
    icon: <BookOpen className="w-5 h-5" />,
    accentColor: "bg-amber-700",
    features: [
      "Guam and federal taxes, checks, pay stubs, and year-end filing preparation",
      "Client portal for hours and file imports, payroll approvals, and employee management",
      "Employer-branded app for pay stubs, W-2s, and paperless delivery"
    ],
    tags: ["Payroll", "React", "Rails"],
    isFeatured: true,
    selectedOrder: 2,
    status: "Live"
  },
  {
    id: "civic-engagement",
    categories: ['business-software'],
    title: "Civic Engagement & Campaign Operations",
    subtitle: "Private Organizational Operations",
    description: "A family of separately deployed, role-based outreach and field-operations systems used by political organizations in Guam — presented without party or candidate branding.",
    gradientBg: "from-slate-900 via-indigo-950 to-blue-950",
    icon: <ShieldCheck className="w-5 h-5" />,
    accentColor: "bg-indigo-700",
    features: [
      "Contact, household, and public voter-file workflows",
      "Governed outreach, assignments, follow-up, and reporting",
      "Role-based access, audit trails, and election-day operations"
    ],
    tags: ["Civic Tech", "Operations", "Rails", "React"],
    isFeatured: true,
    status: "Private deployment"
  },
  {
    id: "marianas-open",
    categories: ['websites', 'events-commerce'],
    title: "Marianas Open",
    subtitle: "International BJJ Tournament Platform",
    description: "Live multilingual platform for the Marianas Open, serving competitors and fans across Guam, Korea, Japan, and beyond.",
    image: "/images/mo-logo-white.png",
    imageStyle: "object-contain bg-slate-900 p-6",
    logoTileClass: "border-slate-900 bg-slate-900",
    caseImage: {
      alt: "Marianas Open event pages on desktop and phone, showing the Guam Marianas Open 2026 championship and registration",
      focus: { small: moFocus560, large: moFocus1120, width: 1120, height: 840 },
      wide: { small: moWide800, large: moWide1600, width: 1600, height: 1000 },
    },
    link: "https://marianasopen.com",
    projectPath: "/work/marianas-open/",
    icon: <Swords className="w-5 h-5" />,
    accentColor: "bg-red-600",
    features: [
      "Multi-country event calendar and scheduling",
      "Competitor profiles and rankings",
      "Live stream integration and event results"
    ],
    tags: ["Sports", "React", "Rails"],
    isFeatured: true,
    selectedOrder: 4,
    status: "Live"
  },
  {
    id: "aire-services",
    categories: ['websites', 'business-software'],
    title: "AIRE Services",
    subtitle: "Aviation Website & Staff Timekeeping",
    description: "An aviation website for visitors and staff timekeeping for AIRE’s team.",
    image: "/images/aire-logo.png",
    projectPath: "/work/aire-services/",
    imageStyle: "object-contain bg-slate-50 p-8",
    icon: <Clock className="w-5 h-5" />,
    accentColor: "bg-cyan-700",
    features: [
      "Employee time clock and attendance",
      "Operations dashboards and approvals",
      "Payroll-oriented summaries and exports"
    ],
    tags: ["Operations", "React", "Rails"],
    status: "Private deployment"
  },
  {
    id: "hafaloha-orders",
    categories: ['events-commerce'],
    title: "Hafaloha Orders",
    subtitle: "Online Ordering & VIP",
    description: "Ordering and fulfillment software for Guam brand Hafaloha, used for VIP ordering and pickup at two 2025 concerts.",
    imageStyle: "object-cover",
    projectPath: "/work/hafaloha-orders/",
    icon: <ShoppingCart className="w-5 h-5" />,
    accentColor: "bg-cyan-500",
    features: [
      "Online ordering and concert VIP fulfillment",
      "EasyPost shipping with labels and customs",
      "Real-time order tracking and admin dashboard"
    ],
    tags: ["E-commerce", "React", "Rails"],
    isFeatured: true,
    selectedOrder: 1,
    status: "Past event"
  },
  {
    id: "cornerstone-accounting",
    categories: ['websites', 'business-software'],
    title: "Cornerstone Accounting",
    subtitle: "Tax & Accounting Platform",
    description: "Cornerstone Accounting uses digital client intake, document workflows, and operations checklists for its tax and accounting work.",
    image: "/images/cornerstone-logo.webp",
    imageStyle: "object-contain bg-[#f5f0e6] p-6",
    link: "https://cornerstone-accounting.tax",
    icon: <BookOpen className="w-5 h-5" />,
    accentColor: "bg-amber-700",
    features: [
      "Digital client intake and document workflows",
      "Workflow, status, and operations dashboards",
      "Time tracking and recurring task systems"
    ],
    tags: ["Business", "React", "Rails"],
    status: "Live"
  },
  {
    id: "giaa-golf-tournament",
    projectPath: "/work/giaa-golf-tournament/",
    categories: ['events-commerce'],
    title: "GIAA Golf Tournament",
    subtitle: "Airport Authority Event",
    description: "Custom registration and admin dashboard for the annual Edward A.P. Muna II Memorial Golf Tournament, built for reuse year after year.",
    image: "/images/giaa-logo-mark.webp",
    imageStyle: "object-contain bg-linear-to-b from-sky-50 to-blue-100 p-6",
    icon: <Plane className="w-5 h-5" />,
    accentColor: "bg-blue-600",
    features: [
      "Online registration and payments",
      "Admin event dashboard",
      "Tournament day check-in workflows"
    ],
    tags: ["Events", "Stripe", "React"],
    status: "Past event"
  },
  {
    id: "hafa-recipes",
    projectPath: "/work/hafa-recipes/",
    categories: ['our-products'],
    title: "Hafa Recipes",
    subtitle: "AI Recipe Extraction",
    description: "iOS app and web presence using AI to turn cooking videos from TikTok, YouTube, and Instagram into organized recipes.",
    image: "/images/hafa-recipes-icon.webp",
    imageStyle: "object-contain bg-slate-50 p-4",
    link: "https://hafa-recipes.com",
    appStoreLink: "https://apps.apple.com/us/app/h%C3%A5fa-recipes/id6755892896",
    icon: <Utensils className="w-5 h-5" />,
    accentColor: "bg-orange-500",
    features: [
      "Video-to-recipe AI extraction",
      "Photo OCR for handwritten recipes",
      "Available on the iOS App Store"
    ],
    tags: ["iOS", "React Native", "AI/ML"],
    status: "Live"
  },
  {
    id: "hafa-homes",
    categories: ['our-products'],
    title: "Hafa Homes",
    subtitle: "Guam Property Platform",
    description: "A Guam-first real-estate proof of concept its partners used to demonstrate the product to investors and brokerages. The project is currently paused.",
    gradientBg: "from-emerald-800 via-green-800 to-slate-950",
    icon: <Globe2 className="w-5 h-5" />,
    accentColor: "bg-emerald-800",
    features: [
      "Property and neighborhood discovery",
      "Investor- and brokerage-ready product demo",
      "Designed around Guam's housing market"
    ],
    tags: ["Real Estate", "React", "Rails"],
    status: "Paused"
  },
  {
    id: "tracebuddy",
    projectPath: "/work/tracebuddy/",
    categories: ['our-products'],
    title: "TraceBuddy",
    subtitle: "Camera-Assisted Drawing Practice",
    description: "A live mobile-friendly drawing tool created from a real family need, now used by its intended first user to trace references onto paper with a device camera.",
    gradientBg: "from-amber-700 via-orange-700 to-stone-900",
    link: "https://tracebuddy-gu.netlify.app",
    appStoreLink: "https://apps.apple.com/us/app/tracebuddy-gu/id6779658138",
    icon: <Smartphone className="w-5 h-5" />,
    accentColor: "bg-orange-600",
    features: [
      "Live camera reference overlays",
      "Touch-friendly alignment controls",
      "Works without accounts or complex setup"
    ],
    tags: ["Creative", "Mobile Web", "React"],
    status: "Live"
  },
  {
    id: "fd-alumni-hub",
    categories: ['websites', 'events-commerce'],
    title: "FD Alumni Hub",
    subtitle: "Alumni Tournament & Community Hub",
    description: "A central alumni basketball hub for schedules, standings, watch and ticket links, news, sponsors, and future community engagement workflows.",
    gradientBg: "from-red-950 via-rose-950 to-slate-950",
    icon: <GraduationCap className="w-5 h-5" />,
    accentColor: "bg-red-800",
    features: [
      "Schedule, standings, news, and sponsor content",
      "Partner ticketing, streaming, and coverage links",
      "Expandable alumni and community foundation"
    ],
    tags: ["Alumni", "Community", "React", "Rails"],
    status: "In development"
  },
  {
    id: "hafapass",
    projectPath: "/work/hafapass/",
    categories: ['events-commerce', 'our-products'],
    title: "HafaPass",
    subtitle: "Guam Hospitality Ticketing",
    description: "Organizers can set up events, sell tickets online, and scan tickets at the door.",
    link: "https://hafapass.shimizu-technology.com/",
    gradientBg: "from-violet-800 via-purple-900 to-slate-950",
    icon: <Ticket className="w-5 h-5" />,
    accentColor: "bg-violet-700",
    features: [
      "Event setup and online ticket sales",
      "QR ticket generation and mobile check-in",
      "Venue, organizer, payment, and admin workflows"
    ],
    tags: ["Ticketing", "Payments", "React", "Rails"],
    status: "Live"
  },
  {
    id: "hafa-workouts",
    categories: ['our-products'],
    title: "Hafa Workouts",
    subtitle: "Workout Plans & Guided Sessions",
    description: "A companion to Håfa Recipes that turns workout sources into plans, guided sessions, and workout history.",
    gradientBg: "from-orange-700 via-rose-800 to-slate-950",
    link: "/hafa-workouts",
    icon: <Dumbbell className="w-5 h-5" />,
    accentColor: "bg-orange-700",
    features: [
      "Workout plans from saved sources",
      "Guided workout sessions",
      "Workout history"
    ],
    tags: ["iOS", "Fitness", "Companion app"],
    status: "In development"
  },
  {
    id: "guahan-grocer",
    categories: ['events-commerce', 'our-products'],
    title: "Guahan Grocer",
    subtitle: "Grocery Delivery",
    description: "Guam's local grocery delivery platform connecting shoppers with stores across the island. The project is currently paused.",
    image: "/images/guahan-grocer-logo.webp",
    imageStyle: "object-contain bg-[#f5f0e6] p-6",
    icon: <ShoppingCart className="w-5 h-5" />,
    accentColor: "bg-green-500",
    features: [
      "Multi-store grocery browsing",
      "Mobile customer and delivery workflows",
      "Built for Guam's local market"
    ],
    tags: ["Mobile", "React Native", "Rails"],
    status: "Paused"
  },
  {
    id: "hafagolf",
    projectPath: "/work/hafagolf/",
    categories: ['events-commerce', 'our-products'],
    title: "HafaGolf",
    subtitle: "Tournament Registration & Operations",
    description: "Charity, memorial, and alumni golf committees run registration, sponsors, check-in, and raffles in one place.",
    link: "https://golf.shimizu-technology.com/",
    icon: <Ticket className="w-5 h-5" />,
    accentColor: "bg-emerald-700",
    features: ["Registration", "Sponsor portal", "Check-in and raffles"],
    tags: ["Events", "Registration"],
    status: "Live"
  }
];

export const IN_USE_STATUSES: ProjectStatus[] = ["Live", "Live pilot", "Live demo", "Seasonal", "Private deployment", "Private pilot"];
const IN_PROGRESS_STATUSES: ProjectStatus[] = ["In development", "Prototype"];

export const portfolioCounts = {
  total: projects.length,
  inUse: projects.filter((project) => project.status && IN_USE_STATUSES.includes(project.status)).length,
  inProgress: projects.filter((project) => project.status && IN_PROGRESS_STATUSES.includes(project.status)).length,
  paused: projects.filter((project) => project.status === "Paused").length,
};

//
// INTERNAL TOOLS DATA
//
export const internalTools: InternalTool[] = [
  {
    title: "Media Tools",
    description: "A searchable workspace that turns videos, recordings, and PDFs into source material you can summarize and question with citations. The iPhone app is in TestFlight.",
    link: "https://media.shimizu-technology.com",
    icon: <FileText className="w-5 h-5" />,
    accentColor: "bg-rose-500",
    features: [
      "Video transcripts and audio transcription",
      "Searchable library for recordings and PDFs",
      "AI summaries and answers linked to source timestamps or pages"
    ],
    tags: ["AI/ML", "Go", "React"]
  },
  {
    title: "Hafa Remote",
    description: "A calm native iPhone remote for compatible smart TVs, now in private testing. App Store submission is in preparation.",
    link: "/hafa-remote",
    icon: <Smartphone className="w-5 h-5" />,
    accentColor: "bg-cyan-700",
    features: [
      "Local-network TV discovery and pairing",
      "Saved TVs and everyday controls",
      "No account, ads, or subscription"
    ],
    tags: ["iOS", "SwiftUI", "Private testing"]
  },
  {
    title: "Hafa Timezones",
    description: "Instantly convert times across multiple time zones and find overlapping business hours for meetings with teams around the world.",
    link: "https://hafa-timezones.com",
    icon: <Clock className="w-5 h-5" />,
    accentColor: "bg-purple-500",
    features: [
      "Multi-timezone conversion",
      "Meeting time finder",
      "Shareable URL state"
    ],
    tags: ["React", "TypeScript", "Luxon"]
  }
];
