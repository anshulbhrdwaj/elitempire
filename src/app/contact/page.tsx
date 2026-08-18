import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Elitempire. Ready to build a web app, mobile app, software, or SaaS platform? Start a project with us today.",
  openGraph: {
    title: "Contact Us | Elitempire",
    description: "Get in touch with Elitempire. Let's build something unforgettable together.",
    url: "https://elitempire.in/contact",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
