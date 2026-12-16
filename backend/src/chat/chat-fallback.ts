import type { ChatLink } from "./chat.types.js";
import type { PortfolioContext } from "./portfolio-context.service.js";

const NO_INFO =
  "I don't have that information in my portfolio database right now.";

type Topic =
  | "greeting"
  | "intro"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "services"
  | "achievements"
  | "contact"
  | "default";

function detectTopic(message: string): Topic {
  const m = message.toLowerCase();
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(m)) return "greeting";
  if (/(project|portfolio|work sample|samples? of (my|your) work|show.*work|see.*work|what have you built)/.test(m)) return "projects";
  if (/(skill|tech|stack|framework|languag|expert)/.test(m)) return "skills";
  if (/(educat|qualification|degree|university|college|bachelor|master|\bhsc\b|\bssc\b)/.test(m)) return "education";
  if (/(achievement|award|accomplish|certif)/.test(m)) return "achievements";
  if (/(contact|email|phone|whatsapp|reach|social|linkedin|github|twitter|facebook|hire|how can i reach)/.test(m)) return "contact";
  if (/(service|offer|help with|can you build|what do you do)/.test(m)) return "services";
  if (/(experience|employment|job|career|company|worked at|work history|role)/.test(m)) return "experience";
  if (/(name|who are you|introduction|about you|intro)/.test(m)) return "intro";
  return "default";
}

const bulletList = (values: string[]): string =>
  values.length ? values.map((value) => `- ${value}`).join("\n") : "";

/** Internal/external links are sent as structured data so the UI can render real links. */
export function linksForQuestion(
  message: string,
  context: PortfolioContext,
): ChatLink[] {
  const topic = detectTopic(message);
  const links: ChatLink[] = [];

  if (topic === "projects") {
    links.push(
      { label: "View all projects", href: "/projects" },
      { label: "Projects section", href: "/#projects" },
    );
  }

  if (topic === "contact") {
    const owner = context.owner;
    if (!owner) return links;
    if (owner.githubUrl) links.push({ label: "GitHub", href: owner.githubUrl });
    if (owner.linkedinUrl) links.push({ label: "LinkedIn", href: owner.linkedinUrl });
    if (owner.twitterUrl) links.push({ label: "X", href: owner.twitterUrl });
    if (owner.facebookUrl) links.push({ label: "Facebook", href: owner.facebookUrl });
    if (owner.whatsapp) links.push({ label: "WhatsApp", href: owner.whatsapp });
    if (owner.contactEmail) links.push({ label: "Email", href: `mailto:${owner.contactEmail}` });
  }

  return links;
}

/**
 * Deterministic, database-grounded answers used when no AI provider is
 * configured or when the AI provider fails. All facts come from `context`.
 */
export function answerFromDatabase(
  message: string,
  context: PortfolioContext,
): string {
  const topic = detectTopic(message);
  const owner = context.owner;

  switch (topic) {
    case "greeting":
      return "Hi! I'm Imran's assistant. Ask me about my projects, skills, experience, education, services, achievements, or how to contact me.";

    case "intro": {
      if (!owner) return NO_INFO;
      const headline = owner.headline ? `, a ${owner.headline.toLowerCase()}` : "";
      return `I'm ${owner.name}${headline}.${owner.bio ? `\n\n${owner.bio}` : ""}`;
    }

    case "projects": {
      if (!context.projects.length) {
        return "I don't have any published projects in my portfolio database right now.";
      }
      const shown = context.projects.slice(0, 5);
      const lines = shown.map(
        (project, index) =>
          `${index + 1}. ${project.title}${project.category ? ` — ${project.category}` : ""}${project.overview ? `: ${project.overview}` : ""}`,
      );
      const more =
        context.projects.length > shown.length
          ? `\n\n...and ${context.projects.length - shown.length} more project(s) in the database.`
          : "";
      return `Here are the projects stored in my portfolio database:\n\n${lines.join("\n")}${more}\n\nYou can view them all in the Projects link below.`;
    }

    case "skills": {
      if (!context.skills.length) return NO_INFO;
      const grouped = new Map<string, string[]>();
      for (const skill of context.skills) {
        const label =
          skill.proficiency !== null
            ? `${skill.name} (${skill.proficiency}/100${skill.featured ? ", featured" : ""})`
            : `${skill.name}${skill.featured ? " (featured)" : ""}`;
        grouped.set(skill.category, [...(grouped.get(skill.category) ?? []), label]);
      }
      const lines = [...grouped.entries()].map(
        ([category, names]) => `${category}: ${names.join(", ")}`,
      );
      return `These are the skills stored in my portfolio database:\n\n${lines.join("\n")}`;
    }

    case "experience": {
      if (!context.experiences.length) return NO_INFO;
      const lines = context.experiences.map((experience) => {
        const period = `${experience.startDate} – ${experience.isCurrent ? "Present" : (experience.endDate ?? "Unknown")}`;
        const details = [
          `${experience.employmentType ?? "Employment type not provided"}${experience.location ? `, ${experience.location}` : ""}`,
          experience.description,
        ].filter(Boolean);
        return [
          `**${experience.role} at ${experience.company}** (${period})`,
          ...details,
          experience.achievements.length
            ? `Achievements: ${experience.achievements.join("; ")}`
            : "",
          experience.technologies.length
            ? `Technologies: ${experience.technologies.join(", ")}`
            : "",
        ]
          .filter(Boolean)
          .join("\n");
      });
      return `My work experience from the portfolio database:\n\n${lines.join("\n\n")}`;
    }

    case "education": {
      if (!context.educations.length) {
        return "I don't have education or qualification records in my portfolio database right now.";
      }
      const lines = context.educations.map((education) => {
        const period = `${education.startDate} – ${education.isCurrent ? "Present" : (education.endDate ?? "Unknown")}`;
        return [
          `**${education.degree}${education.field ? ` in ${education.field}` : ""} at ${education.institution}** (${period})`,
          education.description ?? "",
          education.location ? `Location: ${education.location}` : "",
        ]
          .filter(Boolean)
          .join("\n");
      });
      return `My education records in the portfolio database:\n\n${lines.join("\n\n")}`;
    }

    case "services": {
      const services = owner?.services ?? [];
      if (!services.length) return NO_INFO;
      return `Services stored in my portfolio database:\n\n${bulletList(services)}`;
    }

    case "achievements": {
      const achievements = [
        ...(owner?.achievements ?? []),
        ...context.experiences.flatMap((experience) => experience.achievements),
      ];
      if (!achievements.length) return NO_INFO;
      return `Achievements stored in my portfolio database:\n\n${bulletList(achievements)}`;
    }

    case "contact": {
      if (!owner) return NO_INFO;
      const lines = [
        owner.contactEmail ? `Email: ${owner.contactEmail}` : "",
        owner.phone ? `Phone: ${owner.phone}` : "",
        owner.whatsapp ? `WhatsApp: ${owner.whatsapp}` : "",
        owner.location ? `Location: ${owner.location}` : "",
        owner.githubUrl ? `GitHub: ${owner.githubUrl}` : "",
        owner.linkedinUrl ? `LinkedIn: ${owner.linkedinUrl}` : "",
        owner.twitterUrl ? `X: ${owner.twitterUrl}` : "",
        owner.facebookUrl ? `Facebook: ${owner.facebookUrl}` : "",
      ].filter(Boolean);
      if (!lines.length) return NO_INFO;
      return `You can reach me through these details stored in my portfolio database:\n\n${lines.join("\n")}\n\nLinks are also available below.`;
    }

    default:
      return "I can answer questions about my projects, skills, work experience, education, services, achievements and contact details using only what is stored in my portfolio database. What would you like to know?";
  }
}
