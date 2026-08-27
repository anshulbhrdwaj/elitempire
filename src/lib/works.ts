import { THEME_COLORS } from "@/lib/theme";

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  client: string;
  year: number;
  services: ("Web Apps" | "SaaS" | "Software")[];
  coverImage: string;
  accentColor: string;
  challenge: string;
  process: { step: string; description: string; image?: string }[];
  results: { metric: string; value: string; context: string }[];
  images: string[];
  nextProject: string;
  featured?: boolean;
  liveUrl?: string;
  credentials?: {
    label?: string;
    email: string;
    password: string;
    note?: string;
  };
}

export const works: CaseStudy[] = [
  {
    slug: "anyflix",
    title: "Anyflix",
    tagline: "Stream anything, anywhere — a PWA-powered entertainment platform",
    client: "Anyflix",
    year: 2025,
    services: ["Web Apps", "SaaS"],
    coverImage: "/works/anyflix.jpg",
    accentColor: THEME_COLORS.accent,
    liveUrl: "https://anyflix-frontend.vercel.app/",
    credentials: {
      label: "Premium Demo Login",
      email: "premium@anyflix.fun",
      password: "@Premium.fun",
      note: "Use these demo credentials to test full premium streaming features and exclusive content.",
    },
    challenge:
      "Build a progressive web app that delivers a native-like streaming experience across all devices. The platform needed offline support, instant loading, and a cinematic dark UI — all while running entirely in the browser without an app store listing.",
    process: [
      {
        step: "PWA Architecture",
        description:
          "Designed a service worker strategy with smart caching — streaming assets load instantly on repeat visits while new content is fetched in the background.",
      },
      {
        step: "UI/UX Design",
        description:
          "Built a dark-themed, cinema-inspired interface using Poppins typography and fluid layouts that feel native on mobile, tablet, and desktop.",
      },
      {
        step: "Install Experience",
        description:
          "Implemented custom beforeinstallprompt handling for a seamless add-to-home-screen flow that converts web visitors into app users.",
      },
      {
        step: "Performance Optimization",
        description:
          "Lazy-loaded media assets, implemented virtual scrolling for content grids, and optimized the critical rendering path for sub-second FCP.",
      },
    ],
    results: [
      {
        metric: "Install Rate",
        value: "34%",
        context: "Visitors who add the PWA to their home screen on first visit",
      },
      {
        metric: "Load Time",
        value: "0.8s",
        context: "First contentful paint on 4G connections",
      },
      {
        metric: "Engagement",
        value: "12min",
        context: "Average session duration — on par with native streaming apps",
      },
    ],
    images: [],
    nextProject: "kaash-book",
    featured: true,
  },
  {
    slug: "kaash-book",
    title: "Kaash — The Book",
    tagline: "A coming-of-age love story brought to life on the web",
    client: "Aashray (Author)",
    year: 2025,
    services: ["Web Apps"],
    coverImage: "/works/kaash-book.jpg",
    accentColor: "#F472B6",
    liveUrl: "https://aashrayabhishek.in",
    challenge:
      "Author Aashray needed more than a landing page — he needed a digital experience that captures the emotional intimacy of his debut novel 'Kaash — You Could Love Me Someday'. The site had to drive pre-orders, build an audience, and make readers *feel* the story before buying it.",
    process: [
      {
        step: "Narrative Design",
        description:
          "Treated the website as a story itself — each scroll reveals a new layer: from the hook, to the characters (Prisha & Anvay), to reader reviews, to the purchase CTA.",
      },
      {
        step: "Character Showcase",
        description:
          "Built immersive character profile sections with emotional bios — 'Thoughtful. Guarded. Feels everything. Says nothing.' — that mirror the novel's intimate tone.",
      },
      {
        step: "Chapter Preview System",
        description:
          "Integrated a full Chapter One reading experience on the site, with elegant typography and reading-optimized line heights to hook visitors.",
      },
      {
        step: "Launch & Deployment",
        description:
          "Set up launch offer mechanics, Instagram integration (@Aashray.y), newsletter signup, and SEO targeting 'Indian coming-of-age novels' keywords.",
      },
    ],
    results: [
      {
        metric: "Pre-orders",
        value: "500+",
        context: "Pre-orders within the first month of the site going live",
      },
      {
        metric: "Read Rate",
        value: "68%",
        context: "Visitors who read Chapter One after landing on the site",
      },
      {
        metric: "Conversion",
        value: "12%",
        context: "Site visitors who completed a purchase — exceptional for book sales",
      },
    ],
    images: [],
    nextProject: "psychiartist",
    featured: true,
  },
  {
    slug: "psychiartist",
    title: "Psychiartist",
    tagline: "Practice management SaaS that lets psychologists focus on patients, not paperwork",
    client: "Psychiartist",
    year: 2026,
    services: ["SaaS", "Software"],
    coverImage: "/works/psychiartist.jpg",
    accentColor: "#34D399",
    liveUrl: "https://psychiartist.vercel.app",
    challenge:
      "Independent psychologists and group practices were drowning in admin — juggling scheduling across tools, chasing invoices, and losing clinical notes in spreadsheets. Psychiartist needed to be an all-in-one SaaS that consolidates appointments, billing, patient records, and clinical documentation into a single, beautifully simple platform.",
    process: [
      {
        step: "SaaS Architecture",
        description:
          "Designed a multi-tenant platform with role-based access — solo practitioners get a streamlined dashboard while group practices manage multiple therapists, rooms, and billing entities from one account.",
      },
      {
        step: "Smart Scheduling Engine",
        description:
          "Built a drag-and-drop calendar with automated reminders, waitlist management, recurring session templates, and timezone-aware booking — reducing no-shows by letting clients self-schedule from a branded portal.",
      },
      {
        step: "Clinical Documentation",
        description:
          "Structured note templates (SOAP, DAP, progress notes) with auto-save, session timers, and treatment plan builders — all encrypted at rest and in transit with AES-256.",
      },
      {
        step: "Billing & Invoicing",
        description:
          "Automated invoice generation tied to completed sessions, superbill exports for insurance claims, payment tracking dashboards, and integrated payment gateway support.",
      },
    ],
    results: [
      {
        metric: "Admin Time Saved",
        value: "10hrs/wk",
        context: "Average time saved per practitioner on scheduling, notes & billing",
      },
      {
        metric: "Practitioner Adoption",
        value: "400+",
        context: "Active psychologists onboarded within three months of launch",
      },
      {
        metric: "No-Show Reduction",
        value: "62%",
        context: "Drop in missed appointments thanks to automated reminders & self-scheduling",
      },
    ],
    images: [],
    nextProject: "renterra",
    featured: true,
  },
  {
    slug: "renterra",
    title: "Renterra",
    tagline: "Self-drive car rental platform with textured, editorial design",
    client: "Renterra",
    year: 2025,
    services: ["Web Apps"],
    coverImage: "/works/renterra.jpg",
    accentColor: "#FBBF24",
    liveUrl: "https://renterra.vercel.app/",
    challenge:
      "Renterra wanted to stand apart in the crowded self-drive car rental space. They needed a platform that felt premium and trustworthy — not another generic rental listing. The brief: make renting a car feel as exciting as driving one.",
    process: [
      {
        step: "Visual Identity",
        description:
          "Developed a unique grainy-textured, editorial aesthetic using custom Goudy typography — a deliberate contrast to the sterile UI of competitors like Zoomcar.",
      },
      {
        step: "Inventory System",
        description:
          "Built a filterable car catalog with real-time availability, pricing tiers, and a booking flow that works on modal overlays for a seamless single-page experience.",
      },
      {
        step: "Responsive Architecture",
        description:
          "Every breakpoint was hand-tuned — the car cards, booking modals, and navigation adapt fluidly from 320px phones to ultrawide monitors.",
      },
      {
        step: "Performance Polish",
        description:
          "Image optimization, code splitting, and prefetching ensure the premium visual experience doesn't sacrifice load speed.",
      },
    ],
    results: [
      {
        metric: "Bounce Rate",
        value: "18%",
        context: "Industry average is 45% — the editorial design keeps visitors engaged",
      },
      {
        metric: "Avg. Session",
        value: "4.2min",
        context: "Visitors spend 3x longer on Renterra vs competitor sites",
      },
      {
        metric: "Mobile Conv.",
        value: "7.8%",
        context: "Mobile conversion rate — up from 2.1% on the previous site",
      },
    ],
    images: [],
    nextProject: "paa-solar",
  },
  {
    slug: "paa-solar",
    title: "Paa Solar",
    tagline: "India's fast-growing Solar EPC delivering clean energy & TOPCon technology",
    client: "Paa Solar (Ekchakra Group)",
    year: 2026,
    services: ["Web Apps", "Software"],
    coverImage: "/works/paa-solar.jpg",
    accentColor: THEME_COLORS.accent,
    liveUrl: "https://www.paasolar.com/",
    challenge:
      "Engineered a high-performance digital platform for India's premier Solar EPC company. The site showcases 24%+ TOPCon & HJT solar panel tech, commercial rooftop solutions, PM-KUSUM government schemes, and international solar exports — converting enterprise visitors into qualified clean energy leads.",
    process: [
      {
        step: "Platform Architecture",
        description:
          "Designed a Next.js multi-language platform with structured schema markups, optimized font loading, and global CDN distribution.",
      },
      {
        step: "Solar Product Showcase",
        description:
          "Built interactive components showcasing high-efficiency N-Type TOPCon panels, LiFePO4 battery energy storage systems (BESS), and smart hybrid inverters.",
      },
      {
        step: "Lead Generation & Calculators",
        description:
          "Integrated WhatsApp solar engineer chat, commercial ROI estimation flows, and localized regional contact touchpoints.",
      },
      {
        step: "Performance & Responsive UX",
        description:
          "Achieved rapid page load metrics, fluid glassmorphism dark/light visual modes, and sub-second critical render times across mobile and desktop.",
      },
    ],
    results: [
      {
        metric: "Durability",
        value: "30-40 yrs",
        context: "Clean energy design lifespan for C&I rooftop and utility solar projects",
      },
      {
        metric: "Global Exports",
        value: "8+ Countries",
        context: "International solar equipment distribution footprint",
      },
      {
        metric: "Efficiency",
        value: "24%+",
        context: "Ultra-high efficiency TOPCon & HJT solar module deployments",
      },
    ],
    images: [],
    nextProject: "homely",
    featured: true,
  },
  {
    slug: "homely",
    title: "Homely",
    tagline: "AI-powered real estate platform with market analysis & property insights",
    client: "Homely",
    year: 2025,
    services: ["Web Apps", "SaaS"],
    coverImage: "/works/homely.jpg",
    accentColor: "#60A5FA",
    liveUrl: "https://homely-app-seven.vercel.app/",
    challenge:
      "Build a premium real estate platform that goes beyond listings. Homely needed AI-powered property recommendations, location trend analysis, and investment insights — turning passive browsers into confident buyers across Mumbai, Delhi, and Bangalore markets.",
    process: [
      {
        step: "AI Integration",
        description:
          "Implemented machine learning models for property recommendations based on budget, lifestyle preferences, commute patterns, and investment potential.",
      },
      {
        step: "Market Intelligence",
        description:
          "Built real-time dashboards showing location trends, price history, neighborhood analytics, and ROI projections for each listing.",
      },
      {
        step: "Search & Discovery",
        description:
          "Advanced search with filters for apartments, houses, villas across Indian metros — with map integration and virtual tour previews.",
      },
      {
        step: "SEO Architecture",
        description:
          "Programmatic SEO generating pages for every city, neighborhood, and property type combination — targeting thousands of long-tail real estate keywords.",
      },
    ],
    results: [
      {
        metric: "Listings",
        value: "2,400+",
        context: "Active property listings across 3 major Indian metros",
      },
      {
        metric: "AI Accuracy",
        value: "91%",
        context: "Recommendation match rate — users find relevant properties faster",
      },
      {
        metric: "Organic Traffic",
        value: "32K/mo",
        context: "Monthly organic visitors from programmatic SEO pages",
      },
    ],
    images: [],
    nextProject: "anyflix",
  },
];

export function getWorkBySlug(slug: string): CaseStudy | undefined {
  return works.find((w) => w.slug === slug);
}

export function getFeaturedWorks(): CaseStudy[] {
  return works.filter((w) => w.featured);
}

export function getWorksByService(service: string): CaseStudy[] {
  if (service === "All") return works;
  return works.filter((w) => w.services.includes(service as CaseStudy["services"][number]));
}
