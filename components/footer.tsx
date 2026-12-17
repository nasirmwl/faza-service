import Image from "next/image";
import Link from "next/link";
import { Button, Container } from "./ui";
import { ArrowRight } from "./icons";
import { nav } from "@/lib/site";
import { getContent } from "@/lib/content";
import { phoneHref } from "@/lib/content-defaults";

export async function Footer() {
  const { footer, services, settings } = await getContent();

  return (
    <footer className="relative overflow-hidden bg-[#12305f] text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] overflow-hidden mask-[linear-gradient(to_bottom,transparent_0%,black_42%)] md:h-[64%]">
        <Image
          src={footer.backgroundMobile}
          alt=""
          fill
          unoptimized
          className="scale-125 object-cover object-[center_78%] blur-md md:hidden"
          sizes="100vw"
        />
        <Image
          src={footer.backgroundDesktop}
          alt=""
          fill
          unoptimized
          className="hidden scale-125 object-cover object-[center_74%] blur-md md:block"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 -mb-10 pt-6">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-accent px-[38px] py-[38px] text-ink md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-[30px] font-bold leading-[1.2] md:text-[36px]">
                {footer.title}
              </h2>
              <p className="mt-3 text-lg leading-[1.5] !text-[#04102a]">
                {footer.text}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/quote" arrow className="!border-[#102445] !bg-[#102445] !text-white">
                {footer.button}
              </Button>
              <a
                href={phoneHref(settings.phone)}
                className="inline-flex items-center justify-center rounded-xl border border-[#102445] bg-[#102445] px-[38px] py-[26px] text-lg font-bold leading-none !text-white"
              >
                Call {settings.phone}
              </a>
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative z-10 pt-28 pb-10">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.2fr_1fr]">
          <div>
            <p className="mb-4 text-lg font-bold">{footer.menuTitle}</p>
            <div className="grid gap-y-3">
              {[...nav, { href: "/service-area", label: "Service area" }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-lg font-medium text-white/80 transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-lg font-bold">{footer.servicesTitle}</p>
            <div className="grid gap-y-3 sm:grid-cols-2 sm:gap-x-8">
              {services.items.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="text-[15px] font-medium text-white/80 transition-colors hover:text-accent"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-lg font-bold">{footer.contactTitle}</p>
            <p className="mb-1 text-white/70">{footer.emailLabel}</p>
            <a href={`mailto:${settings.email}`} className="mb-5 block text-lg font-bold hover:text-accent">
              {settings.email}
            </a>
            <p className="mb-1 text-white/70">{footer.phoneLabel}</p>
            <a href={phoneHref(settings.phone)} className="mb-5 block text-lg font-bold hover:text-accent">
              {settings.phone}
            </a>
            <p className="mb-1 text-white/70">{footer.locationLabel}</p>
            <address className="text-lg font-bold not-italic">{settings.location}</address>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center">
          <p>Copyright © {new Date().getFullYear()} {footer.copyright}</p>
          <Link href="/contact" className="inline-flex items-center gap-2 font-medium text-white hover:text-accent">
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
