import {
  Code2,
  Database,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Profile } from "@/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";

const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Database,
  Authentication: ShieldCheck,
};

interface SkillsProps {
  readonly profile: Profile;
}

export function Skills({ profile }: SkillsProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-white/5 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="The tools I use to ship."
          description="A focused stack for building full-stack web applications, grouped by how I use it."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] p-6 sm:col-span-2">
              <p className="text-sm leading-6 text-zinc-400">
                Skill details are being updated.
              </p>
            </div>
          ) : null}

          {profile.skills.map((group, index) => {
            const Icon = categoryIcons[group.category] ?? Code2;

            return (
              <div
                key={group.category}
                className={`group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition hover:border-violet-400/25 hover:bg-white/[0.05] ${
                  index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className="absolute -right-10 -top-10 size-32 rounded-full bg-violet-500/10 blur-2xl transition group-hover:bg-violet-500/20"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-200">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {group.category}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        {group.items.length} technologies
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-600">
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

          <div className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.12] via-white/[0.03] to-sky-500/[0.08] p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/30 to-sky-500/20 text-violet-100">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">
                  Learning path
                </h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Self-directed
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-zinc-300">
              About a year of learning through YouTube and online courses, with
              every new concept applied to a project.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
