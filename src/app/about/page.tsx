import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Umang Bhardwaj (Developer) and Ria Sekhri (Marketer) — the duo behind Auralytics. We build digital products and marketing systems that compound.",
  openGraph: {
    title: "About Us | Auralytics",
    description: "Meet the duo behind Auralytics: Umang Bhardwaj and Ria Sekhri. We build digital products and marketing systems that scale.",
    url: "https://auralytics.in/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
