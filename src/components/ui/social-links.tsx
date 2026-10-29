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
                className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300 transition hover:border-violet-400/30 hover:bg-white/[0.06] hover:text-white"
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition group-hover:border-violet-400/30 group-hover:text-violet-200">
                  <SocialIcon platform={social.platform} className="size-4" />
                </span>
                <span>{social.label}</span>
                <ArrowUpRight
                  className="ml-auto size-4 text-zinc-600 transition group-hover:text-violet-300"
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
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200"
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
