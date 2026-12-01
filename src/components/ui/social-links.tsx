import { ArrowUpRight, Mail } from "lucide-react";
import type { SocialLink, SocialPlatform } from "@/types";
import { FacebookIcon, GitHubIcon, LinkedInIcon } from "./brand-icons";

function SocialIcon({
  platform,
  className,
}: {
  readonly platform: SocialPlatform;
  readonly className?: string;
}) {
  switch (platform) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "facebook":
      return <FacebookIcon className={className} />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
    default:
      return null;
  }
}

interface SocialLinksProps {
  readonly socials: readonly SocialLink[];
  readonly variant?: "icons" | "rows";
  readonly className?: string;
}

export function SocialLinks({
  socials,
  variant = "icons",
  className = "",
}: SocialLinksProps) {
  if (socials.length === 0) {
    return null;
  }

  if (variant === "rows") {
    return (
      <ul className={`space-y-2 ${className}`}>
        {socials.map((social) => {
          const isExternal = social.url.startsWith("http");

          return (
            <li key={social.platform}>
              <a
                href={social.url}
                className="group flex items-center gap-3 rounded-xl border border-line bg-glass px-4 py-3 text-sm text-muted transition hover:border-accent-line-strong hover:bg-glass-hover hover:text-heading"
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className="grid size-8 place-items-center rounded-lg border border-line-strong bg-glass text-muted transition group-hover:border-accent-line-strong group-hover:text-accent-text">
                  <SocialIcon platform={social.platform} className="size-4" />
                </span>
                <span>{social.label}</span>
                <ArrowUpRight
                  className="ml-auto size-4 text-faint transition group-hover:text-accent-text"
                  aria-hidden="true"
                />
                {isExternal ? (
                  <span className="sr-only"> (opens in a new tab)</span>
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socials.map((social) => {
        const isExternal = social.url.startsWith("http");

        return (
          <li key={social.platform}>
            <a
              href={social.url}
              aria-label={`${social.label}${
                isExternal ? " (opens in a new tab)" : ""
              }`}
              className="grid size-10 place-items-center rounded-full border border-line-strong bg-glass text-muted transition hover:-translate-y-0.5 hover:border-accent-line-strong hover:bg-accent-soft hover:text-accent-text"
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <SocialIcon platform={social.platform} className="size-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
