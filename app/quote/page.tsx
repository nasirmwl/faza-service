import type { Metadata } from "next";
import Image from "next/image";
import { SiteQuoteForm } from "@/components/site-quote-form";
import { Badge, Container } from "@/components/ui";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { quote } = await getContent();

  return {
    title: quote.seoTitle,
    description: quote.seoDescription,
    alternates: { canonical: "/quote" },
  };
}

export default async function QuotePage() {
  const { quote, settings } = await getContent();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src={quote.backgroundDesktop}
          alt=""
          fill
          unoptimized
          className="hidden object-cover object-bottom sm:block"
          sizes="100vw"
        />
        <Image
          src={quote.backgroundMobile}
          alt=""
          fill
          unoptimized
          className="object-cover object-center sm:hidden"
          sizes="100vw"
        />
      </div>

      <section className="relative px-6 pt-12 pb-4 md:pt-20 md:pb-6">
        <div className="mx-auto max-w-[760px] text-center">
          <Badge className="mb-6">{quote.badge}</Badge>
          <h1 className="mx-auto max-w-[760px] text-[42px] font-extrabold leading-[1.12] md:text-[56px]">
            {quote.title}
          </h1>
          <p className="mx-auto mt-5 max-w-[560px]">
            {quote.text.replace("{phone}", settings.phone)}
          </p>
        </div>
      </section>

      <section className="relative pb-20 pt-8 md:pb-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SiteQuoteForm glass />
          </div>
        </Container>
      </section>
    </div>
  );
}
