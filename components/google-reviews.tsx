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

const button =
  "inline-flex w-full items-center justify-center rounded-xl px-6 py-[18px] text-base font-bold leading-none sm:w-auto sm:px-[38px] sm:py-[26px] sm:text-lg";

export function GoogleReviews() {
  return (
    <section className="bg-[#102445] py-20 lg:py-[100px]">
      <Container>
        <div className="mx-auto max-w-[860px] rounded-[24px] border border-white bg-[#12305f] px-6 py-10 text-center sm:px-12 sm:py-14">
          <p className="mb-4 flex items-center justify-center gap-3 text-2xl font-bold text-accent">
            <GoogleMark />
            Google reviews
          </p>
          <h2 className="mb-4 text-[34px] font-extrabold leading-[1.2] !text-white md:text-[42px]">
            Read our reviews on Google
          </h2>
          <p className="mx-auto mb-8 max-w-[540px] text-[#8ea3bb]">
            Customer reviews are published on our Google Business Profile. Open Google to read them, or leave your own.
          </p>
          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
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
        </div>
      </Container>
    </section>
  );
}
