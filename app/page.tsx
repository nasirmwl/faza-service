import {
  AboutSection,
  BlogSection,
  BudgetCta,
  Hero,
  PricingSection,
  QuoteSection,
  ServicesSection,
  TestimonialsSection,
  WhyUsSection,
} from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <WhyUsSection />
      <ServicesSection />
      <PricingSection />
      <BudgetCta />
      <QuoteSection />
      <TestimonialsSection />
      <BlogSection />
    </>
  );
}
