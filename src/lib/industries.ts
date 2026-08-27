export interface IndustryDetail {
  slug: string;
  title: string;
  targetKeyword: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  overview: string;
  industryPainPoints: {
    problem: string;
    solution: string;
  }[];
  regulatoryAndCompliance: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  architecturePoints: string[];
  recommendedTechStack: string[];
  relevantWorkSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const INDUSTRIES_DATA: IndustryDetail[] = [
  {
    slug: "healthcare",
    title: "Healthcare & Telehealth Software",
    targetKeyword: "healthcare web development company",
    tagline: "HIPAA-ready practice management SaaS, patient portals, and telehealth platforms",
    metaTitle: "Healthcare & Telehealth Software Development | Elitempire",
    metaDescription: "Healthcare software development company. We build HIPAA-compliant practice management SaaS, secure patient portals, EHR integrations, and telehealth apps.",
    badge: "HIPAA & Patient Privacy Ready",
    overview: "We engineer secure, accessible healthcare and telehealth platforms designed to simplify clinical workflows and protect sensitive patient data. From custom practice management suites to virtual consultation portals, we prioritize zero-leakage security, intuitive practitioner UX, and strict regulatory compliance.",
    industryPainPoints: [
      {
        problem: "Clinicians spend 10+ hours weekly on manual admin, scheduling, and billing fragmented across spreadsheets.",
        solution: "We build all-in-one practice management platforms that automate appointment reminders, SOAP clinical notes, and superbill generation."
      },
      {
        problem: "Strict regulatory requirements (HIPAA, HITECH) make off-the-shelf software risky and inflexible.",
        solution: "We implement database-level Row-Level Security, AES-256 field encryption, immutable audit logs, and BAA-compliant cloud hosting."
      }
    ],
    regulatoryAndCompliance: [
      "HIPAA (Health Insurance Portability and Accountability Act)",
      "AES-256 Data Encryption at Rest & TLS 1.3 in Transit",
      "HITECH Act Compliance & Protected Health Information (PHI) Isolation",
      "Role-Based Access Control (RBAC) with 2FA/MFA"
    ],
    keyFeatures: [
      {
        title: "Smart Calendar & Scheduling Engine",
        description: "Drag-and-drop scheduling, automated SMS/WhatsApp reminders, waitlist management, and timezone-aware self-booking."
      },
      {
        title: "Encrypted Clinical Documentation",
        description: "Structured SOAP and DAP notes with auto-save timers, diagnostic code lookup, and digital patient intake forms."
      },
      {
        title: "Billing & Insurance Claims Superbills",
        description: "Automated invoice generation, Stripe health payments, superbill exports for insurance reimbursements, and financial reports."
      },
      {
        title: "Patient Self-Service Portal",
        description: "Branded, accessible client portals for appointment booking, telemedicine video sessions, intake forms, and invoice history."
      }
    ],
    architecturePoints: [
      "Row-Level Security in PostgreSQL ensuring absolute tenant and patient record isolation",
      "End-to-end encrypted WebRTC channels for HIPAA-compliant peer-to-peer telehealth video calls",
      "Automated database point-in-time recovery and secure encrypted offsite backups"
    ],
    recommendedTechStack: ["Next.js 15", "PostgreSQL", "Supabase RLS", "TypeScript", "Tailwind CSS", "WebRTC", "Stripe"],
    relevantWorkSlugs: ["psychiartist", "anyflix"],
    faqs: [
      {
        question: "How do you ensure HIPAA compliance in healthcare web applications?",
        answer: "We enforce end-to-end encryption (AES-256 at rest, TLS 1.3 in transit), strict Row-Level Security in PostgreSQL, audit logging for all PHI access, role-based permissions, and deployment on HIPAA-compliant cloud infrastructure (AWS with BAA / Supabase Enterprise)."
      },
      {
        question: "Can you integrate with existing Electronic Health Record (EHR) systems?",
        answer: "Yes, we build custom HL7 / FHIR API connectors to synchronize patient records, scheduling data, and lab results with established EHR systems."
      }
    ]
  },
  {
    slug: "real-estate",
    title: "Real Estate & PropTech Platforms",
    targetKeyword: "real estate web application development",
    tagline: "High-performance property search engines, map discovery interfaces, and broker SaaS",
    metaTitle: "Real Estate & PropTech Web Application Development | Elitempire",
    metaDescription: "Bespoke PropTech and real estate web application development. We build AI-powered property portals, Mapbox GIS search, and broker management platforms.",
    badge: "PropTech & Geospatial Architecture",
    overview: "We architect fast, modern real estate platforms that convert casual browsers into serious buyers and tenants. Leveraging geospatial database indexing (PostGIS), interactive vector maps (Mapbox), and programmatic SEO matrices, we deliver property software that scales to millions of listings.",
    industryPainPoints: [
      {
        problem: "Slow property search queries and laggy map filters drive bounce rates above 50% on traditional portals.",
        solution: "We implement spatial geospatial indexing with PostGIS and client-side vector clustering to render thousands of map markers at 60fps."
      },
      {
        problem: "Acquiring organic buyer traffic requires ranking across thousands of hyper-local neighborhood keywords.",
        solution: "We build programmatic SEO engines generating fast, indexable neighborhood, city, and property-type landing pages."
      }
    ],
    regulatoryAndCompliance: [
      "MLS / IDX & Real Estate Standards Organization (RESO) Data Feeds",
      "Fair Housing Act Compliant UX & Search Architecture",
      "GDPR / CCPA Buyer Data Privacy Frameworks"
    ],
    keyFeatures: [
      {
        title: "Interactive Geospatial Map Search",
        description: "Vector map polygon draw filters, radius amenity searches (schools, transit, parks), and instant boundary zooming."
      },
      {
        title: "AI Property Recommendation Engine",
        description: "Machine-learning algorithms matching buyer budgets, lifestyle preferences, and commute parameters with ideal listings."
      },
      {
        title: "Broker & Agency Management Dashboard",
        description: "Lead routing, inquiry tracking, property tour scheduling, and document management for real estate teams."
      },
      {
        title: "Virtual Tour & High-Res Gallery Pipeline",
        description: "Responsive 360-degree tour embeds, AVIF/WebP image optimization, and floorplan interactive viewers."
      }
    ],
    architecturePoints: [
      "PostgreSQL PostGIS spatial database schema for microsecond radius and boundary queries",
      "Programmatic SEO matrix rendering dynamic neighborhood guides with sub-second response times",
      "Elasticsearch / Redis caching layer handling heavy concurrent property filtering queries"
    ],
    recommendedTechStack: ["Next.js App Router", "PostgreSQL PostGIS", "Mapbox GL", "TypeScript", "Redis", "Tailwind CSS"],
    relevantWorkSlugs: ["homely", "renterra"],
    faqs: [
      {
        question: "How do you handle high-density map search with thousands of properties?",
        answer: "We use server-side PostGIS spatial bounding box queries paired with client-side supercluster algorithms in Mapbox, ensuring map interactions remain buttery smooth without downloading unneeded records."
      },
      {
        question: "Can your real estate platforms ingest MLS / IDX feeds automatically?",
        answer: "Yes, we build automated cron pipelines that sync and normalize MLS RESO Web API feeds into a unified PostgreSQL schema."
      }
    ]
  },
  {
    slug: "clean-energy",
    title: "Clean Energy & Solar EPC Software",
    targetKeyword: "solar company web development",
    tagline: "Digital platforms for Solar EPCs, renewable contractors, and clean-tech equipment exporters",
    metaTitle: "Clean Energy & Solar EPC Software Development | Elitempire",
    metaDescription: "Custom software & web development for Solar EPC companies and renewable energy providers. Interactive solar ROI calculators, IoT telemetry, and global export portals.",
    badge: "CleanTech & Industrial IoT",
    overview: "We engineer digital platforms for clean energy leaders, Solar EPC contractors, and renewable technology manufacturers. From commercial rooftop solar ROI estimators to international equipment export workflows, we help renewable energy businesses convert enterprise and industrial clients.",
    industryPainPoints: [
      {
        problem: "Commercial & Industrial (C&I) clients need clear financial ROI and payback projections before signing multi-lakh solar contracts.",
        solution: "We build custom interactive Solar ROI calculators estimating tariff savings, payback periods, and carbon offset tonnage in real time."
      },
      {
        problem: "Solar exporters struggle to showcase complex technical specs (TOPCon, HJT, BESS, Inverters) to international buyers.",
        solution: "We create structured product discovery catalogs with multi-language i18n support and WhatsApp engineering inquiry integration."
      }
    ],
    regulatoryAndCompliance: [
      "PM-KUSUM & Government Clean Energy Scheme Compliance Information Architecture",
      "MNRE / Bureau of Energy Efficiency (BEE) Specification Standards",
      "Global Export Invoicing & Multi-Currency RFQ Workflows"
    ],
    keyFeatures: [
      {
        title: "Commercial Solar ROI Calculator",
        description: "Calculates system capacity requirements, estimated annual generation (kWh), bill savings, and payback timeline."
      },
      {
        title: "TOPCon & HJT Technical Product Showcases",
        description: "High-efficiency module spec sheets, bifacial gain visualizers, and battery energy storage system (BESS) catalogs."
      },
      {
        title: "High-Velocity Lead Capture & WhatsApp Routing",
        description: "Instant routing of commercial rooftop inquiries to engineering leads with geo-location detection."
      },
      {
        title: "International Export Inquiries Portal",
        description: "Multi-currency RFQ request pipeline serving cross-border solar equipment distributors across Africa, Europe, and Asia."
      }
    ],
    architecturePoints: [
      "Next.js multi-language edge architecture serving fast content to international export buyers",
      "Schema.org EnergyService and Product structured data boosting commercial EPC search rankings",
      "Serverless lead capture with anti-spam honeypot verification and instant webhook alerts"
    ],
    recommendedTechStack: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Lucide React", "Resend", "Vercel Edge"],
    relevantWorkSlugs: ["paasolar", "renterra"],
    faqs: [
      {
        question: "Can you build custom solar sizing calculators for residential and commercial customers?",
        answer: "Yes. We engineer dynamic calculators that factor in monthly electricity bills, available roof area, local solar irradiance, and state net-metering policies to calculate accurate system sizing and financial payback."
      }
    ]
  },
  {
    slug: "startups",
    title: "Venture Startups & Tech Innovation",
    targetKeyword: "startup software development company",
    tagline: "Rapid 4–8 week MVP engineering and scalable architectures for venture-backed founders",
    metaTitle: "Startup MVP & Software Development Company | Elitempire",
    metaDescription: "We partner with ambitious startup founders to design, build, and deploy investor-grade MVPs in 4-8 weeks. Modern TypeScript, Next.js, and scalable cloud architectures.",
    badge: "Investor-Grade MVP Velocity",
    overview: "We partner with early-stage founders and venture-backed startups to transform concepts into scalable software products. We prioritize core product value, eliminate engineering bloat, and deliver codebases that pass technical due diligence from top venture capital firms.",
    industryPainPoints: [
      {
        problem: "Hiring in-house engineering teams takes 3-6 months and costs $150k+ before shipping a single feature.",
        solution: "We embed immediately as your senior founding engineering team, delivering a production-grade MVP in 4 to 8 weeks."
      },
      {
        problem: "No-code prototypes break when you hit your first 1,000 real users, forcing costly full rewrites.",
        solution: "We build on standard TypeScript, Next.js, and PostgreSQL from Day 1, ensuring zero throwaway code as you scale to millions."
      }
    ],
    regulatoryAndCompliance: [
      "Clean Git History & VC Technical Due Diligence Readiness",
      "Full Intellectual Property (IP) Assignment to Your Entity",
      "Standard Non-Disclosure Agreements (NDA) & Code Ownership"
    ],
    keyFeatures: [
      {
        title: "4–8 Week Production MVP Sprint",
        description: "Scoping, design, full-stack development, and live deployment within weeks — directly with senior engineers."
      },
      {
        title: "Turnkey Auth, Billing & Multi-Tenancy",
        description: "Pre-engineered Stripe billing pipelines, OAuth social logins, and workspace isolation ready on day one."
      },
      {
        title: "Investor-Grade UI/UX Design",
        description: "Dark luxury typography, fluid micro-motion, and polished interfaces that win over users and angels alike."
      },
      {
        title: "Product Analytics & Feedback Loops",
        description: "Integrated PostHog / Mixpanel tracking, user session recordings, and in-app feedback widgets."
      }
    ],
    architecturePoints: [
      "Modular TypeScript component and route hierarchy enabling fast feature additions post-launch",
      "Serverless database connection pooling on Supabase / Neon PostgreSQL",
      "Automated CI/CD preview deployments on Vercel for rapid stakeholder reviews"
    ],
    recommendedTechStack: ["Next.js 15", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Stripe", "PostHog"],
    relevantWorkSlugs: ["anyflix", "renterra", "psychiartist"],
    faqs: [
      {
        question: "How do we work together during an MVP sprint?",
        answer: "We communicate daily via Slack / WhatsApp with bi-weekly sprint reviews and live staging preview URLs so you can test working software as it is built."
      }
    ]
  },
  {
    slug: "ecommerce",
    title: "E-Commerce & Digital Commerce",
    targetKeyword: "custom ecommerce web application development",
    tagline: "High-converting storefronts, headless checkout flows, and self-drive rental platforms",
    metaTitle: "Custom E-Commerce & Marketplace Web Development | Elitempire",
    metaDescription: "We build custom e-commerce web applications, headless commerce storefronts, vehicle rental platforms, and sub-second checkout flows in Next.js & React.",
    badge: "High-Conversion Headless Commerce",
    overview: "We engineer bespoke e-commerce experiences and marketplace platforms that maximize average order value (AOV) and eliminate checkout friction. From textured editorial storefronts to rental booking engines with dynamic pricing, we craft digital commerce that converts.",
    industryPainPoints: [
      {
        problem: "Clunky Shopify or WooCommerce checkout themes suffer from slow load times and 70%+ cart abandonment.",
        solution: "We build custom headless Next.js frontends with instant modal checkouts, optimistic UI updates, and sub-second page transitions."
      },
      {
        problem: "Rental and marketplace businesses need dynamic pricing, deposit holds, and real-time inventory locking.",
        solution: "We implement PostgreSQL transactional row locks and Stripe Connect custom escrow payout flows."
      }
    ],
    regulatoryAndCompliance: [
      "PCI-DSS Level 1 Compliant Payment Processing (Stripe / Razorpay)",
      "Strict Transaction Concurrency & Anti-Double-Booking Locks",
      "Automated Tax Calculation & Digital Invoicing Compliance"
    ],
    keyFeatures: [
      {
        title: "Dynamic Pricing & Availability Engine",
        description: "Real-time date-picker availability, seasonal multiplier pricing, and refundable security deposit handling."
      },
      {
        title: "Headless Fast Checkout Pipeline",
        description: "Frictionless single-page checkout supporting Apple Pay, Google Pay, credit cards, and UPI."
      },
      {
        title: "Textured Editorial Storefront Design",
        description: "Immersive visual merchandise layouts, high-res galleries, and customer review showcases."
      },
      {
        title: "Order & Inventory Admin Management",
        description: "Role-based merchant portals to manage stock levels, fulfill orders, generate shipping labels, and track revenue."
      }
    ],
    architecturePoints: [
      "ACID database transactions preventing duplicate reservations for identical inventory items",
      "Stripe Connect webhook pipeline for instant payout splitting and customer refund automation",
      "Edge-cached product catalog delivering instant search filtering across thousands of SKUs"
    ],
    recommendedTechStack: ["Next.js 15", "React 19", "PostgreSQL", "Stripe API", "Sharp Image Optimization", "TypeScript"],
    relevantWorkSlugs: ["renterra", "kaash-book", "anyflix"],
    faqs: [
      {
        question: "Why should we build a custom commerce application instead of standard Shopify?",
        answer: "Custom headless applications allow bespoke business models (car rentals, multi-vendor marketplaces, customized subscription logic, novel booking flows) with zero template constraints and dramatically faster load speeds."
      }
    ]
  }
];

export function getIndustryBySlug(slug: string): IndustryDetail | undefined {
  return INDUSTRIES_DATA.find((ind) => ind.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return INDUSTRIES_DATA.map((ind) => ind.slug);
}
