import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Umang Bhardwaj and Ria Sekhri — the engineering & design duo behind Elitempire. We build apps, webapps, software, and SaaS platforms.",
  openGraph: {
    title: "About Us | Elitempire",
    description: "Meet the duo behind Elitempire: Umang Bhardwaj and Ria Sekhri. We build apps, webapps, software, and SaaS platforms.",
    url: "https://elitempire.in/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
