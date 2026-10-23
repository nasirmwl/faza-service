import Image from "next/image";
import Link from "next/link";

export function Logo({
  variant = "dark",
  href = "/",
  className = "",
}: {
  variant?: "dark" | "light";
  href?: string;
  className?: string;
}) {
  const src = variant === "light" ? "/assets/logo/logo-light.png" : "/assets/logo/logo-header-clear.png";
  const height = variant === "light" ? 72 : 64;
  const width = Math.round(height * (variant === "light" ? 871 / 537 : 128 / 43));

  return (
    <Link href={href} className={`inline-flex shrink-0 items-center ${className}`} aria-label="Faza Service">
      <Image
        src={src}
        alt="Faza Service"
        width={width}
        height={height}
        className={
          variant === "light"
            ? "h-[72px] w-auto"
            : "h-auto max-h-16 w-auto max-w-full"
        }
        priority
      />
    </Link>
  );
}
