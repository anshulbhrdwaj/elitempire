import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Marquee from "@/components/home/Marquee";
import Services from "@/components/home/Services";
import WorkPreview from "@/components/home/WorkPreview";
import Manifesto from "@/components/home/Manifesto";
import Testimonials from "@/components/home/Testimonials";
import TeamSection from "@/components/home/TeamSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Marquee />
      <Services />
      <WorkPreview />
      <Manifesto />
      <Testimonials />
      <TeamSection />
      <CTASection />
    </>
  );
}
