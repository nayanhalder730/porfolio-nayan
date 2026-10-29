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
  readonly error?: string | null;
}

export function Projects({
  projects,
  githubUrl,
  error = null,
}: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-white/5 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected work"
            title="Projects built to learn by doing."
            description="Every project links to its source. Live demos appear only where a verified deployment is available."
          />
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>

        {error ? (
          <div className="mt-12 rounded-2xl border border-red-400/20 bg-red-500/[0.06] p-6 sm:p-8">
            <h3 className="text-base font-semibold text-white">
              Projects could not be loaded
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
              The project data is temporarily unavailable. Please reload the
              page to try again.
            </p>
            <div className="mt-5">
              <ButtonLink href="/" variant="secondary" size="sm">
                Reload page
              </ButtonLink>
            </div>
          </div>
        ) : projects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-white/10 bg-white/[0.015] p-6 sm:p-8">
            <h3 className="text-base font-semibold text-white">
              No projects to display yet
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">
              Project details will appear here as soon as they are available.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        )}

        {githubUrl ? (
          <div className="mt-10 flex justify-center">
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
