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
    className: "border-success-line bg-success-soft text-success-text",
  },
  incomplete: {
    label: "Not completed",
    icon: Clock,
    className: "border-line-strong bg-glass text-muted",
  },
  "Last year": {
    label: "Last year",
    icon: Clock,
    className: "border-sky-line bg-sky-soft text-sky-text",
  },
};

interface BackgroundProps {
  readonly profile: Profile;
}

export function Background({ profile }: BackgroundProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 border-t border-line py-8 sm:py-10 lg:py-12"
    >
      <Container>
        <SectionHeading
          id="education-heading"
          eyebrow="Education & background"
          title="An honest snapshot of where I am."
          description="No inflated timeline — just the foundation I'm building from and the direction I'm heading."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-glass p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-line pb-5">
              <span className="grid size-10 place-items-center rounded-xl border border-accent-line bg-accent-soft text-accent-text">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-heading">Education</h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Academic background
                </p>
              </div>
            </div>

            {profile.education.length === 0 ? (
              <p className="mt-6 rounded-xl border border-dashed border-line-strong bg-glass p-4 text-sm leading-6 text-muted">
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
                        <h4 className="text-sm font-semibold text-heading">
                          {entry.level}
                        </h4>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${status.className}`}
                        >
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        {entry.description}
                      </p>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          <div className="flex flex-col rounded-2xl border border-line bg-glass p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-line pb-5">
              <span className="grid size-10 place-items-center rounded-xl border border-sky-line bg-sky-soft text-sky-text">
                <Briefcase className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-heading">Experience</h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Professional background
                </p>
              </div>
            </div>

            {profile.experience.length > 0 ? (
              <ol className="mt-6 space-y-6">
                {profile.experience.map((entry) => (
                  <li key={`${entry.role}-${entry.organization}`}>
                    <h4 className="text-sm font-semibold text-heading">
                      {entry.role}
                    </h4>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                      {entry.organization} · {entry.period}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {entry.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {entry.technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full border border-line-strong bg-glass px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-6 flex flex-1 flex-col items-start justify-center rounded-xl border border-dashed border-line-strong bg-glass p-6">
                <span className="grid size-10 place-items-center rounded-xl border border-line-strong bg-glass text-muted">
                  <Briefcase className="size-5" aria-hidden="true" />
                </span>
                <h4 className="mt-4 text-base font-semibold text-heading">
                  {profile.experienceNote}
                </h4>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Instead, I&apos;m building projects that push me to learn the
                  full stack — from interface details to data and authentication.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-accent-line bg-gradient-to-r from-accent-soft to-sky-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-accent-line bg-accent-soft text-accent-text">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-heading">
                Currently building a stronger full-stack foundation
              </p>
              <p className="mt-1 text-sm text-muted">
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
