import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";

interface ProjectsProps {
  readonly projects: readonly Project[];
  readonly githubUrl?: string;
}

export function Projects({ projects, githubUrl }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-line py-8 sm:py-10 lg:py-12"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected work"
            title="Projects built to learn by doing."
            description="Every project links to its source. Live demos appear only where a deployment is available."
          />
          <p className="shrink-0 rounded-full border border-line-strong bg-glass px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-subtle">
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line-strong bg-glass p-6 sm:p-8 sm:mt-10">
            <h3 className="text-base font-semibold text-heading">
              No projects to display yet
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
              Project details will appear here as soon as they are available.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 sm:mt-10">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        )}

        {githubUrl ? (
          <div className="mt-8 flex justify-center">
            <ButtonLink href={githubUrl} external variant="secondary">
              <GitHubIcon className="size-4" />
              More on GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
