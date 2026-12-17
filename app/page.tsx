import type { Metadata } from "next";
import {
  AboutSection,
  BudgetCta,
  Hero,
  HomeFaq,
  HomeTrustBar,
  ServiceAreaSection,
  ServicesSection,
  WhyUsSection,
} from "@/components/home";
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
        <ServiceAreaSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <HomeFaq />
      </RevealOnScroll>
      <RevealOnScroll>
        <BudgetCta />
      </RevealOnScroll>
    </>
  );
}
