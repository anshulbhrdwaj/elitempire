import type { Metadata, Viewport } from "next";
import { Outfit, DM_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/layout/Cursor";
import CodePreloader from "@/components/ui/CodePreloader";
import SmoothScroll from "@/components/layout/SmoothScroll";
import AudioPlayer from "@/components/ui/AudioPlayer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const canterbury = localFont({
  src: "../../public/fonts/Canterbury.ttf",
  variable: "--font-canterbury",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1C0006",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://elitempire.in"),
  title: {
    default: "Elitempire — Custom Web Application & SaaS Development Studio",
    template: "%s | Elitempire Studio",
  },
  description:
    "Hire Elitempire to design, engineer, and deploy high-performance web applications, scalable SaaS platforms, and enterprise software. Delivered by Anshul Bhardwaj & Ria Sekhri.",
  applicationName: "Elitempire",
  authors: [
    { name: "Anshul Bhardwaj", url: "https://github.com/anshulbhrdwaj/" },
    { name: "Ria Sekhri" },
  ],
  creator: "Elitempire",
  publisher: "Elitempire Studio",
  category: "Web Development, Software Engineering, SaaS Studio",
  keywords: [
    "Web Development Company",
    "Custom Web Application Development",
    "Hire Web App Developers",
    "SaaS Development Studio",
    "Full Stack Development Agency",
    "React and Next.js Developers",
    "Custom Software Engineering",
    "MVP Development for Startups",
    "Enterprise Web Applications",
    "UI/UX Product Design",
    "Elitempire",
    "Anshul Bhardwaj",
    "Ria Sekhri",
  ],
  icons: {
    icon: "/favicon-red-transparent.png",
    apple: "/logo-red-transparent.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://elitempire.in",
    siteName: "Elitempire",
    title: "Elitempire — Custom Web Application & SaaS Development Studio",
    description:
      "Top-tier web development and software engineering studio by Anshul Bhardwaj & Ria Sekhri. We build high-converting web apps, SaaS platforms, and custom software.",
    images: [
      {
        url: "/logo-red-transparent.png",
        width: 1024,
        height: 1024,
        alt: "Elitempire — Web Development & Software Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Elitempire_",
    creator: "@Elitempire_",
    title: "Elitempire — Custom Web Application & SaaS Development Studio",
    description:
      "Top-tier web development and software engineering studio by Anshul Bhardwaj & Ria Sekhri. We build high-converting web apps, SaaS platforms, and custom software.",
    images: ["/logo-red-transparent.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": "https://elitempire.in/#organization",
  name: "Elitempire",
  alternateName: [
    "Elitempire Studio",
    "Elitempire Software Studio",
    "Elitempire Web Development",
  ],
  url: "https://elitempire.in",
  logo: "https://elitempire.in/logo-red-transparent.png",
  image: "https://elitempire.in/logo-red-transparent.png",
  description:
    "Elitempire is a premier software engineering studio building high-performance web applications, custom SaaS platforms, and scalable digital architectures for global startups and enterprises.",
  email: "elitempire.in@gmail.com",
  telephone: "+919910408544",
  priceRange: "$$$$",
  currenciesAccepted: "USD, EUR, GBP, INR, AED, CAD, AUD",
  paymentAccepted: "Wire Transfer, Credit Card, Stripe, Milestone Escrow",
  founder: [
    {
      "@type": "Person",
      name: "Anshul Bhardwaj",
      jobTitle: "Full-Stack Software Architect & Co-Founder",
      url: "https://github.com/anshulbhrdwaj/",
      sameAs: [
        "https://github.com/anshulbhrdwaj/",
        "https://www.linkedin.com/company/elitempire-in",
      ],
    },
    {
      "@type": "Person",
      name: "Ria Sekhri",
      jobTitle: "UI/UX & Product Engineer & Co-Founder",
      sameAs: ["https://www.linkedin.com/company/elitempire-in"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan / Delhi NCR / Bengaluru",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "26.9124",
    longitude: "75.7873",
  },
  areaServed: [
    { "@type": "Country", name: "Global" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Germany" },
    { "@type": "Country", name: "Singapore" },
  ],
  knowsLanguage: ["English", "Hindi"],
  knowsAbout: [
    "Web Application Development",
    "SaaS Platform Architecture",
    "Custom Software Engineering",
    "React / Next.js Development",
    "Full-Stack TypeScript Development",
    "Node.js Backend Systems",
    "PostgreSQL & Database Engineering",
    "Mobile Application Development (React Native)",
    "UI/UX Design Systems & Figma",
    "Cloud Infrastructure (Vercel, AWS, Cloudflare)",
    "REST & GraphQL API Architecture",
    "Performance & SEO Optimization",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Full-Cycle Web Development & Engineering Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Web Application Development",
          description:
            "High-performance, secure, and responsive web applications built with React, Next.js, and TypeScript.",
          provider: { "@id": "https://elitempire.in/#organization" },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Multi-Tenant SaaS Platform Engineering",
          description:
            "End-to-end SaaS architecture from MVP prototype to enterprise scale with billing, authentication, and multi-tenancy.",
          provider: { "@id": "https://elitempire.in/#organization" },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software & Enterprise Systems",
          description:
            "Custom internal tools, workflow automation systems, admin portals, and high-concurrency database backends.",
          provider: { "@id": "https://elitempire.in/#organization" },
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile Application Engineering",
          description:
            "Cross-platform iOS and Android mobile apps engineered with React Native and native integrations.",
          provider: { "@id": "https://elitempire.in/#organization" },
        },
      },
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+919910408544",
    contactType: "sales",
    email: "elitempire.in@gmail.com",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.instagram.com/elitempire.in/",
    "https://x.com/Elitempire_",
    "https://www.reddit.com/user/elitempire/",
    "https://www.linkedin.com/company/elitempire-in",
    "https://github.com/anshulbhrdwaj/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://elitempire.in/#website",
  url: "https://elitempire.in",
  name: "Elitempire",
  alternateName: "Elitempire Web Development & Software Studio",
  description:
    "Top-rated custom web application, SaaS engineering, and full-stack software development studio.",
  publisher: { "@id": "https://elitempire.in/#organization" },
  inLanguage: "en-US",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${canterbury.variable} antialiased scroll-smooth`}
    >
      <head>
        <meta
          name="business-profile-verification"
          content="PWlawSJsOm2mOEZMkErvjHLkO-NOn7HyDVbPcJOrmsg"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var n=navigator,c=n.connection||n.mozConnection||n.webkitConnection;var low=(c&&c.saveData===true)||(n.deviceMemory!==undefined&&n.deviceMemory<=4)||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);document.documentElement.dataset.perf=low?'low':'high';}catch(e){document.documentElement.dataset.perf='high';}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] font-[family-name:var(--font-body)]"
      >
        <SmoothScroll />
        <Cursor />
        <CodePreloader />
        <AudioPlayer />
        <Navbar />
        <main id="main-content" className="relative min-h-screen">
          {children}
        </main>
        <Footer />
        <noscript>
          <div
            style={{
              padding: "2rem",
              maxWidth: "800px",
              margin: "0 auto",
              fontFamily: "system-ui, sans-serif",
              color: "#e0d6c8",
              background: "#040102",
            }}
          >
            <h2>
              Elitempire — Custom Web Application &amp; SaaS Development Studio
            </h2>
            <p>
              We design, build, and scale high-performance web applications,
              SaaS platforms, and enterprise software. Delivered by Anshul
              Bhardwaj (Full-Stack Architect) and Ria Sekhri (UI/UX Product
              Engineer).
            </p>
            <p>
              <strong>Services:</strong> Custom Web Application Development,
              Multi-Tenant SaaS Platform Engineering, Mobile Application
              Development (React Native), Enterprise Software &amp; Internal
              Tools
            </p>
            <p>
              <strong>Tech Stack:</strong> React, Next.js, TypeScript, Node.js,
              PostgreSQL, Supabase, Vercel, AWS
            </p>
            <p>
              Contact:{" "}
              <a href="mailto:elitempire.in@gmail.com">
                elitempire.in@gmail.com
              </a>{" "}
              |{" "}
              <a href="https://wa.me/919910408544">+91 9910408544 (WhatsApp)</a>
            </p>
          </div>
        </noscript>
      </body>
    </html>
  );
}
