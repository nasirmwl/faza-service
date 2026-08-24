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
      viewBox="0 0 260 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Faza Service"
    >
      <defs>
        <linearGradient id={gid} x1="40" y1="0" x2="190" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFB020" />
          <stop offset="0.5" stopColor="#FF6A12" />
          <stop offset="1" stopColor="#E23A10" />
        </linearGradient>
      </defs>

      <g
        stroke={`url(#${gid})`}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M58 86 V16 H142 L182 52" />
        <path d="M58 50 H124" />
        <path d="M164 16 V4 H184 V24" />
      </g>

      <g fill={word}>
        <path d="M16 104h14v60H16v-60Zm22 0h32v13.5H38V104Zm0 23h26v13.5H38V127Z" />
        <path fillRule="evenodd" d="M82 164 102.5 104h14L137 164h-15.5l-3.2-10.5H100.7L97.5 164H82Zm22.4-22.5h15.2L112 119l-7.6 22.5Z" />
        <path d="M148 104h40v13.5h-25.5L188 148.5V164h-40v-13.5h25.5L148 119.5V104Z" />
        <path fillRule="evenodd" d="M198 164 218.5 104h14L253 164h-15.5l-3.2-10.5h-17.8l-3.2 10.5H198Zm22.4-22.5h15.2L228 119l-7.6 22.5Z" />
      </g>

      <text
        x="130"
        y="200"
        textAnchor="middle"
        fill={`url(#${gid})`}
        fontFamily="THICCCBOI, ui-sans-serif, system-ui, sans-serif"
        fontSize="20"
        fontWeight="700"
        letterSpacing="11"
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
        className={variant === "light" ? "h-[92px] w-auto" : "h-[76px] w-auto"}
      />
    </Link>
  );
}
