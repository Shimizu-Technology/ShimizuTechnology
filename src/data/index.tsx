import React from 'react';
import {
  Languages,
  Utensils,
  ShoppingCart,
  Plane,
  BookOpen,
  Brain,
  GraduationCap,
  Smartphone,
  Globe2,
  Settings,
  Users,
  Code2,
  Zap,
  Rocket,
  FileText,
  Clock,
  Swords,
  HeartHandshake,
  ShieldCheck,
  Ticket,
  Dumbbell,
  HandHeart,
} from 'lucide-react';
import hafalohaProduct from '../assets/hafaloha-orders-hero.webp';
import payrollWide800 from '../assets/case-studies/payroll-wide-800.webp';
import payrollWide1600 from '../assets/case-studies/payroll-wide-1600.webp';
import payrollFocus560 from '../assets/case-studies/payroll-focus-560.webp';
import payrollFocus1120 from '../assets/case-studies/payroll-focus-1120.webp';
import csgWide800 from '../assets/case-studies/csglearn-wide-800.webp';
import csgWide1600 from '../assets/case-studies/csglearn-wide-1600.webp';
import csgFocus560 from '../assets/case-studies/csglearn-focus-560.webp';
import csgFocus1120 from '../assets/case-studies/csglearn-focus-1120.webp';
import moWide800 from '../assets/case-studies/marianasopen-wide-800.webp';
import moWide1600 from '../assets/case-studies/marianasopen-wide-1600.webp';
import moFocus560 from '../assets/case-studies/marianasopen-focus-560.webp';
import moFocus1120 from '../assets/case-studies/marianasopen-focus-1120.webp';

// Types
export interface Project {
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageStyle?: string;
  gradientBg?: string;
  link?: string;
  caseStudyPath?: string;
  appStoreLink?: string;
  /** Released on the App Store at some point (paused apps keep this but show no link). */
  launchedOnAppStore?: boolean;
  icon: React.ReactNode;
  accentColor: string;
  features: string[];
  tags: string[];
  isFeatured?: boolean;
  selectedOrder?: number;
  /** Product screenshots for a selected case study: a 4:3 product crop and the full 16:10 page. */
  caseImage?: CaseImage;
  /** Extra classes for the small logo tile on /work (e.g. a dark tile for a white logo). */
  logoTileClass?: string;
  status?: ProjectStatus;
}

export type ProjectStatus = "Live" | "Live pilot" | "Live demo" | "Seasonal" | "Prototype" | "In development" | "Private deployment" | "Paused";

export interface CaseImage {
  alt: string;
  demoData?: boolean;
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

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

export interface WorkflowStep {
  icon: React.ReactNode;
  title: string;
  description: string;
}

//
// FEATURED PROJECTS DATA
//
export const projects: Project[] = [
  {
    title: "HafaGPT",
    subtitle: "Chamorro Language Learning",
    description: "AI-powered platform for learning Chamorro, the indigenous language of Guam. Combines modern AI with practical lessons, stories, and study tools.",
    image: "/images/hafagpt-icon.webp",
    imageStyle: "object-contain bg-[#f5f0e6] p-6",
    link: "https://hafagpt.com",
    icon: <Languages className="w-5 h-5" />,
    accentColor: "bg-amber-500",
    features: [
      "AI tutor with 45,000+ knowledge chunks",
      "Interactive flashcards, quizzes, and stories",
      "Built for Guam's language learners"
    ],
    tags: ["AI/ML", "React", "FastAPI"],
    isFeatured: true,
    status: "Live"
  },
  {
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
    title: "CSG Learning Hub",
    subtitle: "Code School Learning Platform",
    description: "The private learning platform behind Code School of Guam: prework, class content, workshops, recordings, grading, progress tracking, and cohort management. A companion mobile app is in development.",
    image: "/images/csg-logo.png",
    caseImage: {
      alt: "CSG Learn sign-in page with an illustrative learning path showing lesson progress, recordings, and course messages",
      focus: { small: csgFocus560, large: csgFocus1120, width: 1120, height: 840 },
      wide: { small: csgWide800, large: csgWide1600, width: 1600, height: 1000 },
    },
    imageStyle: "object-contain bg-slate-950 p-8",
    link: "https://learn.codeschoolofguam.com",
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
    title: "Cornerstone Payroll",
    subtitle: "Guam Payroll, Client Portal & Employee App",
    description: "Guam payroll software, live for Cornerstone Accounting, with a client portal for hours and approvals and an employee app for pay stubs and W-2s, both now rolling out.",
    image: "/images/cornerstone-payroll-cp.svg",
    imageStyle: "object-contain bg-slate-50 p-8",
    caseImage: {
      alt: "Cornerstone Payroll client portal showing a pay-period review with employee count, gross and net pay, and preview controls. Demo data · all names fictional",
      demoData: true,
      focus: { small: payrollFocus560, large: payrollFocus1120, width: 1120, height: 840 },
      wide: { small: payrollWide800, large: payrollWide1600, width: 1600, height: 1000 },
    },
    link: "https://payroll.shimizu-technology.com",
    caseStudyPath: "/work/cornerstone-payroll/",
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
    title: "Golf for Wishes",
    subtitle: "Make-A-Wish Event Platform",
    description: "Registration and event management platform for Make-A-Wish Guam & CNMI, supporting charity events from signup through tournament day.",
    image: "/images/make-a-wish-logo-blue.webp",
    imageStyle: "object-contain bg-[#0057b8]",
    link: "https://golfforwishes.com",
    icon: <HeartHandshake className="w-5 h-5" />,
    accentColor: "bg-blue-600",
    features: [
      "Team registration and payments",
      "Sponsor and raffle management",
      "Admin tools for event-day operations"
    ],
    tags: ["Events", "Stripe", "React"],
    isFeatured: true,
    status: "Seasonal"
  },
  {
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
    caseStudyPath: "/work/marianas-open/",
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
    title: "AIRE Services",
    subtitle: "Live Operations Platform",
    description: "A production operations system for AIRE Services Guam, already used by employees for clock-in/clock-out and daily business workflows.",
    image: "/images/aire-logo.png",
    imageStyle: "object-contain bg-slate-50 p-8",
    link: "https://aire-services-guam.netlify.app",
    icon: <Clock className="w-5 h-5" />,
    accentColor: "bg-cyan-700",
    features: [
      "Employee time clock and attendance",
      "Operations dashboards and approvals",
      "Payroll-oriented summaries and exports"
    ],
    tags: ["Operations", "React", "Rails"],
    status: "Live"
  },
  {
    title: "Hafaloha Orders",
    subtitle: "Online Ordering & VIP",
    description: "Ordering, retail, and VIP platform for Hafaloha, a Guam business, used seasonally for concert sales and fulfillment — including Hafaloha's June 2026 event.",
    image: hafalohaProduct,
    imageStyle: "object-cover",
    link: "https://hafaloha-orders.com",
    caseStudyPath: "/work/hafaloha-orders/",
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
    status: "Seasonal"
  },
  {
    title: "Cornerstone Accounting",
    subtitle: "Tax & Accounting Platform",
    description: "Full-service accounting platform with digital client intake, workflow management, operations checklists, and admin dashboards.",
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
    title: "Three Squares Grill",
    subtitle: "Restaurant & Catering Ordering",
    description: "Ordering platform for Three Squares and B&G Pacific, designed for catering, dine-in/takeout, and repeat restaurant workflows. The project is currently paused.",
    image: "/images/three-squares-grill.svg",
    imageStyle: "object-contain bg-slate-50 p-8",
    link: "https://three-squares-web.netlify.app",
    icon: <Utensils className="w-5 h-5" />,
    accentColor: "bg-emerald-600",
    features: [
      "Catering and bulk ordering flows",
      "Admin dashboard and order management",
      "Built for multi-location restaurant operations"
    ],
    tags: ["Restaurant", "React", "Rails"],
    status: "Paused"
  },
  {
    title: "GIAA Golf Tournament",
    subtitle: "Airport Authority Event",
    description: "Custom registration and admin dashboard for the annual Edward A.P. Muna II Memorial Golf Tournament, built for reuse year after year.",
    image: "/images/giaa-logo-mark.webp",
    imageStyle: "object-contain bg-linear-to-b from-sky-50 to-blue-100 p-6",
    link: "https://giaa-tournament.com",
    icon: <Plane className="w-5 h-5" />,
    accentColor: "bg-blue-600",
    features: [
      "Online registration and payments",
      "Admin event dashboard",
      "Tournament day check-in workflows"
    ],
    tags: ["Events", "Stripe", "React"],
    status: "Seasonal"
  },
  {
    title: "Hafa Recipes",
    subtitle: "AI Recipe Extraction",
    description: "iOS app and web presence using AI to turn cooking videos from TikTok, YouTube, and Instagram into organized recipes.",
    image: "/images/hafa-recipes-icon.webp",
    imageStyle: "object-contain bg-slate-50 p-4",
    link: "https://hafa-recipes.com",
    appStoreLink: "https://apps.apple.com/us/app/h%C3%A5fa-recipes/id6755892896",
    launchedOnAppStore: true,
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
    title: "Household CFO",
    subtitle: "AI Financial Workspace",
    description: "An in-development financial workspace combining household setup, planning tools, deterministic calculations, and an AI assistant. A pilot is starting.",
    gradientBg: "from-emerald-700 via-teal-700 to-slate-900",
    link: "https://householdcfomethod.com",
    icon: <Brain className="w-5 h-5" />,
    accentColor: "bg-emerald-700",
    features: [
      "Authenticated participant and cohort workspaces",
      "Deterministic budget, wealth, runway, and decision tools",
      "AI guidance grounded in each household's saved context"
    ],
    tags: ["FinTech", "AI/ML", "React"],
    isFeatured: true,
    status: "In development"
  },
  {
    title: "Hafa Homes",
    subtitle: "Guam Property Platform",
    description: "A Guam-first real-estate proof of concept its partners used to demonstrate the product to investors and brokerages. The project is currently paused.",
    gradientBg: "from-emerald-800 via-green-800 to-slate-950",
    launchedOnAppStore: true,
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
    title: "TraceBuddy",
    subtitle: "Camera-Assisted Drawing Practice",
    description: "A live mobile-friendly drawing tool created from a real family need, now used by its intended first user to trace references onto paper with a device camera.",
    gradientBg: "from-amber-700 via-orange-700 to-stone-900",
    link: "https://tracebuddy-gu.netlify.app",
    appStoreLink: "https://apps.apple.com/us/app/tracebuddy-gu/id6779658138",
    launchedOnAppStore: true,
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
    title: "JMI Dispatch",
    subtitle: "Field Service Scheduling",
    description: "An in-development dispatch and scheduling workspace for field-service teams. Pilot work is currently paused.",
    gradientBg: "from-blue-900 via-indigo-900 to-slate-950",
    link: "https://jmi-dispatch.netlify.app",
    icon: <Settings className="w-5 h-5" />,
    accentColor: "bg-indigo-700",
    features: [
      "Dispatcher-friendly schedule planning",
      "Recurring and preventive work tracking",
      "Role-based operational dashboards"
    ],
    tags: ["Operations", "React", "Rails"],
    status: "In development"
  },
  {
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
    title: "HafaPass",
    subtitle: "Guam Hospitality Ticketing",
    description: "A Guam-first event and hospitality ticketing platform for event creation, online sales, QR tickets, and attendee check-in, in development for Ambros Inc.'s venue network.",
    gradientBg: "from-violet-800 via-purple-900 to-slate-950",
    icon: <Ticket className="w-5 h-5" />,
    accentColor: "bg-violet-700",
    features: [
      "Event setup and online ticket sales",
      "QR ticket generation and mobile check-in",
      "Venue, organizer, payment, and admin workflows"
    ],
    tags: ["Ticketing", "Payments", "React", "Rails"],
    status: "In development"
  },
  {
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
    title: "Flex and Care",
    subtitle: "Caregiver Guidance Prototype",
    description: "A prototype that helps family caregivers in Guam find practical guidance and local resources, built for a partner conversation. It is not a clinical or medical service.",
    gradientBg: "from-teal-700 via-cyan-800 to-slate-950",
    link: "https://care.shimizu-technology.com",
    icon: <HandHeart className="w-5 h-5" />,
    accentColor: "bg-teal-700",
    features: [
      "Caregiver guidance in plain language",
      "Local resource discovery for Guam",
      "Prototype for partner feedback"
    ],
    tags: ["Caregiving", "Community", "Prototype"],
    status: "Prototype"
  },
  {
    title: "Guahan Grocer",
    subtitle: "Grocery Delivery",
    description: "Guam's local grocery delivery platform connecting shoppers with stores across the island. Paused now, with a stronger relaunch path ahead.",
    image: "/images/guahan-grocer-logo.webp",
    imageStyle: "object-contain bg-[#f5f0e6] p-6",
    launchedOnAppStore: true,
    icon: <ShoppingCart className="w-5 h-5" />,
    accentColor: "bg-green-500",
    features: [
      "Multi-store grocery browsing",
      "Mobile customer and delivery workflows",
      "Built for Guam's local market"
    ],
    tags: ["Mobile", "React Native", "Rails"],
    status: "Paused"
  }
];

export const IN_USE_STATUSES: ProjectStatus[] = ["Live", "Live pilot", "Live demo", "Seasonal", "Private deployment"];
export const IN_PROGRESS_STATUSES: ProjectStatus[] = ["In development", "Prototype"];

export type PortfolioFilter = "in-use" | "all" | "in-progress" | "paused";

export function matchesPortfolioFilter(status: ProjectStatus | undefined, filter: PortfolioFilter): boolean {
  if (filter === "all") return true;
  if (!status) return false;
  if (filter === "in-use") return IN_USE_STATUSES.includes(status);
  if (filter === "in-progress") return IN_PROGRESS_STATUSES.includes(status);
  return status === "Paused";
}

export const portfolioCounts = {
  total: projects.length,
  inUse: projects.filter((project) => project.status && IN_USE_STATUSES.includes(project.status)).length,
  inProgress: projects.filter((project) => project.status && IN_PROGRESS_STATUSES.includes(project.status)).length,
  paused: projects.filter((project) => project.status === "Paused").length,
  appStoreLaunches: projects.filter((project) => project.launchedOnAppStore).length,
};

export const projectGroups = [
  {
    title: "Business Operations & Finance",
    description: "Production systems that help local teams replace spreadsheets, paper workflows, and tools that were never designed for Guam.",
    projects: projects.filter((project) => ["Cornerstone Payroll", "AIRE Services", "Cornerstone Accounting", "Household CFO", "JMI Dispatch"].includes(project.title))
  },
  {
    title: "Commerce, Payments & Ordering",
    description: "Ordering, retail, marketplace, and local commerce applications for businesses, partners, and customers.",
    projects: projects.filter((project) => ["Hafaloha Orders", "Three Squares Grill", "Guahan Grocer", "Hafa Homes"].includes(project.title))
  },
  {
    title: "Events & Sports",
    description: "Registration, operations, and live-event platforms for tournaments, charities, and major community events.",
    projects: projects.filter((project) => ["Marianas Open", "Golf for Wishes", "GIAA Golf Tournament"].includes(project.title))
  },
  {
    title: "AI, Education & Local Culture",
    description: "Learning platforms, language tools, and student-friendly software built for Guam.",
    projects: projects.filter((project) => ["HafaGPT", "Hafa Code", "CSG Learning Hub", "Hafa Recipes", "Hafa Workouts", "TraceBuddy"].includes(project.title))
  },
  {
    title: "Civic, Membership & Community Systems",
    description: "Role-aware engagement, caregiving, ticketing, alumni, and community platforms with clear operational boundaries.",
    projects: projects.filter((project) => ["Civic Engagement & Campaign Operations", "HafaPass", "FD Alumni Hub", "Flex and Care"].includes(project.title))
  }
];


//
// INTERNAL TOOLS DATA
//
export const internalTools: InternalTool[] = [
  {
    title: "Media Tools",
    description: "A searchable workspace that turns videos, recordings, and PDFs into source material you can summarize and question with citations. The iPhone app is in TestFlight; Android is in development.",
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

//
// SERVICES DATA
//
export const services: Service[] = [
  {
    icon: <Globe2 className="w-7 h-7" />,
    title: "Websites & Online Presence",
    description: "Help customers understand your services and take the next step. We build and improve business websites, inquiry forms, and online experiences around what your customers need.",
    iconBg: "bg-green-100",
    iconColor: "text-green-600"
  },
  {
    icon: <Code2 className="w-7 h-7" />,
    title: "Business Software",
    description: "Give your team a clearer way to manage requests, records, approvals, and daily work. We can improve an existing application or build a focused tool around your process.",
    iconBg: "bg-slate-100",
    iconColor: "text-[var(--accent-detail)]"
  },
  {
    icon: <Settings className="w-7 h-7" />,
    title: "Integrations & Automation",
    description: "Connect the tools you already use and reduce repeated entry or manual handoffs. We work through the access and limitations of your current setup before recommending a change.",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600"
  },
  {
    icon: <Smartphone className="w-7 h-7" />,
    title: "Mobile Applications",
    description: "Build useful iPhone and Android experiences for customers or staff. We handle design, development, testing, and release, with maintenance agreed as part of the scope.",
    iconBg: "bg-slate-100",
    iconColor: "text-[var(--accent-detail)]"
  },
  {
    icon: <Brain className="w-7 h-7" />,
    title: "Practical AI",
    description: "Use AI where it helps people find information, process documents or media, and learn. We design around reliable sources, clear controls, and review by the people responsible for the result.",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600"
  }
];

//
// TECH STACK
//
export const techStack = [
  "React", "React Native", "TypeScript", "Ruby on Rails", "FastAPI",
  "Python", "PostgreSQL", "OpenAI", "Gemini", "Stripe",
  "Tailwind CSS", "EasyPost", "Pinecone"
];

//
// WORKFLOW STEPS
//
export const workflowSteps: WorkflowStep[] = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Start with a conversation",
    description: "Tell us what you want to improve in a 20–30-minute call or meeting. We look at your current setup and whether there's a useful next step."
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Agree on a proposal",
    description: "When the next step is clear, you receive a proposal covering the work, price, timing, and how we'll check the result. Any deeper investigation is scoped and agreed separately."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Build or improve",
    description: "After agreement and the initial payment, we configure, connect, or build the solution. You review progress at agreed checkpoints."
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Test and hand over",
    description: "We test the result with your team and show you how to use it. Ongoing support is agreed separately."
  }
];
