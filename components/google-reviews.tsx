"use client";

import { useActionState } from "react";
import { loadGoogleReviews, type GoogleReview, type GoogleReviewsState } from "@/app/google-reviews-action";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8 shrink-0" aria-hidden="true">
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

function StarIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path
        fill="#ffce51"
        stroke="#ffce51"
        strokeWidth="1.5"
        d="M12 3.2l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 15.8 7 18.3l1.1-5.5L4 9l5.6-.7L12 3.2z"
      />
    </svg>
  );
}

function Stars({ rating, className = "h-7 w-7" }: { rating: number; className?: string }) {
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const amount = Math.min(1, Math.max(0, rating - index));
        return (
          <span key={index} className={`relative inline-block ${className}`}>
            <StarIcon className={`${className} opacity-35`} />
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${amount * 100}%` }}
            >
              <StarIcon className={`${className} absolute top-0 left-0 max-w-none`} />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="rounded-2xl border border-white bg-[#16315f] p-5 text-left">
      <div className="mb-3 flex items-center gap-3">
        {review.photoUrl ? (
          review.profileUrl ? (
            <a href={review.profileUrl} target="_blank" rel="noopener noreferrer">
              <img
                src={review.photoUrl}
                alt=""
                width={44}
                height={44}
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full object-cover"
              />
            </a>
          ) : (
            <img
              src={review.photoUrl}
              alt=""
              width={44}
              height={44}
              referrerPolicy="no-referrer"
              className="h-11 w-11 rounded-full object-cover"
            />
          )
        ) : null}
        <div className="min-w-0">
          {review.profileUrl ? (
            <a
              href={review.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-base font-bold !text-white hover:underline"
            >
              {review.name}
            </a>
          ) : (
            <p className="truncate text-base font-bold !text-white">{review.name}</p>
          )}
          <p className="text-sm text-[#8ea3bb]">{review.when}</p>
        </div>
      </div>
      <Stars rating={review.rating} className="h-5 w-5" />
      {review.text ? <p className="mt-3 text-[#d5deea]">{review.text}</p> : null}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        <a
          href={review.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-bold text-accent hover:underline"
        >
          View on Google Maps
        </a>
        {review.flagUrl ? (
          <a
            href={review.flagUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-bold text-accent hover:underline"
          >
            Report this review
          </a>
        ) : null}
      </div>
    </article>
  );
}

const button =
  "inline-flex w-full items-center justify-center rounded-xl px-6 py-[18px] text-base font-bold leading-none sm:w-auto sm:px-[38px] sm:py-[26px] sm:text-lg";

const initialState: GoogleReviewsState = { status: "idle" };

export function GoogleReviews() {
  const [state, formAction, pending] = useActionState(loadGoogleReviews, initialState);
  const place = state.status === "ready" ? state.place : null;
  const reviews = place?.reviews ?? [];

  return (
    <section className="bg-[#102445] py-20 lg:py-[100px]">
      <Container>
        <div className="mx-auto max-w-[860px] rounded-[24px] border border-white bg-[#12305f] px-6 py-10 text-center sm:px-12 sm:py-14">
          <p className="mb-4 flex items-center justify-center gap-3 text-2xl font-bold text-accent">
            <GoogleMark />
            Google reviews
          </p>
          {place ? (
            <div
              className="mb-6 flex flex-col items-center gap-2"
              aria-label={`${place.rating.toFixed(1)} out of 5 from ${place.reviewCount} Google reviews`}
            >
              <p className="text-5xl font-extrabold leading-none !text-white">
                {place.rating.toFixed(1)}
              </p>
              <Stars rating={place.rating} />
              <p className="text-lg font-bold text-accent">{place.reviewCount} Google reviews</p>
            </div>
          ) : null}
          {state.status === "error" ? (
            <p className="mx-auto mb-6 max-w-[540px] text-[#8ea3bb]">
              Google reviews could not be loaded just now. You can still open them on Google.
            </p>
          ) : null}
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.2] !text-white md:text-[42px]">
            Read our reviews on Google
          </h2>
          <p className="mx-auto mb-8 max-w-[540px] text-[#8ea3bb]">
            Customer reviews are published on our Google Business Profile. Open Google to read them, or leave your own.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {state.status !== "ready" ? (
              <form action={formAction} className="w-full sm:w-auto">
                <button
                  type="submit"
                  disabled={pending}
                  className={`${button} border border-accent bg-accent !text-[#04102a] disabled:opacity-70`}
                >
                  {pending ? "Loading Google reviews" : "Show Google Reviews"}
                </button>
              </form>
            ) : null}
            <a
              href={site.google.profile}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-accent bg-accent !text-[#04102a]`}
            >
              Read all Google reviews
            </a>
            <a
              href={site.google.writeReview}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-white bg-transparent !text-white hover:border-accent hover:bg-accent hover:!text-[#04102a]`}
            >
              Write a Google review
            </a>
          </div>
          {reviews.length > 0 ? (
            <div className="mt-8 grid gap-4 text-left">
              <p className="text-center text-sm text-[#8ea3bb]">
                Shown in the order Google Maps provides, by relevance.
              </p>
              {reviews.map((review) => (
                <ReviewCard key={`${review.name}-${review.when}-${review.reviewUrl}`} review={review} />
              ))}
            </div>
          ) : null}
          <p className="mt-6 text-sm font-normal text-white" translate="no">
            Google Maps
          </p>
        </div>
      </Container>
    </section>
  );
}
