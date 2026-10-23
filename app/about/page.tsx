import type { Metadata } from "next";
import Image from "next/image";
import { AboutSection, PageHero, WhyUsSection } from "@/components/home";
import { Button, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Our Fairfax Plumber",
  description:
    "Faza Service is a Fairfax, Virginia plumber focused on honest pricing, clear communication, and careful work in your home.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Local Service. Personal Care."
        description="Faza Service is a Fairfax plumber here for reliable work, honest pricing, and attention to every detail."
        tagline="Your home deserves quality work."
      />
      <AboutSection />
      <WhyUsSection />
      <section className="pb-24">
        <Container>
          <div className="overflow-hidden rounded-[24px] bg-ice">
            <div className="grid items-center lg:grid-cols-2">
              <div className="p-10 md:p-16">
                <h2 className="mb-5 text-[34px] font-extrabold md:text-[42px]">
                  Ready when you are
                </h2>
                <p className="mb-8">
                  Tell us what needs fixing. We’ll inspect, quote, and schedule
                  a visit that fits your week.
                </p>
                <Button href="/quote" arrow>
                  Get a quote
                </Button>
              </div>
              <div className="relative min-h-[320px]">
                <Image
                  src="/assets/images/hero-plumber.jpg"
                  alt="Faza Service technician"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
