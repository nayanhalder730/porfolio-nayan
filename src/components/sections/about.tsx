import type { Profile, Project } from "@/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Film, Gamepad2, Plane } from "lucide-react";

const interests = [
  { label: "Movie", icon: Film },
  { label: "Gaming", icon: Gamepad2 },
  { label: "Travelling", icon: Plane },
];

interface AboutProps {
  readonly profile: Profile;
  readonly projects: readonly Project[];
}

export function About({ profile, projects }: AboutProps) {
  const skillCount = profile.skills.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  const stats = [
    {
      value: "1 yr",
      label: "Learning journey",
      detail: "Self-directed",
    },
    {
      value: String(projects.length).padStart(2, "0"),
      label: "Projects built",
      detail: "On GitHub",
    },
    {
      value: String(skillCount),
      label: "Technologies",
      detail: "Across the stack",
    },
    {
      value: "HSC",
      label: "Completed",
      detail: "Education",
    },
       {
      value: "BSC",
      label: "Incomplete",
      detail: "Education",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="A Full Stack Developer, learning by building."
              description="A concise look at my background, focus and the work I'm doing now."
            />

            <div className="mt-8 space-y-5 text-base leading-8 text-muted">
              <p className="text-lg leading-8 text-muted">{profile.about}</p>
              <p>
                Most of what I know comes from self-directed learning — YouTube
                tutorials, online courses and consistent practice. I apply each
                new concept to projects that cover interfaces, APIs, databases
                and authentication.
              </p>
              <p>
                I enjoy turning ideas into practical, responsive applications
                and growing through real-world challenges, one project at a
                time.
              </p>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                When I&apos;m not coding
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map(({ label, icon: Icon }) => (
                  <li key={label}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-glass px-3 py-2 text-sm text-muted">
                      <Icon
                        className="size-4 text-accent-text"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-line bg-glass p-5 transition hover:border-accent-line-strong hover:bg-glass-hover sm:p-6"
              >
                <p className="text-2xl font-semibold tracking-tight text-heading sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-muted">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
