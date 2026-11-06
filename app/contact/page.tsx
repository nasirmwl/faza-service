import type { Metadata } from "next";
import { PageHero } from "@/components/home";
import { SiteQuoteForm } from "@/components/site-quote-form";
import { Container } from "@/components/ui";
import { EnvelopeIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { getContent } from "@/lib/content";
import { phoneHref } from "@/lib/content-defaults";

export async function generateMetadata(): Promise<Metadata> {
  const { contact } = await getContent();

  return {
    title: contact.seoTitle,
    description: contact.seoDescription,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const { contact, settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow={contact.eyebrow}
        title={contact.title}
        description={contact.description}
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-6">
              <div className="rounded-[24px] border border-line bg-white p-8">
                <div className="mb-3 flex items-center gap-3">
                  <EnvelopeIcon className="h-6 w-6 text-accent" />
                  <h2 className="text-[22px] font-bold">{contact.emailLabel}</h2>
                </div>
                <a href={`mailto:${settings.email}`} className="text-lg font-medium hover:text-ink">
                  {settings.email}
                </a>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-8">
                <div className="mb-3 flex items-center gap-3">
                  <PhoneIcon className="h-6 w-6 text-accent" />
                  <h2 className="text-[22px] font-bold">{contact.phoneLabel}</h2>
                </div>
                <a href={phoneHref(settings.phone)} className="text-lg font-medium hover:text-ink">
                  {settings.phone}
                </a>
              </div>
              <div className="rounded-[24px] border border-line bg-white p-8">
                <div className="mb-3 flex items-center gap-3">
                  <PinIcon className="h-6 w-6 text-accent" />
                  <h2 className="text-[22px] font-bold">{contact.locationLabel}</h2>
                </div>
                <address className="text-lg not-italic">{settings.location}</address>
              </div>
            </div>
            <SiteQuoteForm />
          </div>
        </Container>
      </section>
    </>
  );
}
