import portfolioJson from "../../public/data/portfolio.json";
import projectsJson from "../../public/data/projects.json";
import type {
  EducationStatus,
  Profile,
  Project,
  SocialLink,
  SocialPlatform,
} from "@/types";

/**
 * Content comes from the two local JSON files in `public/data`. Importing them
 * directly keeps the portfolio fully static — no backend, API, or network fetch
 * is involved. The guards below validate the shape at build time so a bad edit
 * to either JSON file fails loudly instead of silently breaking the UI.
 */

const socialPlatforms: readonly SocialPlatform[] = [
  "email",
  "facebook",
  "github",
  "linkedin",
];

const educationStatuses: readonly EducationStatus[] = [
  "completed",
  "incomplete",
  "Last year",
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

function isSkillGroup(value: unknown): value is { category: string; items: string[] } {
  return (
    isRecord(value) &&
    isString(value.category) &&
    isStringArray(value.items)
  );
}

function isEducationEntry(value: unknown): value is {
  level: string;
  status: EducationStatus;
  description: string;
} {
  return (
    isRecord(value) &&
    isString(value.level) &&
    isString(value.status) &&
    educationStatuses.includes(value.status as EducationStatus) &&
    isString(value.description)
  );
}

function isExperienceEntry(value: unknown): value is {
  role: string;
  organization: string;
  period: string;
  description: string;
  technologies: string[];
} {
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
    (value.clientRepositoryUrl === undefined ||
      value.clientRepositoryUrl === null ||
      isString(value.clientRepositoryUrl)) &&
    (value.serverRepositoryUrl === undefined ||
      value.serverRepositoryUrl === null ||
      isString(value.serverRepositoryUrl)) &&
    (value.githubUrl === null || isString(value.githubUrl)) &&
    (value.liveUrl === null || isString(value.liveUrl)) &&
    (value.serverLiveUrl === undefined ||
      value.serverLiveUrl === null ||
      isString(value.serverLiveUrl)) &&
    isStringArray(value.features) &&
    isStringArray(value.challenges) &&
    isStringArray(value.solutions) &&
    isStringArray(value.futureImprovements)
  );
}

function isProjectList(value: unknown): value is Project[] {
  return Array.isArray(value) && value.every(isProject);
}

function requireValid<T>(
  value: unknown,
  guard: (value: unknown) => value is T,
  label: string,
): T {
  if (!guard(value)) {
    throw new Error(`${label} has an unexpected shape. Check it against src/types/index.ts.`);
  }
  return value;
}

export const profile: Profile = requireValid(
  portfolioJson,
  isProfile,
  "public/data/portfolio.json",
);

export const projects: readonly Project[] = requireValid(
  projectsJson,
  isProjectList,
  "public/data/projects.json",
);

/** GitHub profile URL, read from the protected social links in portfolio.json. */
export const githubUrl = profile.socials.find(
  (social) => social.platform === "github",
)?.url;
