export interface LocationDetail {
  slug: string;
  country: string;
  countryCode: string;
  regionLabel: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubhead: string;
  primaryTimezone: string;
  workingOverlapHours: string;
  currency: {
    code: string;
    symbol: string;
    label: string;
  };
  billingMethods: string[];
  complianceStandards: string[];
  marketOverview: string;
  valuePropositions: {
    title: string;
    description: string;
  }[];
  featuredServices: string[];
  relevantCaseStudySlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const LOCATIONS_DATA: LocationDetail[] = [
  {
    slug: "usa",
    country: "United States",
    countryCode: "US",
    regionLabel: "North America",
    metaTitle: "Software & Web App Development Company for US Startups & Enterprises | Elitempire",
    metaDescription: "Hire Elitempire for bespoke web app and SaaS development in the USA. Full EST/PST working timezone overlap, USD billing, and senior engineering craft.",
    heroHeadline: "Custom Web Application & SaaS Engineering for US Innovators",
    heroSubhead: "We partner with US startups, venture-backed founders, and modern enterprises across New York, San Francisco, Austin, and Chicago to engineer high-velocity digital products.",
    primaryTimezone: "EST (UTC-5) & PST (UTC-8) Daily Overlap",
    workingOverlapHours: "4–6 hours direct daily overlap with North American business hours",
    currency: {
      code: "USD",
      symbol: "$",
      label: "US Dollar ($ USD)"
    },
    billingMethods: ["US Bank Domestic Wire (ACH)", "Stripe International", "Corporate Credit Card", "Milestone Escrow"],
    complianceStandards: ["HIPAA-Ready Architecture", "SOC2 Type II Compatible", "CCPA Compliance", "Stripe PCI-DSS Level 1"],
    marketOverview: "US founders and enterprises demand high development velocity without sacrificing software craft. We operate on agile bi-weekly sprint cycles with daily Slack/Teams asynchronous communication and scheduled standups during US morning hours.",
    valuePropositions: [
      {
        title: "Direct Access to Senior Architects",
        description: "Zero project managers, account executives, or offshore junior handoffs. You work directly with Anshul (Architect) and Ria (Product Designer)."
      },
      {
        title: "Silicon Valley-Caliber Code Quality",
        description: "Modern TypeScript, Next.js 15, and cloud-native PostgreSQL designed to pass technical due diligence from top US venture capital firms."
      },
      {
        title: "Seamless USD Invoicing & Legal Agreements",
        description: "Clear US-standard Master Services Agreements (MSA), strict non-disclosure agreements (NDA), and transparent milestone billing."
      },
      {
        title: "Rapid Time-to-Market",
        description: "We help US startups launch production-ready MVPs in 4 to 8 weeks, beating competitors to market at a fraction of local agency retainers."
      }
    ],
    featuredServices: [
      "saas-development",
      "mvp-development",
      "custom-web-application-development",
      "nextjs-development"
    ],
    relevantCaseStudySlugs: ["psychiartist", "renterra", "anyflix"],
    faqs: [
      {
        question: "How do you handle timezones when working with US clients?",
        answer: "We offer 4 to 6 hours of guaranteed daily overlap with US Eastern (EST) and Pacific (PST) business hours for real-time Slack communication, code reviews, and weekly video syncs."
      },
      {
        question: "How are contracts and payments structured for US companies?",
        answer: "We provide standard US-compliant Master Services Agreements (MSA) with full IP assignment and NDA protection. Invoices are billed in USD via domestic wire (ACH), credit card, or Stripe."
      },
      {
        question: "Can you help our startup prepare for investor technical due diligence?",
        answer: "Yes. Every line of code is strictly typed in TypeScript with clean Git histories, automated CI/CD pipelines, documented API endpoints, and clean database schemas that pass VC due diligence audits."
      }
    ]
  },
  {
    slug: "uk",
    country: "United Kingdom",
    countryCode: "GB",
    regionLabel: "United Kingdom & Europe",
    metaTitle: "Web Application & SaaS Engineering Studio for UK Businesses | Elitempire",
    metaDescription: "Bespoke software development for UK startups and agencies. Full GMT/BST timezone alignment, GBP invoicing, GDPR-compliant architectures.",
    heroHeadline: "Bespoke Web Application & SaaS Development for UK Businesses",
    heroSubhead: "Engineering high-performance web applications, scalable SaaS systems, and bespoke software for founders and companies across London, Manchester, and Edinburgh.",
    primaryTimezone: "GMT / BST (UTC+0 / UTC+1) Full Day Overlap",
    workingOverlapHours: "6–8 hours direct overlap with UK working hours",
    currency: {
      code: "GBP",
      symbol: "£",
      label: "British Pound (£ GBP)"
    },
    billingMethods: ["UK Domestic Bank Transfer (BACS/Faster Payments)", "Stripe GBP", "International Wire"],
    complianceStandards: ["UK GDPR Compliant", "Data Protection Act 2018", "PECR Cookie Guidelines", "ISO/IEC 27001 Aligned"],
    marketOverview: "London and UK tech ecosystems move fast and value design elegance and strict data privacy. We provide seamless day-long GMT overlap, robust GDPR data architecture, and Awwwards-tier visual craft.",
    valuePropositions: [
      {
        title: "Full GMT/BST Working Day Overlap",
        description: "Our working hours align seamlessly with UK business days, ensuring instant replies, live pair programming, and agile sprint feedback."
      },
      {
        title: "GDPR & Privacy-First Architecture",
        description: "Strict compliance with UK GDPR and EU data protection frameworks, including cookie-less analytics options, data residency, and encryption."
      },
      {
        title: "Transparent GBP Invoicing",
        description: "Fixed milestone pricing and monthly retainers billed in British Pounds (£ GBP) without foreign exchange hidden fees."
      },
      {
        title: "Awwwards-Tier Design & Performance",
        description: "Editorial typography, smooth 60fps micro-motion, and ultra-fast Core Web Vitals tailored for discerning European audiences."
      }
    ],
    featuredServices: [
      "web-development",
      "saas-development",
      "react-development",
      "enterprise-software"
    ],
    relevantCaseStudySlugs: ["anyflix", "homely", "renterra"],
    faqs: [
      {
        question: "How does your team ensure UK GDPR compliance?",
        answer: "We implement zero-leakage database Row-Level Security, secure session token management, user data deletion routines, and support for EU/UK AWS/Vercel data regions."
      },
      {
        question: "Can we pay in British Pounds (£)?",
        answer: "Yes, all proposals and invoices for UK clients can be settled directly in GBP via UK Faster Payments / BACS or Stripe without conversion friction."
      }
    ]
  },
  {
    slug: "canada",
    country: "Canada",
    countryCode: "CA",
    regionLabel: "North America",
    metaTitle: "Custom Software & SaaS Development Agency for Canada | Elitempire",
    metaDescription: "Partner with Elitempire for custom web applications and SaaS development in Canada. Toronto, Vancouver, Montreal timezone sync and CAD billing.",
    heroHeadline: "Custom Web Application & SaaS Development for Canadian Companies",
    heroSubhead: "We engineer scalable digital software, modern web applications, and multi-tenant SaaS platforms for high-growth tech teams in Toronto, Vancouver, Montreal, and Calgary.",
    primaryTimezone: "EST (Toronto/Montreal) & PST (Vancouver) Synced",
    workingOverlapHours: "5–7 hours direct overlap with Canadian timezones",
    currency: {
      code: "CAD",
      symbol: "$",
      label: "Canadian Dollar ($ CAD)"
    },
    billingMethods: ["Electronic Funds Transfer (EFT)", "Stripe CAD", "Wire Transfer", "Credit Card"],
    complianceStandards: ["PIPEDA Compliant", "Quebec Law 25 Ready", "Bilingual i18n Architecture (EN/FR)"],
    marketOverview: "Canada's burgeoning tech hubs in Toronto, Waterloo, and Vancouver require rapid product engineering that meets high standards of performance, security, and bilingual user experience.",
    valuePropositions: [
      {
        title: "Coast-to-Coast Timezone Synchronization",
        description: "We align with both Eastern (Toronto) and Pacific (Vancouver) business hours for smooth collaboration and real-time sprint reviews."
      },
      {
        title: "Bilingual English & French Localization",
        description: "Built-in i18n localization routing and translation architecture ready for Canadian market requirements."
      },
      {
        title: "PIPEDA & Canadian Data Privacy Compliance",
        description: "Architected to respect Canadian privacy laws with secure cloud database options and encrypted customer communications."
      }
    ],
    featuredServices: [
      "custom-web-application-development",
      "saas-development",
      "mvp-development",
      "mobile-app-development"
    ],
    relevantCaseStudySlugs: ["renterra", "psychiartist", "paasolar"],
    faqs: [
      {
        question: "Do you support bilingual English and French web applications for Canada?",
        answer: "Yes, our Next.js and Astro architectures support sub-path or domain-based i18n localization with zero performance overhead."
      },
      {
        question: "What payment currencies do you accept for Canadian clients?",
        answer: "We support both CAD ($) and USD ($) billing through international wire, Stripe, and credit card payments."
      }
    ]
  },
  {
    slug: "australia",
    country: "Australia",
    countryCode: "AU",
    regionLabel: "Asia-Pacific",
    metaTitle: "Full-Stack Web App & SaaS Studio for Australian Companies | Elitempire",
    metaDescription: "Hire Elitempire for custom web applications and SaaS development in Australia. AEST timezone overlap, AUD billing, and senior engineering delivery.",
    heroHeadline: "Full-Stack Web App & SaaS Studio for Australian Founders",
    heroSubhead: "We engineer high-performance web applications, SaaS platforms, and enterprise software for innovative companies across Sydney, Melbourne, Brisbane, and Perth.",
    primaryTimezone: "AEST / AEDT (UTC+10 / UTC+11) Morning Overlap",
    workingOverlapHours: "4–6 hours direct overlap with Australian business hours",
    currency: {
      code: "AUD",
      symbol: "$",
      label: "Australian Dollar ($ AUD)"
    },
    billingMethods: ["International Bank Wire", "Stripe AUD", "Credit Card"],
    complianceStandards: ["Australian Privacy Principles (APP)", "Privacy Act 1988 Compliance", "Sydney AWS Region Support"],
    marketOverview: "Australian businesses and startups in Sydney and Melbourne benefit from our favorable timezone overlap, transparent AUD pricing models, and world-class engineering execution.",
    valuePropositions: [
      {
        title: "Direct AEST Business Hours Overlap",
        description: "Our working hours bridge seamlessly with Australian morning and afternoon schedules for standups, reviews, and real-time messaging."
      },
      {
        title: "Australia AWS Cloud Optimization",
        description: "Deployment configurations utilizing ap-southeast-2 (Sydney) edge nodes to ensure sub-50ms latency for Australian users."
      },
      {
        title: "App & Software Craftsmanship",
        description: "We build scalable, clean codebases that eliminate technical debt and give Australian businesses a distinct competitive edge."
      }
    ],
    featuredServices: [
      "saas-development",
      "web-development",
      "mvp-development",
      "nextjs-development"
    ],
    relevantCaseStudySlugs: ["anyflix", "renterra", "psychiartist"],
    faqs: [
      {
        question: "How do you coordinate with Australian teams given the time difference?",
        answer: "We share 4 to 6 prime working hours every day with AEST/AEDT, allowing daily syncs and immediate turnaround during your business day."
      },
      {
        question: "Can our cloud infrastructure be hosted in Australia?",
        answer: "Yes, we deploy databases and edge compute directly to AWS Sydney (ap-southeast-2) or Cloudflare's Australian edge PoPs for maximum local performance."
      }
    ]
  }
];

export function getLocationBySlug(slug: string): LocationDetail | undefined {
  return LOCATIONS_DATA.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return LOCATIONS_DATA.map((l) => l.slug);
}
