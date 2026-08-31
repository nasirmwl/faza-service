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
  const src = variant === "light" ? "/assets/logo/logo-light.png" : "/assets/logo/logo-dark.png";
  const height = variant === "light" ? 72 : 52;
  const width = Math.round(height * (871 / 537));

  return (
    <Link href={href} className={`inline-flex shrink-0 items-center ${className}`} aria-label="Faza Service">
      <Image
        src={src}
        alt="Faza Service"
        width={width}
        height={height}
        className="h-auto w-auto"
        style={{ height, width: "auto" }}
        priority
      />
    </Link>
  );
}
