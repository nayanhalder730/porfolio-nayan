import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import type { Profile } from "@/types";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { RESUME_CONFIG } from "@/lib/resume";
import { primaryNav } from "./navigation";
import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

interface NavbarProps {
  readonly profile: Profile;
}

export function Navbar({ profile }: NavbarProps) {
  const githubUrl = profile.socials.find(
    (social) => social.platform === "github",
  )?.url;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-nav backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:h-18 sm:px-8"
      >
        <a
          href="#top"
          aria-label={`${profile.name} — back to top`}
          className="group inline-flex shrink-0 items-center gap-3"
        >
          <span className="relative">
            <span className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-violet-500/40 to-sky-500/30 opacity-0 blur-md transition duration-300 group-hover:opacity-100" aria-hidden="true" />
            <Image
              src="/profil.jpg"
              alt={`${profile.name} logo`}
              width={1254}
              height={1254}
              priority
              sizes="40px"
              className="relative size-9 rounded-xl border border-accent-line object-cover transition duration-300 group-hover:border-accent-line-strong sm:size-10"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-heading">
              {profile.name}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
              Full Stack Developer
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted transition-colors duration-200 hover:bg-glass-hover hover:text-heading"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={RESUME_CONFIG.path}
            download={RESUME_CONFIG.fileName}
            aria-label={`Download resume (${RESUME_CONFIG.fileName})`}
            title={RESUME_CONFIG.label}
            className="grid size-9 place-items-center rounded-full border border-line-strong bg-glass text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line-strong hover:text-accent-text"
          >
            <Download className="size-4" aria-hidden="true" />
          </a>
          <ThemeToggle />

          <div className="hidden items-center gap-2 lg:flex">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="grid size-9 place-items-center rounded-full border border-line-strong bg-glass text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line-strong hover:text-accent-text"
              >
                <GitHubIcon className="size-4" />
              </a>
            ) : null}
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent-line bg-accent-soft px-4 py-2 text-sm font-medium text-accent-text transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line-strong hover:bg-accent-soft"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <MobileMenu profile={profile} />
        </div>
      </nav>
    </header>
  );
}
