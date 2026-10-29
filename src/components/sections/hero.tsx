import {
  ArrowRight,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import type { Profile, Project } from "@/types";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/ui/social-links";

interface HeroProps {
  readonly profile: Profile;
  readonly projects: readonly Project[];
}

export function Hero({ profile, projects }: HeroProps) {
  const technologyCount = profile.skills.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-20 pt-16 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="animate-fade-up min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {profile.role}
            </div>

            <h1
              id="hero-heading"
              className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span className="block font-mono text-sm font-normal uppercase tracking-[0.2em] text-violet-300 sm:text-base">
                Hi, I&apos;m {profile.name}
              </span>
              <span className="mt-4 block">
                Building modern web experiences with the{" "}
                <span className="text-gradient">MERN stack</span>.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">
              A MERN stack developer from {profile.location}, learning to build
              modern web applications and working toward full-stack development
              through hands-on projects.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" size="lg">
                View projects
                <ArrowRight
                  className="size-4 transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg">
                <Mail className="size-4" aria-hidden="true" />
                Contact me
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                Find me
              </span>
              <SocialLinks socials={profile.socials} />
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500">
              <li className="inline-flex items-center gap-1.5">
                <MapPin
                  className="size-3.5 text-violet-300"
                  aria-hidden="true"
                />
                {profile.location}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <GraduationCap
                  className="size-3.5 text-violet-300"
                  aria-hidden="true"
                />
                HSC completed
              </li>
              <li className="inline-flex items-center gap-1.5">
                <FolderGit2
                  className="size-3.5 text-violet-300"
                  aria-hidden="true"
                />
                {projects.length} projects on GitHub
              </li>
            </ul>
          </div>

          <div className="animate-fade-up-delayed relative mx-auto w-full min-w-0 max-w-md lg:justify-self-end">
            <div
              className="animate-glow-pulse absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-violet-500/25 via-fuchsia-500/10 to-sky-500/25 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c15]/90 shadow-2xl shadow-black/50 backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-red-400/70" />
                  <span className="size-2.5 rounded-full bg-amber-300/70" />
                  <span className="size-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  developer.ts
                </span>
                <Terminal className="size-3.5 text-zinc-600" aria-hidden="true" />
              </div>

              <pre className="overflow-x-auto whitespace-pre-wrap break-words p-5 font-mono text-[11.5px] leading-6 text-zinc-300 sm:text-[13px]">
                <code>
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-300">developer</span>{" "}
                  <span className="text-zinc-500">=</span>{" "}
                  <span className="text-zinc-400">{"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-zinc-400">name</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;{profile.name}&quot;
                  </span>
                  <span className="text-zinc-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-zinc-400">role</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;{profile.role}&quot;
                  </span>
                  <span className="text-zinc-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-zinc-400">location</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;{profile.location}&quot;
                  </span>
                  <span className="text-zinc-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-zinc-400">focus</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;Full-stack development&quot;
                  </span>
                  <span className="text-zinc-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-zinc-400">learning</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-amber-300">true</span>
                  <span className="text-zinc-500">,</span>
                  {"\n"}
                  <span className="text-zinc-400">{"};"}</span>
                </code>
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 px-5 py-3">
                <span className="inline-flex items-center gap-2 text-[11px] text-zinc-500">
                  <span
                    className="size-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  Learning full-stack development
                </span>
                <span className="font-mono text-[10px] text-zinc-600">v1.0</span>
              </div>
            </div>

            <div className="animate-float absolute -right-4 top-16 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#11111b]/90 px-3 py-2 shadow-xl shadow-black/30 backdrop-blur sm:flex">
              <FolderGit2
                className="size-4 text-violet-300"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-zinc-300">
                {String(projects.length).padStart(2, "0")} projects
              </span>
            </div>

            <div className="animate-float-delayed absolute -left-4 bottom-16 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#11111b]/90 px-3 py-2 shadow-xl shadow-black/30 backdrop-blur sm:flex">
              <Layers className="size-4 text-sky-300" aria-hidden="true" />
              <span className="font-mono text-[11px] text-zinc-300">
                {technologyCount} technologies
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
