import Image from "next/image";
import { ExternalLink, FolderGit2 } from "lucide-react";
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

export function ProjectCard({ project, index }: ProjectCardProps) {
  const palette = palettes[index % palettes.length];
  const hasLiveDemo = Boolean(project.liveUrl);
  const detailUrl = `/projects/${project.slug}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#0b0b12]/70 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-2xl hover:shadow-violet-950/20">
      <div
        className={`relative aspect-[16/9] overflow-hidden border-b border-white/8 bg-gradient-to-br ${palette}`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} project screenshot`}
            width={640}
            height={360}
            className="absolute inset-0 w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:28px_28px]"
              aria-hidden="true"
            />
            <div
              className="absolute -right-8 -top-8 size-36 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:bg-white/20"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="text-6xl font-semibold tracking-tighter text-white/20 transition duration-500 group-hover:scale-105 group-hover:text-white/30 sm:text-7xl">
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
        <div className="absolute left-4 top-4 font-mono text-[11px] tracking-[0.2em] text-white/60">
          {String(index + 1).padStart(2, "0")}
        </div>
        <div
          className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur ${
            hasLiveDemo
              ? "border-emerald-300/25 bg-emerald-400/10 text-emerald-200"
              : "border-white/10 bg-black/20 text-zinc-300"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              hasLiveDemo ? "bg-emerald-300" : "bg-zinc-500"
            }`}
            aria-hidden="true"
          />
          {hasLiveDemo ? "Live demo" : "Code only"}
        </div>
        <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-2.5 py-1 font-mono text-[10px] text-white/70 backdrop-blur">
          <FolderGit2 className="size-3" aria-hidden="true" />
          {project.technologies.length} technologies
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight text-white transition group-hover:text-violet-100">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-6 text-zinc-400">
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

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <ButtonLink
            href={detailUrl}
            size="sm"
            variant="primary"
            ariaLabel={`View details for ${project.name}`}
          >
            View Details
          </ButtonLink>

          <ButtonLink
            href={project.githubUrl ?? project.repositoryUrl}
            external
            size="sm"
            variant="secondary"
            ariaLabel={`${project.name} GitHub repository (opens in a new tab)`}
          >
            <GitHubIcon className="size-4" />
            GitHub
          </ButtonLink>

          {project.liveUrl ? (
            <ButtonLink
              href={project.liveUrl}
              external
              size="sm"
              variant="primary"
              ariaLabel={`${project.name} live demo (opens in a new tab)`}
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live demo
            </ButtonLink>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/10 px-3 py-2 text-xs text-zinc-500">
              No live demo
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
