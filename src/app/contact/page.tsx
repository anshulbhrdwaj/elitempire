import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Auralytics. Ready to build a high-converting web app or marketing system? Start a project with us today.",
  openGraph: {
    title: "Contact Us | Auralytics",
    description: "Get in touch with Auralytics. Let's build something unforgettable together.",
    url: "https://auralytics.in/contact",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
