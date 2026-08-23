import {
  AboutSection,
  BlogSection,
  BudgetCta,
  Hero,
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
      <BudgetCta />
      <TestimonialsSection />
      <BlogSection />
    </>
  );
}
