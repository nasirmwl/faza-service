import type { Metadata } from "next";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[900px] rounded-[24px] bg-ice px-6 py-24 text-center">
        <p className="mb-4 text-lg font-bold text-navy">404</p>
        <h1 className="mb-5 text-[48px] font-extrabold md:text-[64px]">Page not found</h1>
        <p className="mx-auto mb-10 max-w-md">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button href="/" arrow>
          Go back home
        </Button>
      </div>
    </section>
  );
}
