import type { Metadata } from "next";
import {
  AboutSection,
  BudgetCta,
  Hero,
  HomeTrustBar,
  ServicesSection,
  WhyUsSection,
} from "@/components/home";
import { RevealOnScroll } from "@/components/reveal-on-scroll";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <RevealOnScroll>
        <ServicesSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <WhyUsSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <AboutSection />
      </RevealOnScroll>
      <HomeTrustBar />
      <RevealOnScroll>
        <BudgetCta />
      </RevealOnScroll>
    </>
  );
}
