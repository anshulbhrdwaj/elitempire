import type { Metadata } from "next";
import localFont from "next/font/local";
import { DM_Sans, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/layout/Cursor";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import SmoothScroll from "@/components/layout/SmoothScroll";
import JsonLd from "@/components/seo/JsonLd";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const canterbury = localFont({
  src: "../../public/fonts/Canterbury.ttf",
  variable: "--font-canterbury",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Elitempire | Apps, Web Apps, Software & SaaS Studio",
    template: "%s | Elitempire",
  },
  description:
    "Elitempire is a high-performance software engineering studio by Umang Bhardwaj & Ria Sekhri. We build apps, web applications, custom software, and SaaS platforms.",
  icons: {
    icon: "/favicon-transparent.png",
    shortcut: "/favicon-transparent.png",
    apple: "/logo-transparent.png",
  },
  keywords: [
    "Elitempire",
    "Elitempire Software Studio",
    "Web Application Engineering",
    "Custom SaaS Development",
    "Mobile Application Studio",
    "Software Engineering Agency",
    "Next.js Development Studio",
    "React Native Mobile Apps",
    "Product Design & UI UX",
    "Umang Bhardwaj",
    "Ria Sekhri",
    "Full Stack Architecture",
    "Enterprise Software Solutions"
  ],
  authors: [
    { name: "Umang Bhardwaj", url: "https://elitempire.in/team" },
    { name: "Ria Sekhri", url: "https://elitempire.in/team" },
  ],
  creator: "Elitempire",
  publisher: "Elitempire Studio",
  metadataBase: new URL("https://elitempire.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://elitempire.in",
    title: "Elitempire | Apps, Web Apps, Software & SaaS Studio",
    description: "We build apps, web applications, custom software, and SaaS platforms.",
    siteName: "Elitempire",
    images: [
      {
        url: "/logo-transparent.png",
        width: 1200,
        height: 630,
        alt: "Elitempire Studio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elitempire | Apps, Web Apps, Software & SaaS Studio",
    description: "We build apps, web applications, custom software, and SaaS platforms.",
    images: ["/logo-transparent.png"],
    creator: "@elitempire",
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
  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_TAG", // Placeholder
  },
};

import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`antialiased ${dmSans.variable} ${jetbrainsMono.variable} ${outfit.variable} ${canterbury.variable}`}
    >
      <head>
        <JsonLd />
      </head>
      <body className="bg-[var(--bg)] text-[var(--text-primary)] overflow-x-hidden" suppressHydrationWarning>
        <LanguageProvider>
          <SmoothScroll>
            <Cursor />
            <NoiseOverlay />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
