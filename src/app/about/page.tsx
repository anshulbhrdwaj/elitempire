import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Umang Bhardwaj and Ria Sekhri — the engineering & design duo behind Auralytics. We build apps, webapps, software, and SaaS platforms.",
  openGraph: {
    title: "About Us | Auralytics",
    description: "Meet the duo behind Auralytics: Umang Bhardwaj and Ria Sekhri. We build apps, webapps, software, and SaaS platforms.",
    url: "https://auralytics.in/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
