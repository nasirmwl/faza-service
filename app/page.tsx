import type { Metadata } from "next";
import {
  AboutSection,
  BudgetCta,
  FaqSection,
  Hero,
  HomeTrustBar,
  PricingSection,
  QuoteSection,
  ServicesSection,
  TestimonialsSection,
  WhyUsSection,
} from "@/components/home";
import { HomeOpeningHighlight } from "@/components/home-opening-highlight";
import { JsonLd } from "@/components/json-ld";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <HomeOpeningHighlight />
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
        <PricingSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <BudgetCta />
      </RevealOnScroll>
      <RevealOnScroll>
        <FaqSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <QuoteSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <TestimonialsSection />
      </RevealOnScroll>
    </>
  );
}
