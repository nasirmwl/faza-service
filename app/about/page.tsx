import type { Metadata } from "next";
import Image from "next/image";
import { AboutSection, PageHero, WhyUsSection } from "@/components/home";
import { Button, Container } from "@/components/ui";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getContent();

  return {
    title: about.seoTitle,
    description: about.seoDescription,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const { about } = await getContent();

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        description={about.description}
        tagline={about.tagline}
        points={about.points}
      />
      <AboutSection />
      <WhyUsSection />
      <section className="pb-24">
        <Container>
          <div className="overflow-hidden rounded-[24px] border border-white bg-ice">
            <div className="grid items-center lg:grid-cols-2">
              <div className="p-10 md:p-16">
                <h2 className="mb-5 text-[34px] font-extrabold md:text-[42px]">
                  {about.ctaTitle}
                </h2>
                <p className="mb-8">
                  {about.ctaText}
                </p>
                <Button href="/quote" arrow>
                  {about.ctaButton}
                </Button>
              </div>
              <div className="relative min-h-[320px]">
                <Image
                  src={about.ctaImage}
                  alt={about.ctaImageAlt}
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
