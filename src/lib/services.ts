import { THEME_COLORS } from "@/lib/theme";

export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  targetKeyword: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  heroBadge: string;
  description: string;
  timeframe: string;
  pricingGuidance: string;
  tags: string[];
  capabilities: {
    title: string;
    description: string;
    icon?: string;
  }[];
  architecturePoints: {
    heading: string;
    details: string;
  }[];
  deliverables: string[];
  techStack: {
    category: string;
    technologies: string[];
  }[];
  relatedWorkSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Custom Web Development",
    targetKeyword: "web development agency",
    tagline: "High-performance web applications engineered for speed, conversion, and global scale",
    metaTitle: "Web Development Agency — Custom Web Apps & Digital Products | Elitempire",
    metaDescription: "Hire Elitempire, a boutique web development agency building high-performance web applications, headless frontends, and custom software in Next.js & React.",
    heroBadge: "Performance-First Web Engineering",
    description: "We engineer high-performance web applications, responsive digital platforms, and custom software systems from scratch. No clunky WordPress templates or cookie-cutter builders — every interface is custom-crafted in modern TypeScript, React, and Next.js for sub-second load times and seamless user engagement.",
    timeframe: "4–10 weeks",
    pricingGuidance: "Sprint-based or fixed-scope milestones from $3,500",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Performance Optimization"],
    capabilities: [
      {
        title: "Full-Stack Custom Engineering",
        description: "End-to-end frontend and backend development with type safety, clean separation of concerns, and resilient modular architecture."
      },
      {
        title: "Sub-Second Core Web Vitals",
        description: "Targeting 95+ Google Lighthouse scores across LCP, INP, and CLS through asset optimization, edge caching, and server-side rendering."
      },
      {
        title: "Headless CMS & Dynamic APIs",
        description: "Seamless integration with headless CMSs (Sanity, Strapi, Contentful) and REST/GraphQL backend services."
      },
      {
        title: "Responsive & Accessible UI",
        description: "Pixel-perfect mobile, tablet, and desktop viewports adhering to WCAG 2.1 AA accessibility guidelines."
      }
    ],
    architecturePoints: [
      {
        heading: "Hybrid Rendering (SSR + ISR + Static)",
        details: "We leverage Next.js App Router and Astro hybrid output to pre-render static content while streaming dynamic data at the edge."
      },
      {
        heading: "Zero-Layout Shift Asset Pipeline",
        details: "Modern image formats (WebP/AVIF), font subsetting, CSS variable isolation, and hardware-accelerated animations ensure zero jank."
      },
      {
        heading: "Production-Grade CI/CD",
        details: "Automated GitHub Actions workflows with linting, unit testing, automated preview deployments, and zero-downtime production rollouts."
      }
    ],
    deliverables: [
      "Custom UI/UX component library & design tokens",
      "Full-stack TypeScript codebase with 100% type coverage",
      "API integrations & database connection pooling",
      "Automated Vercel / AWS cloud deployment pipeline",
      "Full documentation & 30 days of post-launch warranty"
    ],
    techStack: [
      { category: "Frontend", technologies: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS v4", "Framer Motion"] },
      { category: "Backend", technologies: ["Node.js", "Next.js Route Handlers", "PostgreSQL", "Supabase", "Prisma"] },
      { category: "Infrastructure", technologies: ["Vercel Edge", "AWS S3", "Cloudflare CDN", "GitHub Actions"] }
    ],
    relatedWorkSlugs: ["paasolar", "anyflix", "homely"],
    faqs: [
      {
        question: "How long does a typical custom web development project take?",
        answer: "A standard production web application or business platform typically takes 4 to 10 weeks depending on scope, database complexity, and API integrations. We ship in bi-weekly sprint cycles with working previews."
      },
      {
        question: "Do you build on templates or from scratch?",
        answer: "Every project at Elitempire is built from scratch. We write bespoke code tailored to your exact business requirements, branding guidelines, and scalability goals."
      },
      {
        question: "Who owns the intellectual property and code?",
        answer: "You do. 100% of the source code, design assets, database schemas, and deployment configurations belong entirely to you upon milestone completion."
      }
    ]
  },
  {
    slug: "custom-web-application-development",
    number: "02",
    title: "Custom Web Application Development",
    targetKeyword: "custom web application development company",
    tagline: "Bespoke web applications, interactive portals, and software systems engineered to solve complex operational challenges",
    metaTitle: "Custom Web Application Development Company | Elitempire",
    metaDescription: "Looking for a custom web application development company? Elitempire builds robust, scalable web apps, client portals, and cloud platforms.",
    heroBadge: "Enterprise Web Applications",
    description: "We architect and develop robust custom web applications that streamline complex business workflows, manage heavy user concurrency, and process mission-critical data. From proprietary client portals to internal operations suites, we translate intricate business logic into intuitive, high-speed digital software.",
    timeframe: "6–14 weeks",
    pricingGuidance: "Fixed milestone scopes from $5,000",
    tags: ["Web Apps", "PostgreSQL", "Next.js", "Cloud APIs", "Role-Based Auth", "Real-Time Data"],
    capabilities: [
      {
        title: "Complex Business Logic Engines",
        description: "Transforming manual spreadsheets and offline workflows into structured, automated web software."
      },
      {
        title: "Role-Based Access Control (RBAC)",
        description: "Granular permission hierarchies, multi-role authentication (Admins, Managers, Clients, Guests), and session security."
      },
      {
        title: "Real-Time WebSockets & Telemetry",
        description: "Live notifications, real-time collaboration dashboards, status feeds, and instant data synchronization."
      },
      {
        title: "Automated Third-Party Integrations",
        description: "Bi-directional sync with CRMs, ERPs, payment gateways (Stripe, Razorpay, PayPal), DocuSign, and communications APIs."
      }
    ],
    architecturePoints: [
      {
        heading: "Relational Database Design with Zero Data Loss",
        details: "Normalized PostgreSQL schemas with foreign-key constraints, ACID transactions, automated backups, and indexed querying."
      },
      {
        heading: "Stateless Micro-Services & Edge Functions",
        details: "Serverless backend architecture that auto-scales from 10 to 100,000 concurrent requests without server management overhead."
      },
      {
        heading: "Comprehensive Security & Encrypted Data Storage",
        details: "AES-256 database encryption at rest, TLS 1.3 in transit, CSRF protection, and rate-limited API endpoints."
      }
    ],
    deliverables: [
      "Custom web application with responsive UI/UX",
      "Secure authentication & authorization system",
      "Database schema & automated migration scripts",
      "Interactive analytics & admin management console",
      "End-to-end API documentation & handoff walkthrough"
    ],
    techStack: [
      { category: "Frontend", technologies: ["React", "Next.js App Router", "TypeScript", "TanStack Query", "Tailwind CSS"] },
      { category: "Backend & Database", technologies: ["PostgreSQL", "Supabase", "Node.js", "Redis", "Prisma ORM"] },
      { category: "Security & Auth", technologies: ["NextAuth", "Supabase Auth", "JWT", "Bcrypt", "Stripe API"] }
    ],
    relatedWorkSlugs: ["renterra", "psychiartist", "homely"],
    faqs: [
      {
        question: "What differentiates a custom web app from a standard website?",
        answer: "A web application involves dynamic user authentication, database CRUD operations, business logic automation, user state management, and real-time computation, whereas a website is primarily informational."
      },
      {
        question: "Can you migrate our existing legacy system to a modern web application?",
        answer: "Yes. We specialize in legacy refactoring, database migrations, and rebuilding outdated desktop/PHP software into fast, modern Next.js cloud applications with zero data loss."
      }
    ]
  },
  {
    slug: "saas-development",
    number: "03",
    title: "SaaS Platform Development",
    targetKeyword: "saas development company",
    tagline: "Turn your software product idea into a scalable, revenue-generating multi-tenant SaaS platform",
    metaTitle: "SaaS Development Company — Multi-Tenant Cloud Platforms | Elitempire",
    metaDescription: "Premier SaaS development company. We build multi-tenant SaaS platforms, Stripe subscription billing, tenant isolation, and scalable cloud backends.",
    heroBadge: "Scalable Multi-Tenant Architecture",
    description: "We build commercial Software-as-a-Service (SaaS) products engineered for recurring revenue and exponential user growth. From multi-tenant data isolation and self-serve onboarding to automated Stripe subscription billing and usage metering, we handle the entire software engineering lifecycle.",
    timeframe: "8–16 weeks",
    pricingGuidance: "Complete SaaS MVP builds from $6,000",
    tags: ["SaaS", "Multi-Tenant", "Stripe Billing", "PostgreSQL", "Next.js", "Subscription Systems"],
    capabilities: [
      {
        title: "Multi-Tenant Architecture",
        description: "Shared or isolated tenant databases with row-level security (RLS), custom subdomains, and workspace-level permissions."
      },
      {
        title: "Automated Subscription & Invoicing",
        description: "Tiered billing, usage-based metering, free trials, coupon management, and automated dunning via Stripe Billing."
      },
      {
        title: "Self-Serve User Onboarding",
        description: "Frictionless signup flows, email verification, interactive product walkthroughs, and automated workspace provisioning."
      },
      {
        title: "Superadmin & Tenant Analytics",
        description: "Comprehensive admin control centers to monitor MRR, churn, active workspaces, usage metrics, and audit logs."
      }
    ],
    architecturePoints: [
      {
        heading: "Row-Level Security (RLS) & Tenant Isolation",
        details: "Database-enforced isolation ensuring zero data cross-contamination between different company accounts."
      },
      {
        heading: "Stripe Webhook Event Pipeline",
        details: "Idempotent event processing for invoice creation, payment failures, subscription upgrades, and automatic grace periods."
      },
      {
        heading: "High-Concurrency Caching with Redis",
        details: "In-memory caching for frequently read tenant configurations, session tokens, and usage rate limits."
      }
    ],
    deliverables: [
      "Production-ready multi-tenant SaaS web application",
      "Stripe customer portal & automated billing workflow",
      "Admin telemetry dashboard with MRR & usage metrics",
      "Transactional email workflows (Resend / SendGrid)",
      "Automated database backup & recovery configuration"
    ],
    techStack: [
      { category: "Frontend", technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Lucide Icons"] },
      { category: "Backend & Database", technologies: ["Supabase PostgreSQL", "Prisma", "Node.js", "Redis"] },
      { category: "Billing & Comms", technologies: ["Stripe Billing", "Resend", "Webhooks", "PostHog Analytics"] }
    ],
    relatedWorkSlugs: ["psychiartist", "renterra", "anyflix"],
    faqs: [
      {
        question: "How do you handle multi-tenancy and data security in SaaS?",
        answer: "We use database-level Row-Level Security (RLS) in PostgreSQL combined with workspace UUID validation on every API route, guaranteeing that tenants can never access another organization's records."
      },
      {
        question: "Can we support both monthly and annual billing with multiple tiers?",
        answer: "Yes. We configure complete Stripe Billing matrices with monthly/annual toggle switches, tier upgrades/downgrades with automatic proration, and custom enterprise plan setups."
      }
    ]
  },
  {
    slug: "mvp-development",
    number: "04",
    title: "Fast-Track MVP Development",
    targetKeyword: "mvp development company",
    tagline: "Launch your startup MVP in 4 to 8 weeks without compromising code quality or scalability",
    metaTitle: "MVP Development Company for Startups | Elitempire",
    metaDescription: "Launch your minimum viable product fast. Elitempire is an MVP development company helping founders design, build, and deploy investor-ready MVPs in 4-8 weeks.",
    heroBadge: "4–8 Week Rapid Delivery",
    description: "We help early-stage founders, entrepreneurs, and innovation teams validate market demand by engineering polished, high-performing Minimum Viable Products (MVPs). You work directly with senior architects who prioritize core value features, eliminate technical bloat, and deliver an investor-ready software asset.",
    timeframe: "4–8 weeks",
    pricingGuidance: "Fixed MVP packages from $3,500 to $7,500",
    tags: ["Startup MVP", "Rapid Build", "Next.js", "Supabase", "Figma-to-Product", "Lean Development"],
    capabilities: [
      {
        title: "Lean Feature Scoping",
        description: "We ruthlessly prioritize the 20% of features that drive 80% of user value to get your product into market immediately."
      },
      {
        title: "Investor-Grade UI/UX Design",
        description: "High-end product design that establishes instant credibility with users, early adopters, and venture capitalists."
      },
      {
        title: "Scalable Foundation",
        description: "Built on clean TypeScript and modular architectures so your post-launch traction doesn't require a complete rewrite."
      },
      {
        title: "Pre-Built Authentication & Payments",
        description: "Rapid integration of turn-key auth, payment collection, and database workflows to minimize time-to-market."
      }
    ],
    architecturePoints: [
      {
        heading: "Production Ready from Day 1",
        details: "We build MVPs on the exact same modern tech stack used by scale-ups (Next.js, TypeScript, PostgreSQL), ensuring a seamless roadmap to v2.0."
      },
      {
        heading: "Direct Senior Engineer Access",
        details: "Zero account managers or junior middlemen. You collaborate directly with Anshul (Architect) and Ria (Product Designer)."
      }
    ],
    deliverables: [
      "Figma interactive prototype & design system",
      "Full-stack MVP web application deployed to live domain",
      "Database schema & core user management",
      "Payment gateway integration (Stripe / Razorpay)",
      "Analytics tracking & user feedback mechanisms"
    ],
    techStack: [
      { category: "Frontend", technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { category: "Backend", technologies: ["Supabase", "PostgreSQL", "Node.js"] },
      { category: "Deployment", technologies: ["Vercel", "GitHub", "Custom Domain SSL"] }
    ],
    relatedWorkSlugs: ["anyflix", "renterra", "homely"],
    faqs: [
      {
        question: "How fast can we actually launch our MVP?",
        answer: "Our lean MVP sprints typically ship a fully functional, publicly accessible web application in 4 to 8 weeks, with intermediate working demos delivered every 14 days."
      },
      {
        question: "Will we need to rewrite the code if we raise funding or scale?",
        answer: "No. We write modular, strictly-typed TypeScript and standard PostgreSQL schemas that scale smoothly to hundreds of thousands of users without throwaway throwaway code."
      }
    ]
  },
  {
    slug: "nextjs-development",
    number: "05",
    title: "Next.js Development Agency",
    targetKeyword: "nextjs development agency",
    tagline: "Harness the power of React Server Components, Edge Rendering, and Next.js 15 App Router",
    metaTitle: "Next.js Development Agency — App Router & Server Components | Elitempire",
    metaDescription: "Expert Next.js development agency. We engineer blazing-fast Next.js 15 web applications, Server Components, SEO optimization, and Edge deployment.",
    heroBadge: "Next.js 15 & React 19 Specialists",
    description: "We are specialized Next.js engineers architecting production applications with Next.js App Router, React Server Components (RSC), Server Actions, and Edge Middleware. We leverage Next.js to combine unparalleled SEO indexability with dynamic application performance.",
    timeframe: "4–10 weeks",
    pricingGuidance: "Sprint rates from $3,500",
    tags: ["Next.js 15", "React Server Components", "Server Actions", "Vercel Edge", "SEO Architecture"],
    capabilities: [
      {
        title: "React Server Components (RSC)",
        description: "Zero-bundle-size server components that execute directly on the server for instant initial page loads."
      },
      {
        title: "Incremental Static Regeneration (ISR)",
        description: "Update static pages in the background as database content changes without rebuilding your entire site."
      },
      {
        title: "Edge Middleware & Auth Routing",
        description: "Execute authentication checks, geo-routing, and redirects in single-digit milliseconds at the edge."
      },
      {
        title: "Next.js Migration & Performance Audits",
        description: "Upgrading legacy React SPAs (Create React App, Webpack) or older Next.js Pages Router apps to modern App Router."
      }
    ],
    architecturePoints: [
      {
        heading: "Streaming SSR with Suspense",
        details: "Instant layout rendering with skeleton fallbacks while asynchronous server components stream in real time."
      },
      {
        heading: "Type-Safe Server Actions",
        details: "Direct server-side data mutations with end-to-end Zod schema validation and optimistic UI updates."
      }
    ],
    deliverables: [
      "Modern Next.js 15 App Router codebase",
      "RSC & Server Actions data mutation layer",
      "Dynamic OpenGraph image generation & XML sitemaps",
      "Vercel Edge & Cloudflare caching configuration",
      "Lighthouse performance optimization score 95+"
    ],
    techStack: [
      { category: "Framework", technologies: ["Next.js 15", "React 19", "TypeScript"] },
      { category: "Styling & UI", technologies: ["Tailwind CSS", "Framer Motion", "Radix UI"] },
      { category: "Data & Validation", technologies: ["Zod", "Prisma", "TanStack Table", "Supabase"] }
    ],
    relatedWorkSlugs: ["paasolar", "psychiartist", "homely"],
    faqs: [
      {
        question: "Why should we choose Next.js over a standard React SPA?",
        answer: "Next.js offers server-side rendering, automatic code splitting, built-in image optimization, and superior SEO indexing by delivering pre-rendered HTML to search engine crawlers and users alike."
      },
      {
        question: "Can you help migrate our existing Create React App or Pages Router codebase to Next.js App Router?",
        answer: "Yes, we have executed multiple seamless migrations to Next.js App Router, resulting in 50%+ reduction in client bundle sizes and dramatic improvements in Google rankings."
      }
    ]
  },
  {
    slug: "react-development",
    number: "06",
    title: "React.js Development Agency",
    targetKeyword: "react development agency",
    tagline: "High-end React frontends, interactive design systems, and responsive user interfaces",
    metaTitle: "React Development Agency — Custom UI & Frontend Engineering | Elitempire",
    metaDescription: "Premier React development agency. We craft fluid, stateful React web applications, custom component libraries, and interactive design systems.",
    heroBadge: "State-of-the-Art Frontend Engineering",
    description: "We build ultra-responsive, highly interactive web applications using modern React. From rich dashboard visualizations and complex state machines to buttery-smooth 60fps animations, our frontend engineering creates memorable digital experiences that users love.",
    timeframe: "3–8 weeks",
    pricingGuidance: "Component sprints from $2,500",
    tags: ["React.js", "TypeScript", "State Machines", "Design Systems", "Interactive UI", "GSAP / Framer Motion"],
    capabilities: [
      {
        title: "Interactive Design Systems",
        description: "Composable, accessible component libraries engineered with Storybook, Tailwind, and strict TypeScript types."
      },
      {
        title: "Complex State Architecture",
        description: "Predictable, bug-free state management using Zustand, TanStack Query, and React Context."
      },
      {
        title: "Micro-Interactions & Motion",
        description: "Hardware-accelerated layout transitions, scroll-triggered sequences (GSAP), and tactile hover effects."
      },
      {
        title: "Frontend Refactoring & Performance",
        description: "Eliminating unnecessary re-renders, profiling React fiber trees, and minimizing bundle weight."
      }
    ],
    architecturePoints: [
      {
        heading: "Atomic Component Architecture",
        details: "Clean hierarchy of Atoms, Molecules, and Organisms ensuring maximum reusability and fast team onboarding."
      },
      {
        heading: "Strict Type Safety & Linting",
        details: "TypeScript strict mode combined with automated ESLint and Prettier enforcement across all component props."
      }
    ],
    deliverables: [
      "Custom React component architecture",
      "Responsive design implementation across all viewports",
      "State management & caching layer",
      "Interactive animations & micro-motion transitions",
      "Clean Git repository with modular structure"
    ],
    techStack: [
      { category: "Core", technologies: ["React 19", "TypeScript", "Vite", "Next.js"] },
      { category: "Animation", technologies: ["Framer Motion", "GSAP", "Three.js / React Three Fiber"] },
      { category: "State", technologies: ["Zustand", "TanStack Query", "React Hook Form"] }
    ],
    relatedWorkSlugs: ["anyflix", "renterra", "paasolar"],
    faqs: [
      {
        question: "How do you ensure React applications stay fast as they grow?",
        answer: "We employ code-splitting via dynamic imports, memoized selectors, virtualization for long lists, server-side offloading, and continuous performance profiling."
      }
    ]
  },
  {
    slug: "mobile-app-development",
    number: "07",
    title: "Mobile App & PWA Development",
    targetKeyword: "mobile app development company",
    tagline: "Cross-platform mobile applications & PWAs engineered for native performance on iOS & Android",
    metaTitle: "Mobile App Development Company (iOS, Android & PWA) | Elitempire",
    metaDescription: "Cross-platform mobile app development company. We build high-performance iOS, Android, and Progressive Web Apps (PWAs) with React Native and modern web tech.",
    heroBadge: "iOS, Android & Progressive Web Apps",
    description: "We build beautiful, high-performance mobile applications that deliver native-feel experiences across iOS and Android devices. Whether you need a cross-platform React Native app or a lightweight, installable Progressive Web App (PWA) with offline support, we deliver frictionless mobile software.",
    timeframe: "6–12 weeks",
    pricingGuidance: "Mobile builds from $4,500",
    tags: ["Mobile Apps", "PWA", "React Native", "iOS & Android", "Offline Sync", "Push Notifications"],
    capabilities: [
      {
        title: "Progressive Web Apps (PWAs)",
        description: "Zero-download app-store bypass: installable home-screen web apps with offline caching and background sync."
      },
      {
        title: "Cross-Platform React Native",
        description: "Single codebase compiling directly to native iOS Swift and Android Kotlin interfaces for maximum development speed."
      },
      {
        title: "Push Notifications & Device APIs",
        description: "Engage users with targeted push notifications, camera access, geolocation, and biometric authentication."
      },
      {
        title: "App Store & Play Store Deployment",
        description: "End-to-end Apple App Store and Google Play Store submission, compliance review, and certificate management."
      }
    ],
    architecturePoints: [
      {
        heading: "Offline-First Data Storage",
        details: "Local IndexedDB / SQLite caching with automatic reconciliation when mobile network reconnects."
      },
      {
        heading: "Native Gesture Physics",
        details: "Buttery smooth 120Hz gesture response, swipe actions, and bottom-sheet drawers matching iOS HIG and Material 3."
      }
    ],
    deliverables: [
      "iOS & Android build artifacts or installable PWA manifest",
      "Push notification integration via Firebase / OneSignal",
      "Backend REST API endpoints tailored for mobile networks",
      "App Store / Google Play submission assistance",
      "Mobile analytics and crash reporting integration"
    ],
    techStack: [
      { category: "Mobile Tech", technologies: ["React Native", "Expo", "PWA Service Workers", "Capacitor"] },
      { category: "Backend", technologies: ["Node.js", "PostgreSQL", "Firebase Cloud Messaging"] },
      { category: "Design", technologies: ["Figma Mobile UI", "NativeWind", "iOS Design Guidelines"] }
    ],
    relatedWorkSlugs: ["anyflix", "psychiartist", "renterra"],
    faqs: [
      {
        question: "Should we build a native app or a Progressive Web App (PWA)?",
        answer: "If your primary goal is rapid distribution, zero 30% App Store fees, and instant updates, a PWA is ideal. If you require deep hardware integration or App Store discovery, cross-platform React Native is the best fit."
      }
    ]
  },
  {
    slug: "enterprise-software",
    number: "08",
    title: "Enterprise Software & Systems Engineering",
    targetKeyword: "enterprise software development company",
    tagline: "Mission-critical enterprise software, distributed architectures, and digital transformation systems",
    metaTitle: "Enterprise Software Development Company | Elitempire",
    metaDescription: "Enterprise software development company building secure, scalable cloud architectures, high-concurrency systems, and custom internal business platforms.",
    heroBadge: "High-Concurrency Cloud Architecture",
    description: "We design, build, and modernize enterprise software infrastructure capable of handling high throughput, stringent security requirements, and complex corporate workflows. We replace outdated legacy systems with clean, maintainable cloud platforms engineered to scale for years to come.",
    timeframe: "10–20 weeks",
    pricingGuidance: "Enterprise engagements from $8,000",
    tags: ["Enterprise Software", "Cloud Architecture", "Distributed Systems", "Security Compliance", "Microservices"],
    capabilities: [
      {
        title: "Legacy Modernization",
        description: "Rebuilding monolithic on-premise systems into modular, scalable cloud applications with zero downtime."
      },
      {
        title: "Enterprise Security & Compliance",
        description: "Engineered for SOC2, HIPAA, and GDPR compliance with end-to-end data encryption, audit trails, and 2FA."
      },
      {
        title: "High-Throughput Data Pipelines",
        description: "Event-driven asynchronous queues (Kafka, BullMQ, Redis) for heavy background batch processing."
      },
      {
        title: "Dedicated Engineering Retainers",
        description: "Ongoing architectural oversight, performance monitoring, security patches, and rapid feature scaling."
      }
    ],
    architecturePoints: [
      {
        heading: "Fault-Tolerant Distributed Design",
        details: "Containerized deployments, automatic health checks, database read replicas, and circuit-breaker patterns."
      },
      {
        heading: "Comprehensive Audit Logging",
        details: "Immutable audit logs capturing every user mutation, administrative action, and permission change."
      }
    ],
    deliverables: [
      "Enterprise software platform with full source code ownership",
      "Cloud infrastructure orchestration scripts (Terraform / Docker)",
      "Automated CI/CD security scanning & test suites",
      "Technical architecture documentation & disaster recovery runbook",
      "Executive training & dedicated post-launch SLA support"
    ],
    techStack: [
      { category: "Architecture", technologies: ["TypeScript", "Node.js", "Next.js", "Docker", "PostgreSQL"] },
      { category: "Cloud & Infrastructure", technologies: ["AWS", "Vercel Enterprise", "Cloudflare", "Redis"] },
      { category: "Monitoring & Security", technologies: ["Datadog", "Sentry", "PostgreSQL RLS", "OAuth 2.0 / SAML"] }
    ],
    relatedWorkSlugs: ["paasolar", "psychiartist", "renterra"],
    faqs: [
      {
        question: "How do you ensure enterprise-grade security and data compliance?",
        answer: "We implement defense-in-depth security: AES-256 encryption at rest, TLS 1.3 in transit, strict Row-Level Security, parameterized queries, rate limiting, and automated security vulnerability scanning in CI/CD."
      }
    ]
  }
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return SERVICES_DATA.map((s) => s.slug);
}
