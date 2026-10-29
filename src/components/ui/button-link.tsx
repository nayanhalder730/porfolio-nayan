
import type { ReactNode, MouseEvent } from "react";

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
    "bg-gradient-to-r from-violet-500 to-sky-500 text-white shadow-lg shadow-violet-950/40 hover:from-violet-400 hover:to-sky-400 hover:shadow-violet-900/50",
  secondary:
    "border border-white/12 bg-white/[0.04] text-zinc-200 hover:border-violet-400/40 hover:bg-white/[0.08] hover:text-white",
  ghost: "text-zinc-400 hover:text-white",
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
