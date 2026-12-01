import Image from "next/image";
import { ExternalLink, FolderGit2, Sparkles } from "lucide-react";
import type { Project } from "@/types";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "./button-link";
import { Tag } from "./tag";

const palettes = [
  "from-violet-500/35 via-fuchsia-500/10 to-sky-500/25",
  "from-sky-500/30 via-cyan-500/10 to-violet-500/25",
  "from-fuchsia-500/30 via-violet-500/10 to-sky-500/25",
  "from-indigo-500/35 via-violet-500/10 to-cyan-500/20",
  "from-cyan-500/30 via-sky-500/10 to-violet-500/25",
  "from-violet-500/30 via-purple-500/10 to-emerald-500/15",
];

interface ProjectCardProps {
  readonly project: Project;
  readonly index: number;
}

function hasUrl(url: string | null | undefined): url is string {
  return typeof url === "string" && url.trim().length > 0;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const palette = palettes[index % palettes.length];
  const clientRepoUrl =
    project.clientRepositoryUrl ?? project.githubUrl ?? project.repositoryUrl;
  const serverRepoUrl = project.serverRepositoryUrl;
  const hasLiveDemo = hasUrl(project.liveUrl);
  const hasNotes =
    project.features.length > 0 ||
    project.challenges.length > 0 ||
    project.solutions.length > 0 ||
    project.futureImprovements.length > 0;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-line-strong hover:shadow-glow">
      <div
        className={`relative aspect-[16/9] overflow-hidden border-b border-line bg-gradient-to-br ${palette}`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} project screenshot`}
            width={640}
            height={360}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        ) : (
          <>
            <div
              className="cover-grid absolute inset-0 opacity-[0.35]"
              aria-hidden="true"
            />
            <div
              className="absolute -right-8 -top-8 size-36 rounded-full bg-cover-orb blur-3xl transition duration-500 group-hover:bg-accent-soft"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="text-6xl font-semibold tracking-tighter text-cover-initial transition duration-500 group-hover:scale-105 group-hover:text-cover-initial-hover sm:text-7xl">
                {project.name
                  .replace(/[^a-zA-Z ]/g, "")
                  .trim()
                  .split(/\s+/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")
                  .toUpperCase() || "PR"}
              </span>
            </div>
          </>
        )}
        <div className="absolute left-4 top-4 font-mono text-[11px] tracking-[0.2em] text-cover-index">
          {String(index + 1).padStart(2, "0")}
        </div>
        <div
          className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur ${
            hasLiveDemo
              ? "border-success-line bg-success-soft text-success-text"
              : "border-line-strong bg-chip text-muted"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              hasLiveDemo ? "bg-success-text" : "bg-faint"
            }`}
            aria-hidden="true"
          />
          {hasLiveDemo ? "Live demo" : "Code only"}
        </div>
        <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-chip px-2.5 py-1 font-mono text-[10px] text-cover-index backdrop-blur">
          <FolderGit2 className="size-3" aria-hidden="true" />
          {project.technologies.length} technologies
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight text-heading transition-colors group-hover:text-accent-text">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label={`${project.name} technologies`}
        >
          {project.technologies.map((technology) => (
            <Tag key={technology}>{technology}</Tag>
          ))}
        </ul>

        {hasNotes ? (
          <details className="group/details mt-5 rounded-xl border border-line bg-glass px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-heading">
              <Sparkles className="size-4 text-accent-text" aria-hidden="true" />
              Project details
              <span className="ml-auto font-mono text-[10px] text-faint transition-transform group-open/details:rotate-180">
                ▾
              </span>
            </summary>
            <div className="mt-4 space-y-4 text-sm leading-6 text-muted">
              {project.features.length > 0 ? (
                <div>
                  <h4 className="font-medium text-heading">Key features</h4>
                  <ul className="mt-2 list-inside list-disc space-y-1">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {project.challenges.length > 0 ? (
                <div>
                  <h4 className="font-medium text-heading">Challenges</h4>
                  <ul className="mt-2 list-inside list-disc space-y-1">
                    {project.challenges.map((challenge, challengeIndex) => (
                      <li key={challenge}>
                        {challenge}
                        {project.solutions[challengeIndex] ? (
                          <span className="text-subtle">
                            {" "}
                            — solved by {project.solutions[challengeIndex]}
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {project.futureImprovements.length > 0 ? (
                <div>
                  <h4 className="font-medium text-heading">Future improvements</h4>
                  <ul className="mt-2 list-inside list-disc space-y-1">
                    {project.futureImprovements.map((improvement) => (
                      <li key={improvement}>{improvement}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </details>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {hasUrl(clientRepoUrl) ? (
            <ButtonLink
              href={clientRepoUrl}
              external
              size="sm"
              variant="secondary"
              ariaLabel={`${project.name} client repository (opens in a new tab)`}
            >
              <GitHubIcon className="size-4" />
              Client Repo
            </ButtonLink>
          ) : null}

          {hasUrl(serverRepoUrl) ? (
            <ButtonLink
              href={serverRepoUrl}
              external
              size="sm"
              variant="secondary"
              ariaLabel={`${project.name} server repository (opens in a new tab)`}
            >
              <FolderGit2 className="size-4" aria-hidden="true" />
              Server Repo
            </ButtonLink>
          ) : null}

          {hasUrl(project.liveUrl) ? (
            <ButtonLink
              href={project.liveUrl}
              external
              size="sm"
              variant="primary"
              ariaLabel={`${project.name} live demo (opens in a new tab)`}
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live Demo
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
