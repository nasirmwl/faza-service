import type { Metadata } from "next";
import {
  AboutSection,
  BudgetCta,
  Hero,
  HomeFaq,
  ServiceAreaSection,
  ServicesSection,
  WhyUsSection,
} from "@/components/home";
import { GoogleReviews } from "@/components/google-reviews";
import { JsonLd } from "@/components/json-ld";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Rendered on each visit so Google review content is not stored.
export const dynamic = "force-dynamic";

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
      <RevealOnScroll>
        <GoogleReviews />
      </RevealOnScroll>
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
