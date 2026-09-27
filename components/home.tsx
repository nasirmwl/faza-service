import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Container } from "@/components/ui";
import {
  CheckIcon,
  EnvelopeIcon,
  HeadsetIcon,
  PhoneIcon,
} from "@/components/icons";
import { plans, services, site } from "@/lib/site";
import { Testimonials } from "@/components/testimonials";
import { QuoteForm } from "@/components/quote-form";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-8 pt-4">
      <div className="relative mx-auto max-w-[1395px] overflow-hidden rounded-[24px] bg-ice">
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          <img
            src="/assets/shapes/shape-v16.svg"
            alt=""
            className="absolute right-0 bottom-0 h-[92%] w-[62%] object-contain object-right-bottom"
          />
        </div>
        <div className="hero-bg-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative grid items-end lg:grid-cols-2">
          <Container className="relative z-10 py-16 pl-8 pr-6 md:pl-12 lg:py-[120px] lg:pl-16 lg:pr-8 xl:pl-20">
            <div className="max-w-[590px]">
              <div
                className="hero-load-item mb-5"
                style={{ ["--hero-delay" as string]: "40ms" }}
              >
                <Badge className="!border !border-accent/60 !bg-accent !px-5 !py-3 !text-base !text-navy shadow-[0_8px_24px_rgba(255,206,81,0.4)]">
                  Limited time — new customers
                </Badge>
              </div>
              <h1
                className="hero-load-item mb-[18px] text-[44px] font-extrabold leading-[1.07] text-ink md:text-[64px] lg:text-[72px]"
                style={{ ["--hero-delay" as string]: "120ms" }}
              >
                Reliable Plumbing Services
              </h1>
              <p
                className="hero-load-item mb-4 max-w-[520px] text-lg leading-[1.67] text-muted"
                style={{ ["--hero-delay" as string]: "220ms" }}
              >
                Quality plumbing. Fair prices. Local service you can trust.
              </p>
              <p
                className="hero-load-item hero-promo-line mb-10 max-w-[520px] rounded-2xl border border-accent/50 bg-white/70 px-4 py-3 text-base font-semibold leading-[1.5] text-navy backdrop-blur-sm"
                style={{ ["--hero-delay" as string]: "320ms" }}
              >
                40% OFF Your First Service Call — Up to $100 off. New customers
                only.
              </p>
              <div
                className="hero-load-item flex flex-wrap items-center gap-4"
                style={{ ["--hero-delay" as string]: "420ms" }}
              >
                <Button href="/quote" arrow className="hero-primary-cta">
                  Get a quote
                </Button>
                <Button href="/about" variant="secondary">
                  More about us
                </Button>
              </div>
            </div>
          </Container>
          <div
            className="hero-load-item relative h-[420px] w-full self-stretch px-2 sm:px-4 lg:h-auto lg:min-h-[640px] lg:px-6"
            style={{ ["--hero-delay" as string]: "200ms" }}
          >
            <Image
              src="/assets/images/hero-worker.png"
              alt="Faza Service technician ready for home repairs"
              fill
              priority
              className="object-contain object-bottom"
              sizes="(max-width: 1024px) 100vw, 52vw"
            />
          </div>
        </div>
      </div>

      <Container className="relative z-10 -mt-6 md:-mt-10">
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
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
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
            <p className="mb-4 text-lg font-bold text-navy">About</p>
            <h2 className="mb-6 max-w-[540px] text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              Plumbing You Can Count On
            </h2>
            <p className="mb-5">
              At Faza Service, we believe good plumbing service starts with
              honesty, quality work, and respect for your home.
            </p>
            <p className="mb-10">
              We provide dependable residential plumbing services with clear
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
    <section className="pb-20 lg:pb-[120px]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-10 text-lg font-bold text-navy">Why us?</p>
            <div className="mb-10 space-y-8">
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img
                    src="/assets/icons/fast-reliable.svg"
                    alt=""
                    className="h-[28px] w-[28px] shrink-0 object-contain"
                  />
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold">Reliable & On Time</h3>
                  <p>
                    Clear communication, flexible scheduling, and dependable
                    service.
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img
                    src="/assets/icons/trained-team.svg"
                    alt=""
                    className="h-[28px] w-[28px] shrink-0 object-contain"
                  />
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold">Honest & Fair</h3>
                  <p>Upfront pricing with no unnecessary surprises.</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                  <img
                    src="/assets/icons/quality-work.svg"
                    alt=""
                    className="h-[28px] w-[28px] shrink-0 object-contain"
                  />
                </div>
                <div>
                  <h3 className="mb-2 text-2xl font-bold">Quality Work</h3>
                  <p>
                    We take pride in every job and treat your home with care.
                  </p>
                </div>
              </div>
            </div>
            <Button href="/quote" arrow>
              Get a quote
            </Button>
          </div>
          <div className="overflow-hidden rounded-[24px]">
            <Image
              src="/assets/images/about-team.jpg"
              alt="Professional Faza Service team"
              width={1180}
              height={900}
              unoptimized
              className="h-full w-full object-cover"
            />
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
            Reliable plumbing solutions for your home, from small repairs to
            essential replacements.
          </p>
        </div>
        )}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_2px_8px_rgba(22,28,36,0.06)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-[220px] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 388px"
                />
              </div>
              <div className="relative flex flex-1 flex-col px-[30px] pb-[42px] pt-[72px] text-center">
                <div className="absolute left-1/2 top-0 flex h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-white shadow-[0_8px_24px_rgba(22,28,36,0.08)]">
                  <img src={service.icon} alt="" className="h-14 w-14" />
                </div>
                <h3 className="mb-1 text-2xl font-bold">{service.title}</h3>
                <p className="mb-6">{service.excerpt}</p>
                <span className="mt-auto inline-flex items-center justify-center gap-2 font-bold text-blue">
                  Learn more
                  <span aria-hidden className="text-xl leading-none">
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
  { value: `${site.years}+`, label: "Years serving local homeowners" },
  { value: "40%", label: "Off your first service call" },
  { value: "3", label: "Specialty plumbing services" },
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
      <div className="relative mx-auto max-w-[1395px] overflow-hidden rounded-[24px] bg-navy px-6 py-16 text-white md:px-16 lg:py-[94px]">
        <img
          src="/assets/shapes/shape-v12.svg"
          alt=""
          className="pointer-events-none absolute -left-24 top-1/2 hidden w-[55%] -translate-y-1/2 opacity-90 lg:block"
        />
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="max-w-[550px]">
            <h2 className="mb-8 text-[36px] font-extrabold leading-[1.2] !text-white md:text-[48px]">
              Get a budget today for your new project!
            </h2>
            <Button href="/quote" arrow>
              Get a quote
            </Button>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-white/70">Call us</p>
              <a href={site.phoneHref} className="inline-flex items-center gap-3 text-xl font-bold text-white hover:text-accent">
                <PhoneIcon className="h-6 w-6 text-accent" />
                {site.phone}
              </a>
            </div>
            <div>
              <p className="mb-2 text-white/70">Email us</p>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 text-xl font-bold text-white hover:text-accent">
                <EnvelopeIcon className="h-6 w-6 text-accent" />
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-[120px]">
      <Container>
        <div className="mx-auto mb-14 max-w-[640px] text-center">
          <p className="mb-4 text-lg font-bold text-navy">Testimonials</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            What people say about our services
          </h2>
          <p>
            Homeowners across the city trust Faza Service for repairs that are
            done right the first time.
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
