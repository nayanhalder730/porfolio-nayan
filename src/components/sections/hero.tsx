import Image from "next/image";
import {
  ArrowRight,
  Download,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
} from "lucide-react";
import type { Profile, Project } from "@/types";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";
import { RESUME_CONFIG } from "@/lib/resume";

interface HeroProps {
  readonly profile: Profile;
  readonly projects: readonly Project[];
}

export function Hero({ profile, projects }: HeroProps) {
  const technologyCount = profile.skills.reduce(
    (total, group) => total + group.items.length,
    0,
  );
  const hasResume = RESUME_CONFIG.path !== "/resume.pdf";

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28"
    >
      <div
        className="pointer-events-none absolute -left-40 top-10 size-96 rounded-full bg-violet-600/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-1/3 size-96 rounded-full bg-sky-soft blur-[120px]"
        aria-hidden="true"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="animate-fade-up min-w-0">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-glass px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted shadow-soft backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {profile.role}
            </div>

            <h1
              id="hero-heading"
              className="mt-7 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-heading sm:text-5xl lg:text-6xl"
            >
              <span className="block font-mono text-sm font-normal uppercase tracking-[0.2em] text-accent-text sm:text-base">
                Hi, I&apos;m {profile.name}
              </span>
              <span className="mt-4 block">
                Building modern web experiences as a{" "}
                <span className="text-gradient">Full Stack Developer</span>.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              I build end-to-end web applications — from thoughtful interfaces
              to APIs and data — turning what I learn into working projects.
              Based in {profile.location}, focused on React, Next.js, Node.js,
              and MongoDB.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" size="lg">
                View Projects
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </ButtonLink>

              <ButtonLink href="#contact" variant="secondary" size="lg">
                <Mail className="size-4" aria-hidden="true" />
                Contact Me
              </ButtonLink>

              <ButtonLink
                href={hasResume ? RESUME_CONFIG.path : "#contact"}
                variant="ghost"
                size="lg"
                download={
                  hasResume ? `${profile.name}-resume.pdf` : undefined
                }
                ariaLabel={
                  hasResume
                    ? "Download resume"
                    : "Resume coming soon; contact me"
                }
              >
                <Download className="size-4" aria-hidden="true" />
                {hasResume ? RESUME_CONFIG.label : "Resume coming soon"}
              </ButtonLink>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                Find me
              </span>
              <SocialLinks socials={profile.socials} />
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-subtle">
              <li className="inline-flex items-center gap-1.5">
                <MapPin
                  className="size-3.5 text-accent-text"
                  aria-hidden="true"
                />
                {profile.location}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <GraduationCap
                  className="size-3.5 text-accent-text"
                  aria-hidden="true"
                />
                HSC completed
              </li>
              <li className="inline-flex items-center gap-1.5">
                <FolderGit2
                  className="size-3.5 text-accent-text"
                  aria-hidden="true"
                />
                {String(projects.length).padStart(2, "0")} projects on GitHub
              </li>
            </ul>
          </div>

          <div className="animate-fade-up-delayed relative mx-auto w-full min-w-0 max-w-md lg:justify-self-end">
            <div
              className="animate-glow-pulse absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-violet-500/25 via-fuchsia-500/10 to-sky-500/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="animate-float relative min-w-0 overflow-hidden rounded-3xl border border-line-strong bg-card-raised p-2 shadow-panel backdrop-blur">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/profil.jpg"
                  alt={`${profile.name} — professional profile photo`}
                  width={800}
                  height={800}
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 400px"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                <span className="inline-flex items-center gap-2 text-[11px] text-subtle">
                  <span
                    className="size-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  Learning full-stack development
                </span>
                <span className="font-mono text-[10px] text-faint">
                  v1.0
                </span>
              </div>
            </div>

            <div className="animate-float absolute -right-4 top-16 hidden items-center gap-2 rounded-xl border border-line-strong bg-card-raised px-3 py-2 shadow-soft backdrop-blur sm:flex">
              <FolderGit2
                className="size-4 text-accent-text"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-muted">
                {String(projects.length).padStart(2, "0")} projects
              </span>
            </div>
            <div className="animate-float-delayed absolute -left-4 bottom-16 hidden items-center gap-2 rounded-xl border border-line-strong bg-card-raised px-3 py-2 shadow-soft backdrop-blur sm:flex">
              <Layers className="size-4 text-sky-text" aria-hidden="true" />
              <span className="font-mono text-[11px] text-muted">
                {technologyCount} technologies
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
