import { cacheLife } from "next/cache";
import { headers } from "next/headers";
import type {
  EducationEntry,
  EducationStatus,
  ExperienceEntry,
  Profile,
  Project,
  SkillGroup,
  SocialLink,
  SocialPlatform,
} from "@/types";

export interface PortfolioSnapshot {
  readonly profile: Profile | null;
  readonly projects: readonly Project[];
  readonly profileError: string | null;
  readonly projectsError: string | null;
}

interface FetchResult<T> {
  readonly data: T | null;
  readonly error: string | null;
}

const socialPlatforms: readonly SocialPlatform[] = [
  "email",
  "facebook",
  "github",
  "linkedin",
];

const educationStatuses: readonly EducationStatus[] = [
  "completed",
  "incomplete",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isSocialLink(value: unknown): value is SocialLink {
  return (
    isRecord(value) &&
    isString(value.platform) &&
    socialPlatforms.includes(value.platform as SocialPlatform) &&
    isString(value.label) &&
    isString(value.url)
  );
}

function isSkillGroup(value: unknown): value is SkillGroup {
  return (
    isRecord(value) &&
    isString(value.category) &&
    isStringArray(value.items)
  );
}

function isEducationEntry(value: unknown): value is EducationEntry {
  return (
    isRecord(value) &&
    isString(value.level) &&
    isString(value.status) &&
    educationStatuses.includes(value.status as EducationStatus) &&
    isString(value.description)
  );
}

function isExperienceEntry(value: unknown): value is ExperienceEntry {
  return (
    isRecord(value) &&
    isString(value.role) &&
    isString(value.organization) &&
    isString(value.period) &&
    isString(value.description) &&
    isStringArray(value.technologies)
  );
}

function isProfile(value: unknown): value is Profile {
  return (
    isRecord(value) &&
    isString(value.name) &&
    isString(value.role) &&
    isString(value.location) &&
    isString(value.email) &&
    (value.phone === null || isString(value.phone)) &&
    (value.whatsapp === null || isString(value.whatsapp)) &&
    isString(value.about) &&
    isString(value.experienceNote) &&
    Array.isArray(value.socials) &&
    value.socials.every(isSocialLink) &&
    Array.isArray(value.skills) &&
    value.skills.every(isSkillGroup) &&
    Array.isArray(value.education) &&
    value.education.every(isEducationEntry) &&
    Array.isArray(value.experience) &&
    value.experience.every(isExperienceEntry)
  );
}

function isProject(value: unknown): value is Project {
  return (
    isRecord(value) &&
    isString(value.slug) &&
    isString(value.name) &&
    isString(value.description) &&
    (value.image === null || isString(value.image)) &&
    isStringArray(value.technologies) &&
    isString(value.repositoryUrl) &&
    (value.githubUrl === null || isString(value.githubUrl)) &&
    (value.liveUrl === null || isString(value.liveUrl)) &&
    isStringArray(value.features) &&
    isStringArray(value.challenges) &&
    isStringArray(value.solutions) &&
    isStringArray(value.futureImprovements)
  );
}

function isProjectList(value: unknown): value is Project[] {
  return Array.isArray(value) && value.every(isProject);
}

async function fetchJson<T>(
  url: string,
  validate: (value: unknown) => value is T,
): Promise<FetchResult<T>> {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      return {
        data: null,
        error: `Request failed with status ${response.status}.`,
      };
    }

    const json: unknown = await response.json();

    if (!validate(json)) {
      return {
        data: null,
        error: "The data file has an unexpected shape.",
      };
    }

    return { data: json, error: null };
  } catch {
    return {
      data: null,
      error: "The data file could not be reached.",
    };
  }
}

/**
 * Public files are served from the same origin. A relative URL cannot be used
 * in a server-side fetch, so derive an absolute origin from the request and
 * allow an explicit override for deployments with a fixed public URL.
 */
async function getSiteOrigin(): Promise<string> {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL
    ?.trim()
    .replace(/\/+$/, "");

  if (configuredOrigin) {
    return configuredOrigin;
  }

  const headerList = await headers();
  const host = (headerList.get("x-forwarded-host") ?? headerList.get("host"))
    ?.split(",")[0]
    ?.trim();

  if (!host) {
    throw new Error("Unable to determine the site origin.");
  }

  const forwardedProtocol = headerList
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const isLocal =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]");
  const protocol = forwardedProtocol ?? (isLocal ? "http" : "https");

  return `${protocol}://${host}`;
}

async function fetchPortfolioData(origin: string): Promise<PortfolioSnapshot> {
  "use cache";
  cacheLife("hours");

  const [portfolio, projects] = await Promise.all([
    fetchJson(`${origin}/data/portfolio.json`, isProfile),
    fetchJson(`${origin}/data/projects.json`, isProjectList),
  ]);

  return {
    profile: portfolio.data,
    profileError: portfolio.error,
    projects: projects.data ?? [],
    projectsError: projects.error,
  };
}

export async function getPortfolioData(): Promise<PortfolioSnapshot> {
  try {
    const origin = await getSiteOrigin();
    return await fetchPortfolioData(origin);
  } catch {
    return {
      profile: null,
      projects: [],
      profileError: "The portfolio data could not be loaded.",
      projectsError: "The project data could not be loaded.",
    };
  }
}
