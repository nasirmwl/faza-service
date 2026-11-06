import Link from "next/link";
import { ArrowRight } from "./icons";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1268px] px-6 ${className}`}>{children}</div>
  );
}

export function Badge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-xl bg-blue px-7 py-4 text-lg font-medium leading-none text-white ${className}`}
    >
      {children}
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "black";
type ButtonSize = "md" | "sm";

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-accent bg-accent text-navy shadow-[0_6px_20px_rgba(255,206,81,0.28)] hover:translate-y-[3px] hover:shadow-none",
  secondary:
    "border border-ink bg-transparent text-ink hover:translate-y-[3px] hover:bg-navy hover:border-navy hover:text-white",
  black:
    "border border-navy bg-navy text-white shadow-[0_6px_20px_rgba(26,56,106,0.22)] hover:translate-y-[3px] hover:shadow-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-[38px] py-[26px] text-lg",
  sm: "px-4 py-2.5 text-sm",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  type,
  disabled,
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-bold leading-none transition-all duration-300 disabled:pointer-events-none disabled:opacity-60 ${buttonStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      {children}
      {arrow ? <ArrowRight className="h-5 w-5" /> : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={cls} disabled={disabled} onClick={onClick}>
      {content}
    </button>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-lg font-bold text-navy">{children}</p>
  );
}
