export type SocialPlatform = "email" | "facebook" | "github" | "linkedin";

export interface SocialLink {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly url: string;
}

export interface SkillGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export type EducationStatus = "completed" | "incomplete" | "Last year";

export interface EducationEntry {
  readonly level: string;
  readonly status: EducationStatus;
  readonly description: string;
}

export interface ExperienceEntry {
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly description: string;
  readonly technologies: readonly string[];
}

export interface Profile {
  readonly name: string;
  readonly role: string;
  readonly location: string;
  readonly email: string;
  readonly phone: string | null;
  readonly whatsapp: string | null;
  readonly about: string;
  readonly experienceNote: string;
  readonly socials: readonly SocialLink[];
  readonly skills: readonly SkillGroup[];
  readonly education: readonly EducationEntry[];
  readonly experience: readonly ExperienceEntry[];
}

export interface Project {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
  readonly image: string | null;
  readonly technologies: readonly string[];
  readonly repositoryUrl: string;
  readonly clientRepositoryUrl?: string | null;
  readonly serverRepositoryUrl?: string | null;
  readonly githubUrl: string | null;
  readonly liveUrl: string | null;
  readonly serverLiveUrl?: string | null;
  readonly features: readonly string[];
  readonly challenges: readonly string[];
  readonly solutions: readonly string[];
  readonly futureImprovements: readonly string[];
}
