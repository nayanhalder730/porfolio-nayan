import { Code2, Database, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Profile } from "@/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";

const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Database,
  Tools: Wrench,
};

interface SkillsProps {
  readonly profile: Profile;
}

export function Skills({ profile }: SkillsProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-t border-line py-8 sm:py-10 lg:py-12"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical skills"
          title="The tools I use to ship."
          description="A focused full-stack toolkit, grouped by how I use it."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:mt-10">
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
                className="group relative overflow-hidden rounded-2xl border border-line bg-glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-line hover:bg-glass-hover"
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
        </div>
      </Container>
    </section>
  );
}
