import type { Metadata } from "next";
import { PageHero } from "@/components/home";
import { QuoteForm } from "@/components/quote-form";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Request a budget for your next Faza Service home repair project.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title="Get a budget today for your new project"
        description={`Call ${site.phone} or send the form — we’ll reply with a clear estimate.`}
      />
      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <QuoteForm />
          </div>
        </Container>
      </section>
    </>
  );
}
