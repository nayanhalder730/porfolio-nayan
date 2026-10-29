import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import type { Profile } from "@/types";
import { SocialLinks } from "@/components/ui/social-links";
import { Container } from "@/components/ui/container";
import { footerNav } from "./navigation";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

interface FooterProps {
  readonly profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-white/8 bg-[#06060a]/80">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#top"
              aria-label={`${profile.name} — back to top`}
              className="inline-flex items-center gap-3"
            >
              <span className="grid size-9 place-items-center rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/25 to-sky-500/15 font-mono text-sm font-semibold text-violet-200">
                NH
              </span>
              <span className="text-sm font-semibold tracking-tight text-white">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
              {profile.role} based in {profile.location}. Learning in public and
              building with the MERN stack.
            </p>
            <div className="mt-5">
              <SocialLinks socials={profile.socials} />
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Explore
            </h2>
            <ul className="mt-4 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Connect
            </h2>
            <ul className="mt-4 space-y-3">
              {profile.socials.map((social) => {
                const isExternal = social.url.startsWith("http");

                return (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      className="text-sm text-zinc-400 transition hover:text-white"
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

        <div className="mt-12 flex flex-col gap-4 border-t border-white/5 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with Next.js, Tailwind CSS, and Lucide
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-white"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
