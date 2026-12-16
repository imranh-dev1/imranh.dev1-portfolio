import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";

export type OwnerContext = {
  name: string;
  headline: string | null;
  bio: string | null;
  contactEmail: string | null;
  phone: string | null;
  whatsapp: string | null;
  location: string | null;
  websiteUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  facebookUrl: string | null;
  services: string[];
  achievements: string[];
};

export type ProjectContext = {
  title: string;
  category: string | null;
  overview: string | null;
  description: string | null;
  features: string[];
  technologies: string[];
  challenges: string | null;
  solution: string | null;
  stats: { label: string; value: string }[];
  liveUrl: string | null;
  githubUrl: string | null;
};

export type SkillContext = {
  name: string;
  category: string;
  proficiency: number | null;
  featured: boolean;
  description: string | null;
};

export type ExperienceContext = {
  company: string;
  role: string;
  employmentType: string | null;
  location: string | null;
  description: string;
  achievements: string[];
  technologies: string[];
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
};

export type EducationContext = {
  institution: string;
  degree: string;
  field: string | null;
  description: string | null;
  location: string | null;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
};

export type PortfolioContext = {
  owner: OwnerContext | null;
  projects: ProjectContext[];
  skills: SkillContext[];
  experiences: ExperienceContext[];
  educations: EducationContext[];
};

const date = (value: Date | null): string | null =>
  value ? value.toISOString().slice(0, 10) : null;

const list = (values: string[] | null | undefined): string =>
  values?.length ? values.join(", ") : "Not provided";

const clip = (value: string | null | undefined, max: number): string => {
  if (!value) return "Not provided";
  return value.length > max ? `${value.slice(0, max).trimEnd()}…` : value;
};

/**
 * Loads the authoritative portfolio data from Prisma. The chatbot never falls
 * back to hardcoded portfolio facts; if a section is empty it says so.
 */
@Injectable()
export class PortfolioContextService {
  constructor(private readonly prisma: PrismaService) {}

  async load(): Promise<PortfolioContext> {
    const [admin, projects, skills, experiences, educations] = await Promise.all([
      this.prisma.admin.findFirst({
        where: { isActive: true },
        orderBy: { createdAt: "asc" },
        select: {
          name: true,
          headline: true,
          bio: true,
          contactEmail: true,
          phone: true,
          whatsapp: true,
          location: true,
          websiteUrl: true,
          githubUrl: true,
          linkedinUrl: true,
          twitterUrl: true,
          facebookUrl: true,
          services: true,
          achievements: true,
        },
      }),
      this.prisma.project.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        select: {
          title: true,
          category: true,
          overview: true,
          description: true,
          features: true,
          technologies: true,
          challenges: true,
          solution: true,
          stats: true,
          liveUrl: true,
          githubUrl: true,
        },
      }),
      this.prisma.skill.findMany({
        orderBy: [{ order: "asc" }, { name: "asc" }],
        select: {
          name: true,
          category: true,
          proficiency: true,
          featured: true,
          description: true,
        },
      }),
      this.prisma.experience.findMany({
        orderBy: [{ order: "asc" }, { startDate: "desc" }],
        select: {
          company: true,
          role: true,
          employmentType: true,
          location: true,
          description: true,
          achievements: true,
          technologies: true,
          startDate: true,
          endDate: true,
          isCurrent: true,
        },
      }),
      this.prisma.education.findMany({
        orderBy: [{ order: "asc" }, { startDate: "desc" }],
        select: {
          institution: true,
          degree: true,
          field: true,
          description: true,
          location: true,
          startDate: true,
          endDate: true,
          isCurrent: true,
        },
      }),
    ]);

    return {
      owner: admin
        ? {
            name: admin.name,
            headline: admin.headline,
            bio: admin.bio,
            contactEmail: admin.contactEmail,
            phone: admin.phone,
            whatsapp: admin.whatsapp,
            location: admin.location,
            websiteUrl: admin.websiteUrl,
            githubUrl: admin.githubUrl,
            linkedinUrl: admin.linkedinUrl,
            twitterUrl: admin.twitterUrl,
            facebookUrl: admin.facebookUrl,
            services: admin.services ?? [],
            achievements: admin.achievements ?? [],
          }
        : null,
      projects: projects.map((project) => ({
        title: project.title,
        category: project.category,
        overview: project.overview,
        description: project.description,
        features: project.features ?? [],
        technologies: project.technologies?.length
          ? project.technologies
          : (project as { techStack?: string[] }).techStack ?? [],
        challenges: project.challenges,
        solution: project.solution,
        stats: Array.isArray(project.stats)
          ? (project.stats as { label: string; value: string }[])
          : [],
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl ?? (project as { githubFront?: string | null }).githubFront ?? null,
      })),
      skills: skills.map((skill) => ({
        name: skill.name,
        category: skill.category,
        proficiency: skill.proficiency,
        featured: skill.featured,
        description: skill.description,
      })),
      experiences: experiences.map((experience) => ({
        company: experience.company,
        role: experience.role,
        employmentType: experience.employmentType,
        location: experience.location,
        description: experience.description,
        achievements: experience.achievements ?? [],
        technologies: experience.technologies ?? [],
        startDate: date(experience.startDate) ?? "Unknown",
        endDate: experience.isCurrent ? null : date(experience.endDate),
        isCurrent: experience.isCurrent,
      })),
      educations: educations.map((education) => ({
        institution: education.institution,
        degree: education.degree,
        field: education.field,
        description: education.description,
        location: education.location,
        startDate: date(education.startDate) ?? "Unknown",
        endDate: education.isCurrent ? null : date(education.endDate),
        isCurrent: education.isCurrent,
      })),
    };
  }
}

/** Compact, source-of-truth text used as the AI system context. */
export function contextToText(context: PortfolioContext): string {
  const owner = context.owner;
  const skillsByCategory = new Map<string, string[]>();
  for (const skill of context.skills) {
    const bucket = skillsByCategory.get(skill.category) ?? [];
    bucket.push(
      skill.proficiency !== null
        ? `${skill.name} (${skill.proficiency}/100${skill.featured ? ", featured" : ""})`
        : `${skill.name}${skill.featured ? " (featured)" : ""}`,
    );
    skillsByCategory.set(skill.category, bucket);
  }

  const sections: string[] = [];

  sections.push(
    [
      "PORTFOLIO OWNER",
      `Name: ${owner?.name ?? "Not provided"}`,
      `Headline: ${owner?.headline ?? "Not provided"}`,
      `Bio: ${clip(owner?.bio, 1400)}`,
      `Location: ${owner?.location ?? "Not provided"}`,
      `Contact email: ${owner?.contactEmail ?? "Not provided"}`,
      `Phone: ${owner?.phone ?? "Not provided"}`,
      `WhatsApp: ${owner?.whatsapp ?? "Not provided"}`,
      `Website: ${owner?.websiteUrl ?? "Not provided"}`,
      `GitHub: ${owner?.githubUrl ?? "Not provided"}`,
      `LinkedIn: ${owner?.linkedinUrl ?? "Not provided"}`,
      `X / Twitter: ${owner?.twitterUrl ?? "Not provided"}`,
      `Facebook: ${owner?.facebookUrl ?? "Not provided"}`,
      `Services: ${owner?.services?.length ? owner.services.join(" | ") : "Not provided"}`,
      `Achievements: ${owner?.achievements?.length ? owner.achievements.join(" | ") : "Not provided"}`,
    ].join("\n"),
  );

  sections.push(
    [
      "SKILLS",
      skillsByCategory.size
        ? [...skillsByCategory.entries()]
            .map(([category, names]) => `${category}: ${names.join(", ")}`)
            .join("\n")
        : "No skills are stored in the database.",
    ].join("\n"),
  );

  sections.push(
    [
      "WORK EXPERIENCE",
      context.experiences.length
        ? context.experiences
            .map(
              (experience, index) =>
                `${index + 1}. ${experience.role} at ${experience.company} ` +
                `(${experience.employmentType ?? "Employment type not provided"}, ` +
                `${experience.location ?? "Location not provided"}, ` +
                `${experience.startDate} – ${experience.isCurrent ? "Present" : (experience.endDate ?? "Unknown")})\n` +
                `   Description: ${clip(experience.description, 900)}\n` +
                `   Achievements: ${list(experience.achievements)}\n` +
                `   Technologies: ${list(experience.technologies)}`,
            )
            .join("\n")
        : "No work experience records are stored in the database.",
    ].join("\n"),
  );

  sections.push(
    [
      "EDUCATION / QUALIFICATIONS",
      context.educations.length
        ? context.educations
            .map(
              (education, index) =>
                `${index + 1}. ${education.degree}${education.field ? ` in ${education.field}` : ""} ` +
                `at ${education.institution} (${education.startDate} – ` +
                `${education.isCurrent ? "Present" : (education.endDate ?? "Unknown")})\n` +
                `   Description: ${clip(education.description, 600)}\n` +
                `   Location: ${education.location ?? "Not provided"}`,
            )
            .join("\n")
        : "No education or qualification records are stored in the database.",
    ].join("\n"),
  );

  sections.push(
    [
      "PROJECTS",
      context.projects.length
        ? context.projects
            .map(
              (project, index) =>
                `${index + 1}. ${project.title}${project.category ? ` — ${project.category}` : ""}\n` +
                `   Overview: ${clip(project.overview, 1000)}\n` +
                `   Description: ${clip(project.description, 900)}\n` +
                `   Technologies: ${list(project.technologies)}\n` +
                `   Features: ${list(project.features.slice(0, 12))}\n` +
                `   Stats: ${project.stats.length ? project.stats.map((stat) => `${stat.label}: ${stat.value}`).join(", ") : "Not provided"}\n` +
                `   Live URL: ${project.liveUrl ?? "Not provided"}\n` +
                `   GitHub URL: ${project.githubUrl ?? "Not provided"}`,
            )
            .join("\n")
        : "No published projects are stored in the database.",
    ].join("\n"),
  );

  return sections.join("\n\n");
}
