import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Container } from "@/components/ui";
import {
  CheckIcon,
  EnvelopeIcon,
  HeadsetIcon,
  PhoneIcon,
} from "@/components/icons";
import { phoneHref } from "@/lib/content-defaults";
import { getContent } from "@/lib/content";
import { faqs, serviceAreas } from "@/lib/site";

export async function Hero() {
  const { home, settings } = await getContent();
  const { hero, contactStrip } = home;

  return (
    <section className="relative overflow-hidden pb-8 pt-0">
      <div className="relative mx-auto max-w-[1395px] overflow-hidden rounded-b-[24px] border border-t-0 border-white bg-[#102445]">
        <div className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[820px]">
          <div
            className="hero-load-item absolute inset-0"
            style={{ ["--hero-delay" as string]: "200ms" }}
          >
            <picture className="absolute inset-0 block">
              <source
                media="(max-width: 639px)"
                srcSet={hero.imageMobile}
              />
              <img
                src={hero.imageDesktop}
                alt={hero.imageAlt}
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
                  {hero.badge}
                </Badge>
              </div>
              <h1
                className="hero-load-item mb-3 text-[26px] font-extrabold leading-[1.12] !text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:mb-[18px] sm:text-[44px] sm:leading-[1.07] md:text-[64px] lg:text-[72px] lg:!text-ink lg:drop-shadow-none"
                style={{ ["--hero-delay" as string]: "120ms" }}
              >
                {hero.title}
              </h1>
              <p
                className="hero-load-item mb-5 text-[15px] leading-[1.5] text-white/90 sm:mb-4 sm:text-lg sm:leading-[1.67] lg:text-muted"
                style={{ ["--hero-delay" as string]: "220ms" }}
              >
                {hero.subtitle}
              </p>
              <p
                className="hero-load-item hero-promo-line mb-6 hidden rounded-2xl border border-accent/50 bg-white px-4 py-3 text-sm font-semibold leading-[1.5] text-navy sm:mb-10 sm:block sm:text-base lg:bg-white/70 lg:backdrop-blur-sm"
                style={{ ["--hero-delay" as string]: "320ms" }}
              >
                {hero.promo}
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
                  {hero.primaryButton}
                </Button>
                <Button
                  href="/about"
                  variant="secondary"
                  className="w-full !border-white !px-6 !py-[18px] !text-base !text-white hover:!border-accent hover:!bg-accent hover:!text-navy sm:w-auto sm:!px-[38px] sm:!py-[26px] sm:!text-lg lg:!border-ink lg:!text-ink lg:hover:!border-navy lg:hover:!bg-navy lg:hover:!text-white"
                >
                  {hero.secondaryButton}
                </Button>
              </div>
            </div>
          </Container>
        </div>
      </div>

      <Container className="relative z-10 mt-4 md:-mt-10">
        <div className="grid overflow-hidden rounded-[24px] border border-line bg-[#d4e7fa] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:items-stretch">
          <div className="flex flex-col justify-start border-b border-line bg-[#d4e7fa] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef6fd] shadow-[0_6px_18px_rgba(26,56,106,0.07)] ring-1 ring-line/80">
                <HeadsetIcon className="h-6 w-6 text-accent" />
              </span>
              <div className="min-w-0">
                <p className="mb-0.5 text-[11px] font-bold uppercase tracking-wide text-navy md:text-xs">
                  {contactStrip.eyebrow}
                </p>
                <h2 className="text-lg font-bold leading-none text-ink md:text-xl">
                  {contactStrip.title}
                </h2>
              </div>
            </div>
            <p className="mb-3 text-[13px] leading-snug text-muted md:mb-4 md:text-sm">
              {contactStrip.text}
            </p>
            <div className="space-y-2">
              {[
                {
                  href: `mailto:${settings.email}`,
                  label: "Email",
                  value: settings.email,
                  icon: EnvelopeIcon,
                },
                {
                  href: phoneHref(settings.phone),
                  label: "Phone",
                  value: settings.phone,
                  icon: PhoneIcon,
                },
              ].map(({ href, label, value, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="group grid h-[3.75rem] grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-3 rounded-xl border border-[#b7d4f2] bg-[#c5dff6] px-3 transition hover:border-blue/40 hover:shadow-[0_8px_22px_rgba(26,56,106,0.07)]"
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
              {settings.promoEyebrow}
            </p>
            <p className="mb-2 max-w-[22rem] text-xl font-extrabold leading-tight text-navy md:text-[22px] lg:text-2xl">
              {settings.promoTitle}
            </p>
            <p className="mb-4 text-sm text-muted md:text-[15px]">
              {settings.promoDetail}
            </p>
            <ul className="space-y-2.5">
              {settings.highlights.map((item) => (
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
              {contactStrip.callToAction}
            </h2>
            <Button href="/quote" variant="black" arrow size="md">
              {contactStrip.button}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export async function AboutSection() {
  const { about } = (await getContent()).home;

  return (
    <section className="py-20 lg:py-[120px]">
      <Container>
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          <p className="text-lg font-bold text-accent lg:hidden">{about.label}</p>
          <div className="overflow-hidden rounded-[24px] border border-white">
            <Image
              src={about.image}
              alt={about.imageAlt}
              width={1180}
              height={900}
              unoptimized
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="mb-4 hidden text-lg font-bold text-accent lg:block">{about.label}</p>
            <h2 className="mb-6 max-w-[540px] text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
              {about.title}
            </h2>
            <ul className="mb-6 flex flex-wrap gap-2">
              {(about.points ?? []).map((point) => (
                <li
                  key={point}
                  className="rounded-full bg-ice px-4 py-2 text-sm font-bold text-navy"
                >
                  {point}
                </li>
              ))}
            </ul>
            <p className="mb-5 text-lg font-semibold text-white">
              {about.tagline}
            </p>
            <p className="mb-5">
              {about.paragraph1}
            </p>
            <p className="mb-10">
              {about.paragraph2}
            </p>
            <Button href="/about" arrow>
              {about.button}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export async function WhyUsSection() {
  const { whyUs } = (await getContent()).home;

  return (
    <section className="py-20 lg:py-[100px]">
      <Container>
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-16">
          <p className="text-lg font-bold text-accent lg:hidden">{whyUs.label}</p>
          <div className="relative min-h-[280px] overflow-hidden rounded-[24px] border border-white sm:min-h-[360px] lg:order-2 lg:h-full lg:min-h-[300px]">
            <Image
              src={whyUs.image}
              alt={whyUs.imageAlt}
              fill
              unoptimized
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center lg:order-1">
            <p className="mb-6 hidden text-lg font-bold text-accent lg:mb-8 lg:block">
              {whyUs.label}
            </p>
            <div className="mb-8 space-y-7 lg:mb-10 lg:space-y-8">
              {whyUs.items.map((item) => (
                <div key={item.title} className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ice">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-[28px] w-[28px] shrink-0 object-contain"
                    />
                  </div>
                  <div className="pt-0.5">
                    <h3 className="mb-2 text-xl font-bold sm:text-2xl">{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button href="/quote" arrow className="w-fit">
              {whyUs.button}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export async function ServicesSection({ hideIntro = false }: { hideIntro?: boolean }) {
  const content = await getContent();
  const intro = content.home.services;

  return (
    <section className="rounded-t-[24px] bg-[#102445] pt-20 pb-12 lg:pt-[120px] lg:pb-14">
      <Container>
        {hideIntro ? null : (
        <div className="mx-auto mb-16 max-w-[640px] text-center">
          <p className="mb-4 text-lg font-bold text-accent">{intro.label}</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.26] md:text-[42px]">
            {intro.title}
          </h2>
          <p>{intro.text}</p>
        </div>
        )}
        <div className="grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
          {content.services.items.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white bg-[#12305f] shadow-[0_2px_8px_rgba(22,28,36,0.06)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[24px]"
            >
              <div className="relative h-[112px] overflow-hidden sm:h-[220px]">
                <Image
                  src={service.image}
                  alt={`${service.title} in Fairfax, VA`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 388px"
                />
              </div>
              <div className="relative flex flex-1 flex-col px-3 pb-4 pt-9 text-center sm:px-[30px] sm:pb-[42px] sm:pt-[72px]">
                <div className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_rgba(22,28,36,0.08)] sm:h-[100px] sm:w-[100px] sm:rounded-3xl">
                  <img src={service.icon} alt="" className="h-8 w-8 sm:h-14 sm:w-14" />
                </div>
                <h3 className="mb-1 text-sm font-bold leading-tight !text-white sm:text-2xl">{service.title}</h3>
                <p className="mb-3 text-xs leading-snug text-white/80 sm:mb-6 sm:text-base sm:leading-normal">{service.excerpt}</p>
                <span className="mt-auto inline-flex items-center justify-center gap-1.5 text-sm font-bold text-blue sm:gap-2 sm:text-base">
                  {intro.learnMore}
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
            {intro.button}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export async function HomeTrustBar() {
  const { trustBar } = (await getContent()).home;

  return (
    <section className="border-y border-white/10 bg-[#102445] py-10 lg:py-12">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {trustBar.map((item) => (
            <div key={item.label} className="text-center lg:text-left">
              <p className="mb-1 text-[32px] font-extrabold leading-none text-white md:text-[36px]">
                {item.value}
              </p>
              <p className="text-sm leading-snug text-white/70 md:text-[15px]">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export async function BudgetCta() {
  const { home, settings } = await getContent();
  const banner = home.quoteBanner;
  const phoneLink = phoneHref(settings.phone);

  return (
    <section className="bg-[#102445] py-20 lg:py-[80px]">
      <Container className="max-w-[1395px] max-[390px]:px-4">
        <div className="relative overflow-hidden rounded-[24px] border border-white bg-[#12305f] px-4 py-8 text-white shadow-[0_24px_60px_rgba(26,56,106,0.22)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] sm:h-[52%]">
            <Image
              src={banner.background}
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
                {banner.title}
              </h2>
              <p className="mb-6 max-w-[480px] text-[15px] leading-relaxed text-white/80 sm:text-lg">
                {banner.text}
              </p>
              <ul className="mb-8 space-y-2.5 lg:hidden">
                {settings.highlights.map((item) => (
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
                  {banner.button}
                </Button>
                <a
                  href={phoneLink}
                  className="inline-flex w-full min-w-0 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-[18px] text-base font-bold leading-none text-white transition hover:border-accent/50 hover:bg-white/10 sm:w-auto sm:px-[38px] sm:py-[26px] sm:text-lg"
                >
                  <PhoneIcon className="h-5 w-5 shrink-0 text-accent" />
                  <span className="truncate">Call {settings.phone}</span>
                </a>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[20px] border border-white/12 bg-white/[0.07] p-4 backdrop-blur-sm sm:p-7 lg:p-8">
              <p className="mb-4 text-center text-sm font-bold uppercase tracking-wide text-white/70 sm:mb-5 lg:text-left">
                {banner.reachTitle}
              </p>
              <div className="mb-5 grid min-w-0 gap-3 sm:mb-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
                <a
                  href={phoneLink}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-navy/40 p-3 transition hover:border-accent/40 hover:bg-white/10 sm:gap-4 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-navy shadow-[0_6px_18px_rgba(255,206,81,0.25)] sm:h-12 sm:w-12">
                    <PhoneIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-white/60">
                      {banner.callLabel}
                    </span>
                    <span className="block text-[15px] font-extrabold text-white group-hover:text-accent sm:text-lg">
                      {settings.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-navy/40 p-3 transition hover:border-accent/40 hover:bg-white/10 sm:gap-4 sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-navy shadow-[0_6px_18px_rgba(255,206,81,0.25)] sm:h-12 sm:w-12">
                    <EnvelopeIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-white/60">
                      {banner.emailLabel}
                    </span>
                    <span className="block break-all text-sm font-extrabold leading-snug text-white group-hover:text-accent sm:break-normal sm:text-base lg:text-lg">
                      {settings.email}
                    </span>
                  </span>
                </a>
              </div>
              <ul className="hidden space-y-3 border-t border-white/10 pt-6 lg:block">
                {settings.highlights.map((item) => (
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
                Serving {settings.location}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function ServiceAreaSection() {
  return (
    <section className="bg-[#102445] py-20 lg:py-[100px]">
      <Container>
        <div className="mx-auto mb-10 max-w-[720px] text-center">
          <p className="mb-4 text-lg font-bold text-accent">Service area</p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.2] md:text-[42px]">
            A plumber for Fairfax and nearby homes
          </h2>
          <p>
            We visit homes in these Northern Virginia communities. Call and we will confirm the appointment before we come out.
          </p>
        </div>
        <ul className="mx-auto grid max-w-[960px] gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {serviceAreas.map((area) => (
            <li
              key={area}
              className="rounded-2xl border border-[#e6b43d] bg-accent px-4 py-3 text-center text-base font-bold text-ink"
            >
              {area}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link href="/service-area" className="text-lg font-bold text-blue">
            See the full service area
          </Link>
        </p>
      </Container>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="bg-[#102445] py-20 lg:py-[100px]">
      <Container className="max-w-[860px]">
        <div className="mb-10 text-center">
          <p className="mb-4 text-lg font-bold text-accent">Common questions</p>
          <h2 className="text-[34px] font-extrabold leading-[1.2] md:text-[42px]">
            Fairfax plumbing, answered
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-[#e6b43d] bg-accent px-5 py-4 open:bg-accent open:shadow-[0_8px_24px_rgba(26,56,106,0.06)]"
            >
              <summary className="cursor-pointer list-none text-lg font-bold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.question}
                  <span aria-hidden className="text-navy transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="pt-3 text-[15px] leading-relaxed text-muted">{item.answer}</p>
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
  points,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  tagline?: string;
  points?: string[];
}) {
  return (
    <section className="px-6 pt-6">
      <div className="mx-auto max-w-[1395px] overflow-hidden rounded-[24px] border border-white bg-[#16315f] px-6 py-16 text-center text-[#d5deea] md:py-24">
        {eyebrow ? (
          <Badge className="mb-6">{eyebrow}</Badge>
        ) : null}
        <h1 className="mx-auto max-w-[760px] text-[42px] font-extrabold leading-[1.12] !text-white md:text-[56px]">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-5 max-w-[560px]">{description}</p>
        ) : null}
        {points?.length ? (
          <ul className="mx-auto mt-6 flex flex-wrap justify-center gap-2">
            {points.map((point) => (
              <li
                key={point}
                className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy"
              >
                {point}
              </li>
            ))}
          </ul>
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
