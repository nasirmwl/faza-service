import type { Metadata } from "next";
import { PageHero } from "@/components/home";
import { QuoteForm } from "@/components/quote-form";
import { Container } from "@/components/ui";
import { EnvelopeIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact a Fairfax Plumber",
  description:
    "Call (571) 309-2341 or email fazaplumbing@gmail.com. Faza Service is in Fairfax, Virginia and replies the same business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact our expert plumber today"
        description="Call, email, or send a project brief. We’ll get back the same business day."
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-6">
              <div className="rounded-[24px] border border-line bg-white p-8">
                <div className="mb-3 flex items-center gap-3">
                  <EnvelopeIcon className="h-6 w-6 text-accent" />
                  <h2 className="text-[22px] font-bold">Email</h2>
                </div>
                <a href={`mailto:${site.email}`} className="text-lg font-medium hover:text-ink">
                  {site.email}
                </a>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-8">
                <div className="mb-3 flex items-center gap-3">
                  <PhoneIcon className="h-6 w-6 text-accent" />
                  <h2 className="text-[22px] font-bold">Phone</h2>
                </div>
                <a href={site.phoneHref} className="text-lg font-medium hover:text-ink">
                  {site.phone}
                </a>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-8">
                <div className="mb-3 flex items-center gap-3">
                  <PinIcon className="h-6 w-6 text-accent" />
                  <h2 className="text-[22px] font-bold">Our location</h2>
                </div>
                <address className="text-lg not-italic">{site.location}</address>
              </div>
            </div>
            <QuoteForm />
          </div>
        </Container>
      </section>
    </>
  );
}
