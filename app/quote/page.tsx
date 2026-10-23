import type { Metadata } from "next";
import Image from "next/image";
import { QuoteForm } from "@/components/quote-form";
import { Badge, Container } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Plumbing Quote in Fairfax",
  description:
    "Request a plumbing quote in Fairfax, VA. Tell Faza Service what you need and get a clear estimate before any work starts. Call (571) 309-2341.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src="/assets/images/testimonials-bg.jpg"
          alt=""
          fill
          unoptimized
          className="hidden object-cover object-bottom sm:block"
          sizes="100vw"
        />
        <Image
          src="/assets/images/testimonials-bg-mobile.jpg"
          alt=""
          fill
          unoptimized
          className="object-cover object-center sm:hidden"
          sizes="100vw"
        />
      </div>

      <section className="relative px-6 pt-12 pb-4 md:pt-20 md:pb-6">
        <div className="mx-auto max-w-[760px] text-center">
          <Badge className="mb-6">Get a quote</Badge>
          <h1 className="mx-auto max-w-[760px] text-[42px] font-extrabold leading-[1.12] md:text-[56px]">
            Get a clear plumbing quote today
          </h1>
          <p className="mx-auto mt-5 max-w-[560px]">
            Call {site.phone} or send the form — we’ll reply with a clear estimate.
          </p>
        </div>
      </section>

      <section className="relative pb-20 pt-8 md:pb-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <QuoteForm glass />
          </div>
        </Container>
      </section>
    </div>
  );
}
