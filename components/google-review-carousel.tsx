"use client";

import { useRef } from "react";
import type { GoogleReview } from "@/lib/google-place";

function GoogleMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.1 26.8 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.5 5.7-6.6 7.1l6.3 5.3C37.4 38.3 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"
      />
    </svg>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = rating >= index + 1;
        const partial = !filled && rating > index;
        return (
          <span key={index} className="relative inline-block h-4 w-4">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#d7deea]" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 3.2l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 15.8 7 18.3l1.1-5.5L4 9l5.6-.7L12 3.2z"
              />
            </svg>
            {filled || partial ? (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: filled ? "100%" : `${(rating - index) * 100}%` }}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#ffce51]" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M12 3.2l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 15.8 7 18.3l1.1-5.5L4 9l5.6-.7L12 3.2z"
                  />
                </svg>
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="flex w-[min(100%,320px)] shrink-0 snap-start flex-col">
      <a
        href={review.reviewUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read ${review.name}'s Google review`}
        className="flex h-full flex-col rounded-[22px] border border-white/80 bg-white p-5 text-left shadow-[0_16px_40px_rgba(4,16,42,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(4,16,42,0.24)]"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {review.photoUrl ? (
              <img
                src={review.photoUrl}
                alt=""
                width={48}
                height={48}
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#102445] text-base font-bold text-white">
                {review.name.slice(0, 1)}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-base font-bold text-[#04102a]">{review.name}</p>
              <p className="text-sm text-[#586272]">{review.when}</p>
            </div>
          </div>
          <GoogleMark className="h-6 w-6 shrink-0" />
        </div>
        <Stars rating={review.rating} />
        {review.text ? (
          <p className="mt-3 line-clamp-5 text-sm leading-6 text-[#3d4a5c]">{review.text}</p>
        ) : null}
      </a>
      {review.flagUrl ? (
        <a
          href={review.flagUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 self-start text-sm font-bold text-[#ffce51] hover:underline"
        >
          Report this review
        </a>
      ) : null}
    </article>
  );
}

export function GoogleReviewCarousel({ reviews }: { reviews: GoogleReview[] }) {
  const scroller = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: -1 | 1) {
    const node = scroller.current;
    if (!node) return;
    const card = node.querySelector("article");
    const amount = card ? card.getBoundingClientRect().width + 16 : 320;
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <div className="relative">
      {reviews.length > 1 ? (
        <div className="mb-4 flex justify-end gap-2">
          <button
            type="button"
            aria-label="Previous Google reviews"
            onClick={() => scrollByCard(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/10 text-xl text-white transition hover:border-[#ffce51] hover:bg-[#ffce51] hover:text-[#04102a]"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next Google reviews"
            onClick={() => scrollByCard(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/10 text-xl text-white transition hover:border-[#ffce51] hover:bg-[#ffce51] hover:text-[#04102a]"
          >
            ›
          </button>
        </div>
      ) : null}
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <ReviewCard key={`${review.name}-${review.when}-${review.reviewUrl}`} review={review} />
        ))}
      </div>
    </div>
  );
}
