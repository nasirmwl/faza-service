import { GoogleReviewCarousel } from "@/components/google-review-carousel";
import { Container } from "@/components/ui";
import { getGooglePlace } from "@/lib/google-place";
import { site } from "@/lib/site";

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

function SummaryStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center justify-center gap-1 lg:justify-start" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const amount = Math.min(1, Math.max(0, rating - index));
        return (
          <span key={index} className="relative inline-block h-6 w-6">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-white/25">
              <path
                fill="currentColor"
                d="M12 3.2l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 15.8 7 18.3l1.1-5.5L4 9l5.6-.7L12 3.2z"
              />
            </svg>
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${amount * 100}%` }}
            >
              <svg viewBox="0 0 24 24" className="absolute top-0 left-0 h-6 w-6 max-w-none text-[#ffce51]">
                <path
                  fill="currentColor"
                  d="M12 3.2l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 15.8 7 18.3l1.1-5.5L4 9l5.6-.7L12 3.2z"
                />
              </svg>
            </span>
          </span>
        );
      })}
    </div>
  );
}

const button =
  "inline-flex w-full items-center justify-center rounded-xl px-6 py-[18px] text-base font-bold leading-none sm:w-auto sm:px-[38px] sm:py-[26px] sm:text-lg";

export async function GoogleReviews() {
  const place = await getGooglePlace();
  const reviews = place?.reviews ?? [];

  return (
    <section className="bg-[#102445] py-20 lg:py-[100px]">
      <Container>
        <div className="rounded-[28px] border border-white/80 bg-[#12305f] px-6 py-10 shadow-[0_24px_60px_rgba(4,16,42,0.28)] sm:px-10 sm:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
            <div className="text-center lg:text-left">
              <GoogleMark className="mx-auto h-16 w-16 lg:mx-0" />
              <p className="mt-4 text-sm font-bold tracking-[0.18em] text-[#ffce51] uppercase">
                Google reviews
              </p>
              {place ? (
                <div
                  className="mt-4"
                  aria-label={`${place.rating.toFixed(1)} out of 5 from ${place.reviewCount} Google reviews`}
                >
                  <p className="text-5xl font-extrabold leading-none text-white">
                    {place.rating.toFixed(1)}
                    <span className="text-2xl font-bold text-white/70">/5</span>
                  </p>
                  <div className="mt-3">
                    <SummaryStars rating={place.rating} />
                  </div>
                  <p className="mt-3 text-base font-bold text-[#ffce51]">
                    {place.reviewCount} Google reviews
                  </p>
                </div>
              ) : (
                <p className="mx-auto mt-4 max-w-[280px] text-[#c5d0de] lg:mx-0">
                  Google reviews could not be loaded just now. You can still open them on Google.
                </p>
              )}
            </div>

            <div className="min-w-0">
              <h2 className="text-center text-[32px] font-extrabold leading-[1.15] text-white md:text-[40px] lg:text-left">
                Read our reviews on Google
              </h2>
              <p className="mx-auto mt-3 max-w-[540px] text-center text-[#c5d0de] lg:mx-0 lg:text-left">
                Customer reviews are published on our Google Business Profile. Open Google to read them, or leave your own.
              </p>
              {reviews.length > 0 ? (
                <div className="mt-6">
                  <p className="mb-4 text-center text-sm text-[#8ea3bb] lg:text-left">
                    Shown in the order Google Maps provides, by relevance.
                  </p>
                  <GoogleReviewCarousel reviews={reviews} />
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={site.google.profile}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-[#ffce51] bg-[#ffce51] !text-[#04102a]`}
            >
              Read all Google reviews
            </a>
            <a
              href={site.google.writeReview}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-white bg-transparent !text-white hover:border-[#ffce51] hover:bg-[#ffce51] hover:!text-[#04102a]`}
            >
              Write a Google review
            </a>
          </div>
          <p className="mt-6 text-center text-sm font-normal text-white" translate="no">
            Google Maps
          </p>
        </div>
      </Container>
    </section>
  );
}
