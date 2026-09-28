"use client";

import Link from "next/link";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

export function HomeOpeningHighlight() {
  return (
    <div className="home-promo-bar relative overflow-hidden border-b border-accent/30 bg-linear-to-r from-navy via-[#1e3d72] to-navy text-white">
      <div className="home-promo-bar-shimmer pointer-events-none absolute inset-0" aria-hidden />
      <Container className="relative z-10">
        <div className="flex flex-col gap-2.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-2.5">
          <p className="flex items-start gap-2.5 text-left text-[13px] font-semibold leading-snug sm:items-center md:text-sm">
            <span className="home-promo-pulse mt-0.5 inline-flex shrink-0 items-center rounded-md bg-accent px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-navy uppercase shadow-[0_3px_12px_rgba(255,206,81,0.4)] sm:mt-0 md:text-xs">
              40% OFF
            </span>
            <span className="min-w-0 text-white/95">
              Your first service call — {site.contactStripPromo.detail}
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-3 sm:justify-end">
            <a
              href={site.phoneHref}
              className="hidden text-[13px] font-bold text-white/90 transition hover:text-accent sm:inline md:text-sm"
            >
              {site.phone}
            </a>
            <Link
              href="/quote"
              className="home-promo-cta inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-[13px] font-bold text-navy shadow-[0_4px_14px_rgba(255,206,81,0.32)] transition hover:translate-y-0.5 hover:shadow-[0_3px_10px_rgba(255,206,81,0.24)] sm:w-auto sm:py-1.5 md:text-sm"
            >
              Claim offer
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
