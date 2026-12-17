"use client"

import type { ReactNode } from "react"
import { FaReact, FaNodeJs, FaFigma, FaDocker } from "react-icons/fa"
import { SiNextdotjs, SiTypescript, SiMongodb, SiPrisma, SiExpress, SiCloudinary, SiPostman, SiTailwindcss, SiJavascript, SiPostgresql, SiGit } from "react-icons/si"
import { Code2, PanelsTopLeft, ShieldCheck } from "lucide-react"
import type { Skill } from "@/lib/api/skills"

export type SkillView = { name: string; icon: ReactNode; percent: number }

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

const defaultDescriptions: Record<string, string> = {
  "frontend development": "Building responsive, accessible, and high-performance user interfaces using React.js, Next.js, Tailwind CSS, and modern UI libraries.",
  react: "Building responsive, accessible, and high-performance user interfaces using React.js, Next.js, Tailwind CSS, and modern UI libraries.",
  "backend development": "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
  "node.js": "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
  nodejs: "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
  typescript: "Writing maintainable, type-safe, and scalable applications using modern TypeScript.",
  "next.js": "Creating SEO-friendly, server-rendered, and high-performance web applications with Next.js.",
  nextjs: "Creating SEO-friendly, server-rendered, and high-performance web applications with Next.js.",
  "database & orm": "Managing PostgreSQL and MongoDB databases using Prisma ORM with efficient data modeling.",
  prisma: "Managing PostgreSQL and MongoDB databases using Prisma ORM with efficient data modeling.",
  "api & authentication": "Building secure REST APIs with JWT authentication, role-based authorization, validation, and middleware.",
  jwt: "Building secure REST APIs with JWT authentication, role-based authorization, validation, and middleware.",
  "state management": "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  redux: "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  "redux toolkit": "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  "tanstack query": "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  "cloud & media": "Integrating Cloudinary for image optimization, uploads, and cloud media management.",
  cloudinary: "Integrating Cloudinary for image optimization, uploads, and cloud media management.",
  database: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  mongodb: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  postgresql: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  postgres: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  "dev tools": "Using Git, GitHub, Postman, VS Code, and modern development workflows for efficient collaboration.",
  git: "Using Git, GitHub, Postman, VS Code, and modern development workflows for efficient collaboration.",
  github: "Using Git, GitHub, Postman, VS Code, and modern development workflows for efficient collaboration.",
  postman: "Using Git, GitHub, Postman, VS Code, and modern development workflows for efficient collaboration.",
  "deployment & devops": "Deploying applications with Vercel, Netlify, Render, Docker, and AWS while following production best practices.",
  devops: "Deploying applications with Vercel, Netlify, Render, Docker, and AWS while following production best practices.",
  docker: "Deploying applications with Vercel, Netlify, Render, Docker, and AWS while following production best practices.",
  "ui/ux design": "Designing clean, intuitive, and responsive user interfaces with Figma and modern design principles.",
  figma: "Designing clean, intuitive, and responsive user interfaces with Figma and modern design principles.",
  javascript: "Building interactive, reliable web features with modern JavaScript.",
  js: "Building interactive, reliable web features with modern JavaScript.",
  "tailwind css": "Building responsive, accessible, and high-performance user interfaces using modern utility-first styling.",
  "shadcn ui": "Building clean, reusable interface components with modern UI libraries.",
  "express.js": "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
  express: "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
}

export function defaultDescriptionForSkill(name: string): string {
  return defaultDescriptions[name.trim().toLowerCase()] ?? ""
}

export function toSkillView(skill: Skill): SkillView {
  return {
    name: skill.name,
    icon: iconForSkill(skill.name),
    percent: skill.proficiency ?? 0,
  }
}


