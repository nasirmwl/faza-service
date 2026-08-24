import type { Metadata } from "next";
import Image from "next/image";
import { AboutSection, PageHero, WhyUsSection } from "@/components/home";
import { Button, Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `Faza Service has been delivering professional home repairs for ${site.years} years.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A professional team you can trust with your home"
        description="Twenty years of repairs, renovations, and happy homeowners — that’s the Faza Service story."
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
                  src="/assets/images/hero-worker.png"
                  alt="Faza Service technician"
                  fill
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
