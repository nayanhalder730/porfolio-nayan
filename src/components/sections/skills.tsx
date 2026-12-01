import {
  Code2,
  Database,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Profile, Project } from "@/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";

const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Database,
  Authentication: ShieldCheck,
  "Tools & Technologies": Wrench,
};

interface SkillsProps {
  readonly profile: Profile;
  readonly projects: readonly Project[];
}

export function Skills({ profile, projects }: SkillsProps) {
  // Tools are derived from the technologies already listed in projects.json —
  // nothing is invented, and there is only one source of truth for content.
  const declared = new Set(
    profile.skills.flatMap((group) =>
      group.items.map((item) => item.toLowerCase()),
    ),
  );
  const tools = Array.from(
    new Set(projects.flatMap((project) => [...project.technologies])),
  ).filter((item) => !declared.has(item.toLowerCase()));

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical skills"
          title="The tools I use to ship."
          description="A focused full-stack toolkit, grouped by how I use it."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line-strong bg-glass p-6 sm:col-span-2">
              <p className="text-sm leading-6 text-muted">
                Skill details are being updated.
              </p>
            </div>
          ) : null}

          {profile.skills.map((group, index) => {
            const Icon = categoryIcons[group.category] ?? Code2;

            return (
              <div
                key={group.category}
                className={`group relative overflow-hidden rounded-2xl border border-line bg-glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-line hover:bg-glass-hover ${
                  index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className="absolute -right-10 -top-10 size-32 rounded-full bg-accent-soft blur-2xl transition duration-500 group-hover:bg-accent-soft"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-accent-line bg-accent-soft text-accent-text">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-heading">
                        {group.category}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                        {group.items.length} technologies
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </ul>
              </div>
            );
          })}

          {tools.length > 0 ? (
            <div className="group relative overflow-hidden rounded-2xl border border-sky-line bg-sky-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-line-strong">
              <div
                className="absolute -right-10 -top-10 size-32 rounded-full bg-sky-soft blur-2xl transition duration-500 group-hover:bg-accent-soft"
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-sky-line bg-sky-soft text-sky-text">
                    <Wrench className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-heading">
                      Tools &amp; Technologies
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                      {tools.length} from my projects
                    </p>
                  </div>
                </div>
              </div>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="relative overflow-hidden rounded-2xl border border-accent-line bg-gradient-to-br from-accent-soft via-glass to-sky-soft p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-accent-line bg-gradient-to-br from-violet-500/30 to-sky-500/20 text-accent-text">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-heading">
                  Learning path
                </h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Self-directed
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">
              About a year of learning through YouTube and online courses, with
              every new concept applied to a project.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
