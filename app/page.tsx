import {
  AboutSection,
  BudgetCta,
  Hero,
  HomeTrustBar,
  PricingSection,
  QuoteSection,
  ServicesSection,
  TestimonialsSection,
  WhyUsSection,
} from "@/components/home";
import { HomeOpeningHighlight } from "@/components/home-opening-highlight";
import { RevealOnScroll } from "@/components/reveal-on-scroll";

export default function Home() {
  return (
    <>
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
        <QuoteSection />
      </RevealOnScroll>
      <RevealOnScroll>
        <TestimonialsSection />
      </RevealOnScroll>
    </>
  );
}
