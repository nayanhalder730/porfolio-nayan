import {
  ArrowRight,
  Briefcase,
  Check,
  Clock,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { EducationStatus, Profile } from "@/types";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const statusStyles: Record<
  EducationStatus,
  { label: string; icon: LucideIcon; className: string }
> = {
  completed: {
    label: "Completed",
    icon: Check,
    className: "border-emerald-300/20 bg-emerald-400/10 text-emerald-300",
  },
  incomplete: {
    label: "Not completed",
    icon: Clock,
    className: "border-white/10 bg-white/[0.04] text-zinc-400",
  },
};

interface BackgroundProps {
  readonly profile: Profile;
}

export function Background({ profile }: BackgroundProps) {
  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="scroll-mt-24 border-t border-white/5 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          id="background-heading"
          eyebrow="Education & experience"
          title="An honest snapshot of where I am."
          description="No inflated timeline — just the foundation I'm building from and the direction I'm heading."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-white/8 pb-5">
              <span className="grid size-10 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-200">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">Education</h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Academic background
                </p>
              </div>
            </div>

            {profile.education.length === 0 ? (
              <p className="mt-6 rounded-xl border border-dashed border-white/10 bg-white/[0.015] p-4 text-sm leading-6 text-zinc-400">
                Education details are being updated.
              </p>
            ) : (
              <ol className="mt-6 space-y-6">
                {profile.education.map((entry) => {
                  const status = statusStyles[entry.status];
                  const StatusIcon = status.icon;

                  return (
                    <li key={entry.level} className="relative pl-8">
                      <span
                        className={`absolute left-0 top-0.5 grid size-5 place-items-center rounded-full border ${status.className}`}
                      >
                        <StatusIcon className="size-3" aria-hidden="true" />
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-semibold text-white">
                          {entry.level}
                        </h4>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-zinc-400">
                        {entry.description}
                      </p>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div className="flex flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-white/8 pb-5">
              <span className="grid size-10 place-items-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-200">
                <Briefcase className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">Experience</h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Professional background
                </p>
              </div>
            </div>

            {profile.experience.length > 0 ? (
              <ol className="mt-6 space-y-6">
                {profile.experience.map((entry) => (
                  <li key={`${entry.role}-${entry.organization}`}>
                    <h4 className="text-sm font-semibold text-white">
                      {entry.role}
                    </h4>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      {entry.organization} · {entry.period}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {entry.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {entry.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-6 flex flex-1 flex-col items-start justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.015] p-6">
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400">
                  <Briefcase className="size-5" aria-hidden="true" />
                </span>
                <h4 className="mt-4 text-base font-semibold text-white">
                  {profile.experienceNote}
                </h4>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Instead, I&apos;m building projects that push me to learn the
                  full stack — from interface details to data and authentication.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-white/8 bg-gradient-to-r from-violet-500/[0.08] to-sky-500/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-200">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-white">
                Currently building a stronger full-stack foundation
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                Learning consistently and turning each concept into a working
                project.
              </p>
            </div>
          </div>
          <ButtonLink href="#projects" variant="secondary" size="sm">
            View projects
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
