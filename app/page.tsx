import {
  AboutSection,
  BudgetCta,
  Hero,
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
        <AboutSection />
      </RevealOnScroll>
      <RevealOnScroll delay={80}>
        <WhyUsSection />
      </RevealOnScroll>
      <RevealOnScroll delay={80}>
        <ServicesSection />
      </RevealOnScroll>
      <RevealOnScroll delay={80}>
        <PricingSection />
      </RevealOnScroll>
      <RevealOnScroll delay={80}>
        <BudgetCta />
      </RevealOnScroll>
      <RevealOnScroll delay={80}>
        <QuoteSection />
      </RevealOnScroll>
      <RevealOnScroll delay={80}>
        <TestimonialsSection />
      </RevealOnScroll>
    </>
  );
}
