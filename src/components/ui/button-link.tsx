import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly external?: boolean;
  readonly className?: string;
  readonly ariaLabel?: string;
  readonly download?: string | boolean;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[image:linear-gradient(100deg,var(--primary-from),var(--primary-to))] text-white shadow-soft hover:bg-[image:linear-gradient(100deg,var(--primary-hover-from),var(--primary-hover-to))] hover:shadow-glow",
  secondary:
    "border border-line-strong bg-glass text-muted hover:border-accent-line-strong hover:bg-glass-hover hover:text-heading",
  ghost: "text-muted hover:bg-glass hover:text-heading",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  ariaLabel,
  download,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(download !== undefined ? { download } : {})}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {children}
    </a>
  );
}
