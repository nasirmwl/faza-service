"use client";

import { useState } from "react";
import Image from "next/image";
import { testimonials } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "./icons";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[30px] border border-white/70 bg-white/80 px-8 py-16 shadow-[0_18px_50px_rgba(26,56,106,0.1)] backdrop-blur-sm md:px-[76px] md:py-[100px]">
        <div className="relative z-10 max-w-[760px]">
          <h3 className="mb-12 text-[28px] font-bold leading-[1.3] text-ink md:text-[42px]">
            “{item.quote}”
          </h3>
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-full">
              <Image src={item.avatar} alt={item.name} fill className="object-cover" />
            </div>
            <div>
              <p className="text-lg font-bold text-ink">{item.name}</p>
              <p className="text-muted">{item.city}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-ink text-ink transition hover:border-navy hover:bg-navy hover:text-white"
          aria-label="Previous testimonial"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-navy bg-navy text-white transition hover:opacity-90"
          aria-label="Next testimonial"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
