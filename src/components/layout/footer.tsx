import Image from "next/image";
import { ArrowUp } from "lucide-react";
import type { Profile } from "@/types";
import { SocialLinks } from "@/components/ui/social-links";
import { Container } from "@/components/ui/container";
import { footerNav } from "./navigation";

interface FooterProps {
  readonly profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="relative border-t border-line bg-footer">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" aria-hidden="true" />
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              aria-label={`${profile.name} — back to top`}
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/profil.jpg"
                alt={`${profile.name} logo`}
                width={1254}
                height={1254}
                priority
                sizes="40px"
                className="size-9 rounded-xl border border-accent-line object-cover sm:size-10"
              />
              <span className="text-sm font-semibold tracking-tight text-heading">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              {profile.role} based in {profile.location}. Learning in public and
              building modern full-stack applications.
            </p>
            <div className="mt-5">
              <SocialLinks socials={profile.socials} />
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-heading"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
              Connect
            </h2>
            <ul className="mt-4 space-y-3">
              {profile.socials.map((social) => {
                const isExternal = social.url.startsWith("http");

                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      className="text-sm text-muted transition-colors hover:text-heading"
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {social.label}
                      {isExternal ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">
            Built with Next.js, Tailwind CSS, and Lucide
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-heading"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
