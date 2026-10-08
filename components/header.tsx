"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { Button, Container } from "./ui";
import {
  CloseIcon,
  MenuIcon,
} from "./icons";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [transparent, setTransparent] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      setScrolled(y > 8);

      if (y <= 8) {
        setTransparent(false);
      } else if (delta > 2) {
        setTransparent(true);
      } else if (delta < -2) {
        setTransparent(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !transparent || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid
          ? `bg-white ${
              scrolled
                ? "shadow-[0_10px_28px_rgba(22,28,36,0.12)]"
                : "shadow-none"
            }`
          : "bg-transparent shadow-none"
      }`}
    >
      <Container>
        <div className="grid grid-cols-[3rem_1fr_3rem] items-center py-4 lg:flex lg:justify-between">
          <Logo className="col-start-2 justify-self-center lg:justify-self-start" />
          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg font-medium transition-colors hover:text-accent ${
                  pathname === item.href ? "text-accent" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button href="/quote" size="sm" arrow>
              Get a Quote
            </Button>
          </div>
          <button
            type="button"
            className="col-start-3 flex h-12 w-12 items-center justify-center justify-self-end rounded-xl border border-line text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {[...nav, { href: "/quote", label: "Get a Quote" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-medium text-ink hover:bg-paper"
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
