import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import TrustBar from '@/components/home/TrustBar';
import StickyServices from '@/components/home/StickyServices';
import HorizontalWork from '@/components/home/HorizontalWork';
import Manifesto from '@/components/home/Manifesto';
import Process from '@/components/home/Process';
import Testimonials from '@/components/home/Testimonials';
import TeamSection from '@/components/home/TeamSection';
import FAQSection from '@/components/home/FAQSection';
import CTASection from '@/components/home/CTASection';

export const metadata: Metadata = {
  title: 'Elitempire — Custom Web Application & SaaS Development Studio',
  description:
    'Hire Elitempire to design, build, and scale custom web applications, SaaS platforms, and enterprise software. Fast turnaround, clean architectures, and high-impact digital products.',
  openGraph: {
    title: 'Elitempire — Custom Web Application & SaaS Development Studio',
    description:
      'Top-tier web development and software engineering studio by Anshul Bhardwaj & Ria Sekhri. We build high-converting web apps, SaaS platforms, and custom software.',
    url: 'https://elitempire.in',
  },
  twitter: {
    title: 'Elitempire — Custom Web Application & SaaS Development Studio',
    description:
      'Top-tier web development and software engineering studio by Anshul Bhardwaj & Ria Sekhri. We build high-converting web apps, SaaS platforms, and custom software.',
  },
};

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero — centered layout, WebGL sphere, stat strip */}
      <Hero />

      {/* Section 2: Trust bar — marquee */}
      <TrustBar />

      {/* Section 3: Services — Sticky stack */}
      <StickyServices />

      {/* Section 4: Work — Horizontal pan */}
      <HorizontalWork />

      {/* Section 5: Manifesto / Stat grid */}
      <Manifesto />

      {/* Section 6: Process — accordion reveal */}
      <Process />

      {/* Section 7: Testimonials — quote grid */}
      <Testimonials />

      {/* Section 8: Team — portrait & founders */}
      {/* <TeamSection /> */}

      {/* Section 9: FAQ — hairline accordion */}
      <FAQSection />

      {/* Section 10: CTA — full-bleed with orb */}
      <CTASection />
    </>
  );
}
