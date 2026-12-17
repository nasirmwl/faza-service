import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/home";
import { Button, Container } from "@/components/ui";
import { getContent } from "@/lib/content";
import { phoneHref } from "@/lib/content-defaults";
import { serviceAreas } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing Service Area in Northern Virginia",
  description:
    "Faza Service visits homes in Fairfax, Arlington, Ashburn, Manassas, Sterling, Woodbridge, Vienna, and nearby Northern Virginia. Call (571) 309-2341.",
  alternates: { canonical: "/service-area" },
};

export default async function ServiceAreaPage() {
  const { settings } = await getContent();

  return (
    <>
      <PageHero
        eyebrow="Service area"
        title="Plumbing visits across Northern Virginia"
        description="Faza Service comes to your home. These communities are places we visit, not separate offices."
      />
      <section className="py-20">
        <Container>
          <ul className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-2xl border border-[#e6b43d] bg-accent px-5 py-4 text-lg font-bold !text-[#04102a]"
              >
                {area}, VA
              </li>
            ))}
          </ul>
          <p className="mb-8 max-w-3xl text-lg">
            Call {settings.phone} or request an estimate and we will confirm whether we can schedule the visit. Work includes drain cleaning, water heater repair and installation, faucet replacement, toilet repair, PRV installation, sump pumps, and garbage disposals.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={phoneHref(settings.phone)}
              className="inline-flex items-center justify-center rounded-xl border border-accent bg-accent px-[38px] py-[26px] text-lg font-bold leading-none text-navy"
            >
              Call {settings.phone}
            </a>
            <Button href="/quote" variant="secondary">
              Request an estimate
            </Button>
            <Link href="/services" className="inline-flex items-center px-2 text-lg font-bold text-blue">
              View services
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
