import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Container } from "@/components/ui";
import {
  CheckIcon,
  EnvelopeIcon,
  HeadsetIcon,
  PhoneIcon,
} from "@/components/icons";
import { faqs, plans, services, site } from "@/lib/site";
import { Testimonials } from "@/components/testimonials";
import { QuoteForm } from "@/components/quote-form";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-0">
      <div className="relative mx-auto max-w-[1395px] overflow-hidden rounded-b-[24px] bg-white">
        <div className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[820px]">
          <div
            className="hero-load-item absolute inset-0"
            style={{ ["--hero-delay" as string]: "200ms" }}
          >
            <picture className="absolute inset-0 block">
              <source
                media="(max-width: 639px)"
                srcSet="/assets/images/mobile-hero-cover.jpeg"
              />
              <img
                src="/assets/images/hero-cover.jpg"
                alt="Faza Service plumber with branded service van"
                fetchPriority="high"
                className="h-full w-full object-cover object-center sm:object-[72%_top] lg:object-[56%_center]"
              />
            </picture>
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-[0%] via-navy/25 via-[45%] to-navy/92 to-[100%] lg:hidden"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-white/92 via-white/50 via-[38%] to-transparent to-[52%] lg:block"
            aria-hidden
          />
          <Container className="relative z-10 flex min-h-[560px] flex-col justify-end pb-6 pt-6 sm:min-h-[640px] sm:pb-10 lg:min-h-[820px] lg:justify-center lg:py-[120px] lg:pl-16 lg:pr-8 xl:pl-20">
            <div className="w-full max-w-[590px] text-left">
              <div
                className="hero-load-item mb-4 hidden sm:mb-5 sm:block"
                style={{ ["--hero-delay" as string]: "40ms" }}
              >
                <Badge className="!border !border-accent/60 !bg-accent !px-4 !py-2.5 !text-sm !text-navy shadow-[0_8px_24px_rgba(255,206,81,0.4)] sm:!px-5 sm:!py-3 sm:!text-base">
                  Limited time — new customers
                </Badge>
              </div>
              <h1
                className="hero-load-item mb-3 text-[26px] font-extrabold leading-[1.12] !text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:mb-[18px] sm:text-[44px] sm:leading-[1.07] md:text-[64px] lg:text-[72px] lg:!text-ink lg:drop-shadow-none"
                style={{ ["--hero-delay" as string]: "120ms" }}
              >
                Reliable Plumbing in Fairfax
              </h1>
              <p
                className="hero-load-item mb-5 text-[15px] leading-[1.5] text-white/90 sm:mb-4 sm:text-lg sm:leading-[1.67] lg:text-muted"
                style={{ ["--hero-delay" as string]: "220ms" }}
              >
                Quality plumbing for Fairfax homes. Fair prices. Work you can trust.
              </p>
              <p
                className="hero-load-item hero-promo-line mb-6 hidden rounded-2xl border border-accent/50 bg-white px-4 py-3 text-sm font-semibold leading-[1.5] text-navy sm:mb-10 sm:block sm:text-base lg:bg-white/70 lg:backdrop-blur-sm"
                style={{ ["--hero-delay" as string]: "320ms" }}
              >
                40% OFF Your First Service Call — Up to $100 off. New customers
                only.
              </p>
              <div
                className="hero-load-item flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
                style={{ ["--hero-delay" as string]: "420ms" }}
              >
                <Button
                  href="/quote"
                  arrow
                  className="hero-primary-cta w-full !px-6 !py-[18px] !text-base sm:w-auto sm:!px-[38px] sm:!py-[26px] sm:!text-lg"
                >
                  Get a quote
                </Button>
                <Button
                  href="/about"
                  variant="secondary"
                  className="w-full !border-white !px-6 !py-[18px] !text-base !text-white hover:!border-accent hover:!bg-accent hover:!text-navy sm:w-auto sm:!px-[38px] sm:!py-[26px] sm:!text-lg lg:!border-ink lg:!text-ink lg:hover:!border-navy lg:hover:!bg-navy lg:hover:!text-white"
                >
                  More about us
                </Button>
              </div>
            </div>
          </Container>
        </div>
      </div>

      <Container className="relative z-10 mt-4 md:-mt-10">
        <div className="grid overflow-hidden rounded-[24px] border border-line bg-white lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:items-stretch">
          <div className="flex flex-col justify-start border-b border-line bg-paper/40 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_6px_18px_rgba(26,56,106,0.07)] ring-1 ring-line/80">
                <HeadsetIcon className="h-6 w-6 text-accent" />
              </span>
              <div className="min-w-0">
                <p className="mb-0.5 text-[11px] font-bold uppercase tracking-wide text-navy md:text-xs">
                  Talk to us
                </p>
                <h2 className="text-lg font-bold leading-none text-ink md:text-xl">
                  Contact us
                </h2>
              </div>
            </div>
            <p className="mb-3 text-[13px] leading-snug text-muted md:mb-4 md:text-sm">
              Questions about a repair or quote? Call or email — we&apos;re happy to help.
            </p>
            <div className="space-y-2">
              {[
                {
                  href: `mailto:${site.email}`,
                  label: "Email",
                  value: site.email,
                  icon: EnvelopeIcon,
                },
                {
                  href: site.phoneHref,
                  label: "Phone",
                  value: site.phone,
                  icon: PhoneIcon,
                },
              ].map(({ href, label, value, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="group grid h-[3.75rem] grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-3 rounded-xl border border-line bg-white px-3 transition hover:border-blue/40 hover:shadow-[0_8px_22px_rgba(26,56,106,0.07)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ice transition group-hover:bg-navy">
                    <Icon className="h-4 w-4 text-accent transition group-hover:text-white" />
                  </span>
                  <span className="min-w-0">
                    <span className="mb-1 block text-[11px] font-bold uppercase leading-none tracking-wide text-navy">
                      {label}
                    </span>
                    <span className="block truncate text-sm font-semibold leading-tight text-ink group-hover:text-navy">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-start border-b border-line bg-ice p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-navy md:text-xs">
              {site.contactStripPromo.eyebrow}
            </p>
            <p className="mb-2 max-w-[22rem] text-xl font-extrabold leading-tight text-navy md:text-[22px] lg:text-2xl">
              {site.contactStripPromo.title}
            </p>
            <p className="mb-4 text-sm text-muted md:text-[15px]">
              {site.contactStripPromo.detail}
            </p>
            <ul className="space-y-2.5">
              {site.contactStripHighlights.map((item) => (
                <li
                  key={item}
                  className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-x-3 text-sm md:text-[15px]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-accent">
                    <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                  </span>
                  <span className="leading-tight text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex h-full flex-col items-center justify-center bg-accent p-6 text-center sm:p-8 lg:p-10">
            <h2 className="mb-5 max-w-[340px] text-[28px] font-extrabold leading-[1.2] text-navy md:mb-6 md:max-w-[380px] md:text-[34px] lg:text-[38px]">
              Contact our expert plumber today!
            </h2>
            <Button href="/quote" variant="black" arrow size="md">
              Get a quote
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="py-20 lg:py-[120px]">
      <Container>
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          <p className="text-lg font-bold text-navy lg:hidden">About</p>
          <div className="overflow-hidden rounded-[24px]">
            <Image
              src="/assets/images/about-faza-faucet.jpg"
              alt="Faza Service plumber installing a bathroom faucet"
              width={1180}
              height={900}
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-4 hidden text-lg font-bold text-navy lg:block">About</p>
            <h2 className="mb-6 max-w-[540px] text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              Plumbing You Can Count On
            </h2>
            <p className="mb-5">
              At Faza Service, we believe good plumbing service starts with
              honesty, quality work, and respect for your home.
            </p>
            <p className="mb-10">
              We provide dependable residential plumbing in Fairfax, with clear
              communication, fair pricing, and attention to detail.
            </p>
            <Button href="/about" arrow>
              About us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function WhyUsSection() {
  return (
    <section className="py-20 lg:py-[100px]">
      <Container>
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-16">
          <p className="text-lg font-bold text-navy lg:hidden">Why us?</p>
          <div className="relative min-h-[280px] overflow-hidden rounded-[24px] sm:min-h-[360px] lg:order-2 lg:h-full lg:min-h-[300px]">
            <Image
              src="/assets/images/about-team.jpg"
              alt="Professional Faza Service team"
              fill
              unoptimized
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center lg:order-1">
            <p className="mb-6 hidden text-lg font-bold text-navy lg:mb-8 lg:block">
              Why us?
            </p>
            <div className="mb-8 space-y-7 lg:mb-10 lg:space-y-8">
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img
                    src="/assets/icons/fast-reliable.svg"
                    alt=""
                    className="h-[28px] w-[28px] shrink-0 object-contain"
                  />
                </div>
                <div className="pt-0.5">
                  <h3 className="mb-2 text-xl font-bold sm:text-2xl">Reliable & On Time</h3>
                  <p>
                    Clear communication, flexible scheduling, and dependable
                    service.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img
                    src="/assets/icons/trained-team.svg"
                    alt=""
                    className="h-[28px] w-[28px] shrink-0 object-contain"
                  />
                </div>
                <div className="pt-0.5">
                  <h3 className="mb-2 text-xl font-bold sm:text-2xl">Honest & Fair</h3>
                  <p>Upfront pricing with no unnecessary surprises.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img
                    src="/assets/icons/quality-work.svg"
                    alt=""
                    className="h-[28px] w-[28px] shrink-0 object-contain"
                  />
                </div>
                <div className="pt-0.5">
                  <h3 className="mb-2 text-xl font-bold sm:text-2xl">Quality Work</h3>
                  <p>
                    We take pride in every job and treat your home with care.
                  </p>
                </div>
              </div>
            </div>
            <Button href="/quote" arrow className="w-fit">
              Get a quote
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServicesSection({ hideIntro = false }: { hideIntro?: boolean }) {
  return (
    <section className="rounded-t-[24px] bg-paper pt-20 pb-12 lg:pt-[120px] lg:pb-14">
      <Container>
        {hideIntro ? null : (
        <div className="mx-auto mb-16 max-w-[640px] text-center">
          <p className="mb-4 text-lg font-bold text-navy">Our Services</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            Plumbing Services
          </h2>
          <p>
            Reliable plumbing for Fairfax homes, from small repairs to essential
            replacements.
          </p>
        </div>
        )}
        <div className="grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_8px_rgba(22,28,36,0.06)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[24px]"
            >
              <div className="relative h-[112px] overflow-hidden sm:h-[220px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 388px"
                />
              </div>
              <div className="relative flex flex-1 flex-col px-3 pb-4 pt-9 text-center sm:px-[30px] sm:pb-[42px] sm:pt-[72px]">
                <div className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_rgba(22,28,36,0.08)] sm:h-[100px] sm:w-[100px] sm:rounded-3xl">
                  <img src={service.icon} alt="" className="h-8 w-8 sm:h-14 sm:w-14" />
                </div>
                <h3 className="mb-1 text-sm font-bold leading-tight sm:text-2xl">{service.title}</h3>
                <p className="mb-3 text-xs leading-snug sm:mb-6 sm:text-base sm:leading-normal">{service.excerpt}</p>
                <span className="mt-auto inline-flex items-center justify-center gap-1.5 text-sm font-bold text-blue sm:gap-2 sm:text-base">
                  Learn more
                  <span aria-hidden className="text-base leading-none sm:text-xl">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button href="/services" arrow>
            Our services
          </Button>
        </div>
      </Container>
    </section>
  );
}

const trustBarStats = [
  { value: "Decade", label: "Rooted in local homes" },
  { value: "40%", label: "Off your first service call" },
  { value: "9", label: "Specialty plumbing services" },
  { value: "Clear", label: "Upfront pricing before we start" },
] as const;

export function HomeTrustBar() {
  return (
    <section className="border-y border-line bg-white py-10 lg:py-12">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {trustBarStats.map((item) => (
            <div key={item.label} className="text-center lg:text-left">
              <p className="mb-1 text-[32px] font-extrabold leading-none text-navy md:text-[36px]">
                {item.value}
              </p>
              <p className="text-sm leading-snug text-muted md:text-[15px]">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PricingSection({ hideIntro = false }: { hideIntro?: boolean }) {
  return (
    <section id="pricing" className="bg-paper pt-12 pb-20 lg:pt-14 lg:pb-[120px]">
      <Container>
        {hideIntro ? null : (
          <div className="mx-auto mb-16 max-w-[640px] text-center">
            <p className="mb-4 text-lg font-bold text-navy">Pricing</p>
            <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              Clear pricing for common plumbing services
            </h2>
            <p>
              Straightforward rates for diagnosis, maintenance, and drain
              cleaning. Additional repairs are quoted before work begins.
            </p>
          </div>
        )}
        <div className="grid items-stretch gap-7 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex h-full flex-col rounded-[24px] p-8 md:p-10 ${
                plan.featured
                  ? "bg-accent text-navy shadow-[0_16px_40px_rgba(255,206,81,0.28)] lg:-translate-y-4"
                  : "border border-line bg-white"
              }`}
            >
              {plan.featured ? (
                <span className="mb-5 inline-flex w-fit rounded-xl bg-navy px-4 py-2 text-sm font-bold text-white">
                  Most popular
                </span>
              ) : (
                <span className="mb-5 inline-flex w-fit rounded-xl bg-ice px-4 py-2 text-sm font-bold text-navy">
                  Package
                </span>
              )}
              <h3 className="mb-2 text-[26px] font-extrabold">{plan.name}</h3>
              <p className={plan.featured ? "mb-7 text-navy/75" : "mb-7"}>{plan.description}</p>
              <div className="mb-8 flex items-end gap-1">
                <span className="text-[18px] font-bold">$</span>
                <span className="text-[56px] font-extrabold leading-none">{plan.price}</span>
                {plan.unit ? (
                  <span className={`mb-2 ml-1 text-base font-medium ${plan.featured ? "text-navy/70" : "text-muted"}`}>
                    {plan.unit}
                  </span>
                ) : null}
              </div>
              {plan.features.length > 0 ? (
              <ul className="mb-10 flex flex-1 flex-col gap-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        plan.featured ? "bg-navy text-accent" : "bg-ice text-navy"
                      }`}
                    >
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className={plan.featured ? "font-medium text-navy" : ""}>{feature}</span>
                  </li>
                ))}
              </ul>
              ) : (
                <div className="mb-10 flex-1" />
              )}
              <Button
                href={`/quote?plan=${encodeURIComponent(plan.name)}`}
                variant={plan.featured ? "black" : "primary"}
                arrow
                className="w-full"
              >
                Choose {plan.name}
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-[15px] text-muted">
          Parts and additional repairs are quoted separately before work begins.
        </p>
      </Container>
    </section>
  );
}

export function BudgetCta() {
  return (
    <section className="bg-paper pb-20 lg:pb-[80px]">
      <Container className="max-w-[1395px] max-[390px]:px-4">
        <div className="relative overflow-hidden rounded-[24px] border border-navy/10 bg-[#12305f] px-4 py-8 text-white shadow-[0_24px_60px_rgba(26,56,106,0.22)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] sm:h-[52%]">
            <Image
              src="/assets/images/footer-bg.jpg"
              alt=""
              fill
              unoptimized
              className="object-cover object-[center_72%]"
              sizes="(max-width: 1395px) 100vw, 1395px"
            />
            <div className="absolute inset-x-0 top-0 h-[55%] bg-linear-to-b from-[#12305f] to-transparent" />
          </div>
          <div className="relative z-10 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12 xl:gap-16">
            <div className="min-w-0">
              <h2 className="mb-4 max-w-[520px] text-[26px] font-extrabold leading-[1.15] !text-white sm:text-[36px] md:text-[42px]">
                Get a clear quote for your plumbing job today
              </h2>
              <p className="mb-6 max-w-[480px] text-[15px] leading-relaxed text-white/80 sm:text-lg">
                {site.contactStripPromo.detail}. Tell us what you need — we&apos;ll
                respond with upfront pricing before any work starts.
              </p>
              <ul className="mb-8 space-y-2.5 lg:hidden">
                {site.contactStripHighlights.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-3 text-sm text-white/90 sm:text-[15px]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent ring-1 ring-white/15">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href="/quote"
                  arrow
                  className="w-full !px-5 !py-[18px] !text-base sm:w-auto sm:!px-[38px] sm:!py-[26px] sm:!text-lg"
                >
                  Get a quote
                </Button>
                <a
                  href={site.phoneHref}
                  className="inline-flex w-full min-w-0 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-[18px] text-base font-bold leading-none text-white transition hover:border-accent/50 hover:bg-white/10 sm:w-auto sm:px-[38px] sm:py-[26px] sm:text-lg"
                >
                  <PhoneIcon className="h-5 w-5 shrink-0 text-accent" />
                  <span className="truncate">Call {site.phone}</span>
                </a>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[20px] border border-white/12 bg-white/[0.07] p-4 backdrop-blur-sm sm:p-7 lg:p-8">
              <p className="mb-4 text-center text-sm font-bold uppercase tracking-wide text-white/70 sm:mb-5 lg:text-left">
                Reach us directly
              </p>
              <div className="mb-5 grid min-w-0 gap-3 sm:mb-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
                <a
                  href={site.phoneHref}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-navy/40 p-3 transition hover:border-accent/40 hover:bg-white/10 sm:gap-4 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-navy shadow-[0_6px_18px_rgba(255,206,81,0.25)] sm:h-12 sm:w-12">
                    <PhoneIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-white/60">
                      Call us
                    </span>
                    <span className="block text-[15px] font-extrabold text-white group-hover:text-accent sm:text-lg">
                      {site.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-navy/40 p-3 transition hover:border-accent/40 hover:bg-white/10 sm:gap-4 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-navy shadow-[0_6px_18px_rgba(255,206,81,0.25)] sm:h-12 sm:w-12">
                    <EnvelopeIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-white/60">
                      Email us
                    </span>
                    <span className="block break-all text-sm font-extrabold leading-snug text-white group-hover:text-accent sm:break-normal sm:text-base lg:text-lg">
                      {site.email}
                    </span>
                  </span>
                </a>
              </div>
              <ul className="hidden space-y-3 border-t border-white/10 pt-6 lg:block">
                {site.contactStripHighlights.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-x-3 text-[15px] text-white/90"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-accent">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-sm text-white/55 sm:mt-5 lg:mt-6 lg:text-left">
                Serving {site.location}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-20 pb-20 lg:pt-[120px] lg:pb-[110px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/assets/images/testimonials-bg.jpg"
          alt=""
          fill
          unoptimized
          // lets make image to be 100% width 
          className="object-bottom object-cover"
          sizes="100vw"
        />
      </div>
      <Container className="relative z-10">
        <div className="mx-auto mb-14 max-w-[640px] text-center">
          <p className="mb-4 text-lg font-bold text-navy">Testimonials</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            What people say about our services
          </h2>
          <p>
            Homeowners in Fairfax trust Faza Service for repairs that are done
            right the first time.
          </p>
        </div>
        <Testimonials />
        <div className="mt-12 text-center">
          <Button href="/quote" arrow>
            Get a quote
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function QuoteSection() {
  return (
    <section id="quote" className="bg-paper py-20 lg:py-[120px]">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:gap-7">
            <div>
              <p className="mb-4 text-lg font-bold text-navy">Get a quote</p>
              <h2 className="mb-5 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
                Get Your Plumbing Quote
              </h2>
              <p className="mb-0">
                Tell us what plumbing service you need, and we&apos;ll provide you
                with a clear estimate for the job.
              </p>
            </div>

            <div className="rounded-2xl border border-accent/40 bg-white p-5 shadow-[0_8px_28px_rgba(26,56,106,0.06)] md:p-6">
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wide text-navy md:text-xs">
                {site.contactStripPromo.eyebrow}
              </p>
              <p className="mb-1 text-lg font-extrabold leading-tight text-navy md:text-xl">
                {site.contactStripPromo.title}
              </p>
              <p className="text-sm text-muted">{site.contactStripPromo.detail}</p>
            </div>

            <ul className="space-y-3">
              {site.contactStripHighlights.map((item) => (
                <li
                  key={item}
                  className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-x-3 text-[15px]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy text-accent">
                    <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                  </span>
                  <span className="leading-snug text-ink">{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 transition hover:border-blue/40"
              >
                <PhoneIcon className="h-5 w-5 shrink-0 text-accent" />
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-wide text-navy">
                    Call
                  </span>
                  <span className="block text-sm font-semibold text-ink">{site.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 transition hover:border-blue/40"
              >
                <EnvelopeIcon className="h-5 w-5 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wide text-navy">
                    Email
                  </span>
                  <span className="block truncate text-sm font-semibold text-ink">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>

            <p className="text-[15px] text-muted">
              Prefer to visit? Find us at{" "}
              <span className="font-medium text-ink">{site.location}</span>
            </p>
          </div>
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="bg-white py-20 lg:py-[100px]" aria-labelledby="faq-heading">
      <Container>
        <div className="mx-auto mb-12 max-w-[680px] text-center">
          <p className="mb-4 text-lg font-bold text-navy">Questions</p>
          <h2
            id="faq-heading"
            className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]"
          >
            Plumbing questions, answered
          </h2>
          <p>
            Straight answers about service in {site.location}, how pricing
            works, and how to get a quote.
          </p>
        </div>
        <div className="mx-auto max-w-[800px] divide-y divide-line overflow-hidden rounded-[24px] border border-line bg-white">
          {faqs.map((item) => (
            <details key={item.question} className="group px-6 py-5 md:px-8">
              <summary className="cursor-pointer text-lg font-bold text-ink marker:text-navy">
                {item.question}
              </summary>
              <p className="max-w-[68ch] pt-3 text-[15px] leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  tagline,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tagline?: string;
}) {
  return (
    <section className="px-6 pt-6">
      <div className="mx-auto max-w-[1395px] overflow-hidden rounded-[24px] bg-ice px-6 py-16 text-center md:py-24">
        {eyebrow ? (
          <Badge className="mb-6">{eyebrow}</Badge>
        ) : null}
        <h1 className="mx-auto max-w-[760px] text-[42px] font-extrabold leading-[1.12] md:text-[56px]">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-5 max-w-[560px]">{description}</p>
        ) : null}
        {tagline ? (
          <p className="mx-auto mt-4 max-w-[560px] text-lg font-semibold text-ink">
            {tagline}
          </p>
        ) : null}
      </div>
    </section>
  );
}
