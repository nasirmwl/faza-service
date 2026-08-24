import Link from "next/link";

function FazaMark({
  variant,
  className,
}: {
  variant: "dark" | "light";
  className?: string;
}) {
  const word = variant === "light" ? "#FFFFFF" : "#161C24";
  const gid = variant === "light" ? "faza-grad-light" : "faza-grad-dark";

  return (
    <svg
      viewBox="0 0 220 196"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Faza Service"
    >
      <defs>
        <linearGradient id={gid} x1="28" y1="4" x2="168" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFB020" />
          <stop offset="0.55" stopColor="#FF6A12" />
          <stop offset="1" stopColor="#E23A10" />
        </linearGradient>
      </defs>

      <g stroke={`url(#${gid})`} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
        <path d="M52 78 V18 H128 L164 48" />
        <path d="M52 48 H112" />
        <path d="M148 18 V6 H166 V22" />
      </g>

      <g fill={word}>
        <path d="M14 96h12.5v56H14V96Zm20.5 0H62v12.5H34.5V96Zm0 21.5H56V130H34.5v-12.5Z" />
        <path d="M74 152 91.4 96h13.2L122 152h-13.8l-2.6-9.2H90.4l-2.6 9.2H74Zm19.2-20.2h11.6l-5.8-20.4-5.8 20.4Z" />
        <path d="M132 96h36v12.5h-23.2L168 139.5V152h-36v-12.5h23.2L132 108.5V96Z" />
        <path d="M178 152 195.4 96h13.2L226 152h-13.8l-2.6-9.2h-15.2l-2.6 9.2H178Zm19.2-20.2h11.6l-5.8-20.4-5.8 20.4Z" transform="translate(-6 0)" />
      </g>

      <text
        x="110"
        y="186"
        textAnchor="middle"
        fill={`url(#${gid})`}
        fontFamily="THICCCBOI, ui-sans-serif, system-ui, sans-serif"
        fontSize="22"
        fontWeight="700"
        letterSpacing="10.5"
      >
        SERVICE
      </text>
    </svg>
  );
}

export function Logo({
  variant = "dark",
  href = "/",
  className = "",
}: {
  variant?: "dark" | "light";
  href?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`inline-flex shrink-0 items-center ${className}`} aria-label="Faza Service">
      <FazaMark
        variant={variant}
        className={variant === "light" ? "h-[88px] w-auto" : "h-[72px] w-auto"}
      />
    </Link>
  );
}
