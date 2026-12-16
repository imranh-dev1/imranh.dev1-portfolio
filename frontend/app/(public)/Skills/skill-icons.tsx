"use client"

import type { ReactNode } from "react"
import { FaReact, FaNodeJs, FaFigma, FaDocker } from "react-icons/fa"
import { SiNextdotjs, SiTypescript, SiMongodb, SiPrisma, SiExpress, SiRedux, SiCloudinary, SiPostman, SiTailwindcss, SiJavascript, SiPostgresql, SiGit } from "react-icons/si"
import { Code2, Cloud, Database, PanelsTopLeft, ShieldCheck } from "lucide-react"
import type { Skill } from "@/lib/api/skills"

export type SkillView = { name: string; icon: ReactNode; percent: number }
export type SkillCategoryView = { name: string; icon: ReactNode; description: string }

const iconByName: Record<string, ReactNode> = {
  react: <FaReact className="text-[#61DAFB]" />,
  "next.js": <SiNextdotjs className="text-white" />,
  nextjs: <SiNextdotjs className="text-white" />,
  typescript: <SiTypescript className="text-[#3178C6]" />,
  javascript: <SiJavascript className="text-[#F7DF1E]" />,
  js: <span className="font-bold text-[#F7DF1E]">JS</span>,
  "tailwind css": <SiTailwindcss className="text-[#06B6D4]" />,
  "shadcn ui": <PanelsTopLeft className="size-5 text-primary" />,
  "node.js": <FaNodeJs className="text-[#68A063]" />,
  nodejs: <FaNodeJs className="text-[#68A063]" />,
  "express.js": <SiExpress className="text-gray-200" />,
  express: <SiExpress className="text-gray-200" />,
  mongodb: <SiMongodb className="text-[#47A248]" />,
  postgresql: <SiPostgresql className="size-5 text-[#336791]" />,
  postgres: <SiPostgresql className="size-5 text-[#336791]" />,
  prisma: <SiPrisma className="text-[#2D8CFF]" />,
  jwt: <ShieldCheck className="size-5 text-primary" />,
  git: <SiGit className="size-5 text-[#F05032]" />,
  github: <Code2 className="size-5 text-[#F05032]" />,
  docker: <FaDocker className="text-[#2496ED]" />,
  postman: <SiPostman className="text-[#FF6C37]" />,
  cloudinary: <SiCloudinary className="text-[#3448C5]" />,
  figma: <FaFigma className="text-[#F24E1E]" />,
}

export function iconForSkill(name: string): ReactNode {
  return iconByName[name.trim().toLowerCase()] ?? <Code2 className="size-5 text-primary" />
}

export function toSkillView(skill: Skill): SkillView {
  return {
    name: skill.name,
    icon: iconForSkill(skill.name),
    percent: skill.proficiency ?? 0,
  }
}

export const fallbackCategoryCards: SkillCategoryView[] = [
  { name: "Frontend Development", icon: <FaReact className="size-6 text-[#61DAFB]" />, description: "Building responsive, accessible, and high-performance user interfaces using React.js, Next.js, Tailwind CSS, and modern UI libraries." },
  { name: "Backend Development", icon: <FaNodeJs className="size-6 text-[#68A063]" />, description: "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture." },
  { name: "TypeScript", icon: <SiTypescript className="size-6 text-[#3178C6]" />, description: "Writing maintainable, type-safe, and scalable applications using modern TypeScript." },
  { name: "Next.js", icon: <SiNextdotjs className="size-6 text-white" />, description: "Creating SEO-friendly, server-rendered, and high-performance web applications with Next.js." },
  { name: "Database & ORM", icon: <SiPrisma className="size-6 text-[#2D8CFF]" />, description: "Managing PostgreSQL and MongoDB databases using Prisma ORM with efficient data modeling." },
  { name: "API & Authentication", icon: <ShieldCheck className="size-6 text-primary" />, description: "Building secure REST APIs with JWT authentication, role-based authorization, validation, and middleware." },
  { name: "State Management", icon: <SiRedux className="size-6 text-[#764ABC]" />, description: "Managing application state efficiently with Redux Toolkit and TanStack Query." },
  { name: "Cloud & Media", icon: <SiCloudinary className="size-6 text-[#3448C5]" />, description: "Integrating Cloudinary for image optimization, uploads, and cloud media management." },
  { name: "Database", icon: <SiMongodb className="size-6 text-[#47A248]" />, description: "Working with MongoDB, PostgreSQL, and designing scalable database structures." },
  { name: "Dev Tools", icon: <SiPostman className="size-6 text-[#FF6C37]" />, description: "Using Git, GitHub, Postman, VS Code, and modern development workflows for efficient collaboration." },
  { name: "Deployment & DevOps", icon: <FaDocker className="size-6 text-[#2496ED]" />, description: "Deploying applications with Vercel, Netlify, Render, Docker, and AWS while following production best practices." },
  { name: "UI/UX Design", icon: <FaFigma className="size-6 text-[#F24E1E]" />, description: "Designing clean, intuitive, and responsive user interfaces with Figma and modern design principles." },
]
