import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/layout/Cursor";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import SmoothScroll from "@/components/layout/SmoothScroll";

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

const canterbury = localFont({
  src: "../../public/fonts/Canterbury.ttf",
  variable: "--font-canterbury",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Auralytics | Digital Product & Growth Studio",
    template: "%s | Auralytics",
  },
  description:
    "Auralytics is an Awwwards-winning level development and marketing studio by Umang Bhardwaj & Ria Sekhri. We build high-performance SaaS, web applications, and growth marketing systems that scale.",
  keywords: [
    "Web Development",
    "Growth Marketing",
    "Next.js Agency",
    "Digital Studio",
    "SaaS Development",
    "SEO Agency India",
    "React Native Development",
    "UI/UX Design",
    "Umang Bhardwaj",
    "Ria Sekhri",
  ],
  authors: [
    { name: "Umang Bhardwaj", url: "https://auralytics.in/team" },
    { name: "Ria Sekhri", url: "https://auralytics.in/team" },
  ],
  creator: "Auralytics",
  publisher: "Auralytics Studio",
  metadataBase: new URL("https://auralytics.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://auralytics.in",
    title: "Auralytics | Digital Product & Growth Studio",
    description: "We build digital products and marketing systems that compound.",
    siteName: "Auralytics",
    images: [
      {
        url: "/og-image.jpg", // Create an OG image in public folder later
        width: 1200,
        height: 630,
        alt: "Auralytics Studio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auralytics | Digital Product & Growth Studio",
    description: "We build digital products and marketing systems that compound.",
    images: ["/og-image.jpg"],
    creator: "@auralytics",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`antialiased ${dmSans.variable} ${jetbrainsMono.variable} ${canterbury.variable}`}
    >
      <body className="bg-[var(--bg)] text-[var(--text-primary)] overflow-x-hidden">
        <SmoothScroll>
          <Cursor />
          <NoiseOverlay />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
