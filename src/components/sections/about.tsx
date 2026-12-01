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
      value: "1 yr +",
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
      label: "Last Year",
      detail: "Education",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-white/5 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-heading"
              eyebrow="About"
              title="A developer learning by building."
              description="An honest look at where I started, what I'm learning, and what keeps me going."
            />

            <div className="mt-8 space-y-6 text-base leading-8 text-zinc-400">
              <p className="text-lg leading-8 text-zinc-300">{profile.about}</p>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white">
                  Programming journey
                </h4>
                <p className="text-zinc-400">
                  I started learning web development about a year ago through
                  YouTube tutorials and online courses. Since then, I&apos;ve
                  been applying every new concept to hands-on projects, working
                  with the MERN stack to build complete web applications.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white">
                  Self-learning process
                </h4>
                <p className="text-zinc-400">
                  Most of what I know has come from self-directed learning —
                  YouTube tutorials, online courses, and plenty of practice.
                  I&apos;m now focused on turning that foundation into complete,
                  working web applications.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white">
                  Development focus
                </h4>
                <p className="text-zinc-400">
                  I enjoy building full-stack web applications — from interface
                  details to data and authentication. My focus is on the MERN
                  stack (MongoDB, Express.js, React, Node.js), creating
                  practical tools and portals that solve real problems.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white">
                  Current technical interests
                </h4>
                <p className="text-zinc-400">
                  I&apos;m exploring authentication (Better Auth), full-stack
                  frameworks (Next.js), and practical UI libraries (Tailwind
                  CSS, HeroUI, DaisyUI). Every new concept goes straight into a
                  project.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                When I&apos;m not coding
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map(({ label, icon: Icon }) => (
                  <li key={label}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-zinc-300">
                      <Icon
                        className="size-4 text-violet-300"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-4">
              <h4 className="text-sm font-semibold text-white">Future goals</h4>
              <p className="text-zinc-400">
                I aim to keep building a stronger full-stack foundation,
                learning consistently and turning each concept into a working
                project. My goal is to become a confident MERN stack developer
                capable of shipping complete, production-ready applications.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition hover:border-violet-400/30 hover:bg-white/[0.05] sm:p-6"
              >
                <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-300">
                  {stat.label}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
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
