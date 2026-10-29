import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ExternalLink, FolderGit2 } from "lucide-react";
import type { Project } from "@/types";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";

interface ProjectDetailPageProps {
  params: { readonly slug: string };
}

function isProject(value: unknown): value is Project {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    typeof (value as Record<string, unknown>).slug === "string" &&
    typeof (value as Record<string, unknown>).name === "string"
  );
}

async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("hours");

  try {
    const origin = process.env.NEXT_PUBLIC_SITE_URL
      ?.trim()
      .replace(/\/+$/, "") || "http://localhost:3000";

    const response = await fetch(`${origin}/data/projects.json`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const projects: unknown = await response.json();

    if (!Array.isArray(projects)) {
      return null;
    }

    const project = projects.find(
      (item: unknown) => isProject(item) && item.slug === slug,
    );

    return project ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const slug = (params as { readonly slug: string }).slug;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      description: "The requested project could not be found.",
    };
  }

  return {
    title: `${project.name} | Nayan Halder`,
    description: project.description,
    openGraph: {
      title: `${project.name} | Nayan Halder`,
      description: project.description,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${project.name} | Nayan Halder`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const slug = params.slug;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const externalUrl = project.githubUrl ?? project.repositoryUrl;

  return (
    <section
      aria-labelledby="project-detail-heading"
      className="border-t border-white/5 py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <nav className="mb-10">
          <ButtonLink
            href="/#projects"
            variant="secondary"
            size="sm"
            ariaLabel="Back to projects"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to projects
          </ButtonLink>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-violet-500/35 via-fuchsia-500/10 to-sky-500/25">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.name} project screenshot`}
                width={800}
                height={450}
                className="absolute inset-0 w-full h-full object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="eager"
              />
            ) : (
              <>
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="text-6xl font-semibold tracking-tighter text-white/20 sm:text-8xl">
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
                <p className="absolute bottom-4 left-4 text-sm text-zinc-400">
                  Project screenshot not yet added. Place an image at
                  <code className="font-mono text-zinc-500">
                    /projects/{project.slug}.jpg
                  </code>
                  .
                </p>
              </>
            )}
          </div>

          <div>
            <SectionHeading
              eyebrow="Project"
              title={project.name}
              description={project.description}
            />

            <div className="mt-8">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-4">
                Technologies used
              </h3>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Tag key={technology}>{technology}</Tag>
                ))}
              </ul>
            </div>

            {project.features.length > 0 ? (
              <div className="mt-8">
                <h3 className="text-base font-semibold text-white mb-4">
                  Key features
                </h3>
                <ul className="space-y-3 text-sm leading-7 text-zinc-400">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 flex size-5 shrink-0 place-items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 text-[10px]">
                        <FolderGit2 className="size-3" aria-hidden="true" />
                      </span>
                      <p>{feature}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {(project.challenges.length > 0 ||
              project.solutions.length > 0) && (
              <div className="mt-8">
                <h3 className="text-base font-semibold text-white mb-4">
                  Development challenges &amp; solutions
                </h3>
                <ol className="space-y-6 text-sm leading-7 text-zinc-400">
                  {project.challenges.map((challenge, index) => (
                    <li key={challenge} className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                      <div className="flex-1">
                        <p className="font-medium text-white">
                          Challenge {index + 1}: {challenge}
                        </p>
                        {project.solutions[index] ? (
                          <p className="mt-1.5 text-zinc-400">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet-300">
                              Addressed by:
                            </span>{" "}
                            {project.solutions[index]}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {project.futureImprovements.length > 0 ? (
              <div className="mt-8">
                <h3 className="text-base font-semibold text-white mb-4">
                  Future improvements
                </h3>
                <ul className="space-y-3 text-sm leading-7 text-zinc-400">
                  {project.futureImprovements.map((improvement) => (
                    <li key={improvement} className="flex items-start gap-3">
                      <span className="mt-1 flex size-5 shrink-0 place-items-center rounded-full border border-sky-400/20 bg-sky-500/10 text-sky-300 text-[10px]">
                        <ArrowLeft className="size-3" aria-hidden="true" />
                      </span>
                      <p>{improvement}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-10 flex flex-wrap gap-4">
              {externalUrl ? (
                <ButtonLink
                  href={externalUrl}
                  external
                  size="sm"
                  ariaLabel={`${project.name} source code (opens in a new tab)`}
                >
                  <FolderGit2 className="size-4" aria-hidden="true" />
                  View on GitHub
                </ButtonLink>
              ) : null}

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
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/8">
          <p className="text-sm text-zinc-500">
            Screenshot placeholder: place a project image at{" "}
            <code className="font-mono text-zinc-400">
              /projects/{project.slug}.jpg
            </code>
            and update the `image` field in
            <code className="font-mono text-zinc-400">public/data/projects.json</code>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
