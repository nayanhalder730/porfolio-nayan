import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Profile } from "@/types";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { primaryNav } from "./navigation";
import { MobileMenu } from "./mobile-menu";

interface NavbarProps {
  readonly profile: Profile;
}

export function Navbar({ profile }: NavbarProps) {
  const githubUrl = profile.socials.find(
    (social) => social.platform === "github",
  )?.url;

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#08080c]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-18 sm:px-8"
      >
        <a
          href="#top"
          aria-label={`${profile.name} — back to top`}
          className="group inline-flex items-center gap-3"
        >
          <Image
            src="/profil.jpg"
            alt={`${profile.name} logo`}
            width={1254}
            height={1254}
            priority
            sizes="40px"
            className="size-9 rounded-xl border border-violet-400/30 object-cover transition group-hover:border-violet-300/50 sm:size-10"
          />
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-white">
              {profile.name}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              MERN Developer
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {primaryNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-violet-400/30 hover:text-white"
            >
              <GitHubIcon className="size-4" />
            </a>
          ) : null}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-100 transition hover:border-violet-300/40 hover:bg-violet-500/20"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <MobileMenu profile={profile} />
      </nav>
    </header>
  );
}
