"use client";

import { useId, useState } from "react";
import { ChevronDown, Film, Gamepad2, Plane } from "lucide-react";
import type { Profile, Project } from "@/types";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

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
  const [expanded, setExpanded] = useState(false);
  const moreContentId = useId();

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
      className="scroll-mt-24 border-t border-line py-8 sm:py-10 lg:py-12"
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

            <div className="mt-8 space-y-5 text-base leading-8 text-muted">
              <p className="text-lg leading-8 text-muted">
                I&apos;m a Full Stack Developer based in {profile.location}. I
                enjoy building practical, responsive web applications that
                connect thoughtful interfaces with reliable backend services.
                I&apos;m continuously learning and improving through hands-on
                projects.
              </p>
            </div>

            <div
              id={moreContentId}
              className="grid overflow-hidden transition-[grid-template-rows] duration-500 ease-in-out"
              style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
              aria-hidden={!expanded}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="space-y-5 pt-2 text-base leading-8 text-muted">
                  <p>
                    I started learning web development through YouTube tutorials
                    and online courses, and since then I&apos;ve applied every
                    new concept to hands-on projects rather than stopping at
                    theory.
                  </p>
                  <p>{profile.about}</p>
                  <p>
                    I enjoy solving practical problems — from responsive layouts
                    and protected routes to APIs, authentication and MongoDB
                    data integration — and I keep improving by building,
                    reviewing and learning from each project.
                  </p>
                  <p>
                    My goal is to grow as a software engineer, collaborate with
                    development teams and contribute to complete,
                    production-ready applications.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls={moreContentId}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-glass px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent-line-strong hover:text-heading"
            >
              {expanded ? "Show Less" : "Learn More About Me"}
              <ChevronDown
                className={`size-4 transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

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
