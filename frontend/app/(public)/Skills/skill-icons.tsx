"use client"

import type { ReactNode } from "react"
import { FaReact, FaNodeJs, FaFigma, FaDocker } from "react-icons/fa"
import { MdBuild } from "react-icons/md"
import { SiNextdotjs, SiTypescript, SiMongodb, SiPrisma, SiExpress, SiCloudinary, SiPostman, SiTailwindcss, SiJavascript, SiPostgresql, SiGit, SiMongoose, SiFirebase, SiStripe, SiRedux, SiNestjs, SiGithub, SiTanstack, SiMui } from "react-icons/si"
import { Code2, PanelsTopLeft, Server, ShieldCheck } from "lucide-react"
import type { Skill } from "@/lib/api/skills"

export type SkillView = { name: string; icon: ReactNode; percent: number }

const iconByName: Record<string, ReactNode> = {
  "frontend development": <FaReact className="size-5 text-[#61DAFB]" />,
  "tools & technologies": <MdBuild className="size-5 text-primary" />,
  "tools and technologies": <MdBuild className="size-5 text-primary" />,
  react: <FaReact className="text-[#61DAFB]" />,
  "next.js": <SiNextdotjs className="text-white" />,
  nextjs: <SiNextdotjs className="text-white" />,
  typescript: <SiTypescript className="text-[#3178C6]" />,
  javascript: <SiJavascript className="text-[#F7DF1E]" />,
  js: <span className="font-bold text-[#F7DF1E]">JS</span>,
  "tailwind css": <SiTailwindcss className="text-[#06B6D4]" />,
  tailwindcss: <SiTailwindcss className="text-[#06B6D4]" />,
  "material ui": <SiMui className="text-[#007FFF]" />,
  "material-ui": <SiMui className="text-[#007FFF]" />,
  mui: <SiMui className="text-[#007FFF]" />,
  materialui: <SiMui className="text-[#007FFF]" />,
  "shadcn ui": <PanelsTopLeft className="size-5 text-primary" />,
  "node.js": <FaNodeJs className="text-[#68A063]" />,
  nodejs: <FaNodeJs className="text-[#68A063]" />,
  "express.js": <SiExpress className="text-gray-200" />,
  express: <SiExpress className="text-gray-200" />,
  nestjs: <SiNestjs className="text-[#E0234E]" />,
  "nest.js": <SiNestjs className="text-[#E0234E]" />,
  mongodb: <SiMongodb className="text-[#47A248]" />,
  mongoose: <SiMongoose className="text-[#880000]" />,
  postgresql: <SiPostgresql className="size-5 text-[#336791]" />,
  postgres: <SiPostgresql className="size-5 text-[#336791]" />,
  prisma: <SiPrisma className="text-[#2D8CFF]" />,
  jwt: <ShieldCheck className="size-5 text-primary" />,
  "rest api": <Server className="size-5 text-primary" />,
  rest: <Server className="size-5 text-primary" />,
  redux: <SiRedux className="text-[#764ABC]" />,
  "redux toolkit": <SiRedux className="text-[#764ABC]" />,
  "tanstack query": <SiTanstack className="size-5 text-[#FF4154]" />,
  tanstack: <SiTanstack className="size-5 text-[#FF4154]" />,
  "react query": <SiTanstack className="size-5 text-[#FF4154]" />,
  firebase: <SiFirebase className="text-[#FFCA28]" />,
  stripe: <SiStripe className="text-[#635BFF]" />,
  git: <SiGit className="size-5 text-[#F05032]" />,
  github: <SiGithub className="size-5 text-white" />,
  docker: <FaDocker className="text-[#2496ED]" />,
  postman: <SiPostman className="text-[#FF6C37]" />,
  cloudinary: <SiCloudinary className="text-[#3448C5]" />,
  figma: <FaFigma className="text-[#F24E1E]" />,
}

export function iconForSkill(name: string): ReactNode {
  return iconByName[name.trim().toLowerCase()] ?? <Code2 className="size-5 text-primary" />
}

const defaultDescriptions: Record<string, string> = {
  "frontend development": "Building responsive, accessible, high-performance user interfaces using React.js, Next.js, and modern UI libraries.",
  react: "Building responsive, accessible, high-performance user interfaces using React.js, Next.js, and modern UI libraries.",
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
  "rest api": "Designing and integrating clean, reliable REST APIs for scalable web applications.",
  rest: "Designing and integrating clean, reliable REST APIs for scalable web applications.",
  "state management": "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  redux: "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  "redux toolkit": "Managing application state efficiently with Redux Toolkit and TanStack Query.",
  "tanstack query": "Managing server state, caching, and data fetching efficiently with TanStack Query.",
  "react query": "Managing server state, caching, and data fetching efficiently with TanStack Query.",
  "cloud & media": "Integrating Cloudinary for image optimization, uploads, and cloud media management.",
  cloudinary: "Integrating Cloudinary for image optimization, uploads, and cloud media management.",
  database: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  mongodb: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  mongoose: "Modeling MongoDB data with schemas, validation, and clean query patterns using Mongoose.",
  postgresql: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  postgres: "Working with MongoDB, PostgreSQL, and designing scalable database structures.",
  firebase: "Integrating Firebase for authentication, realtime data, and backend services in web apps.",
  stripe: "Implementing secure Stripe payments, checkout flows, and billing integrations.",
  "tools & technologies": "Using Git, GitHub, Docker, Postman, Cloudinary, Firebase, and modern development workflows for efficient collaboration and delivery.",
  "tools and technologies": "Using Git, GitHub, Docker, Postman, Cloudinary, Firebase, and modern development workflows for efficient collaboration and delivery.",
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
  "tailwind css": "Building responsive, accessible, high-performance user interfaces using modern utility-first styling.",
  "material ui": "Building consistent, accessible component-driven interfaces with Material UI.",
  mui: "Building consistent, accessible component-driven interfaces with Material UI.",
  "shadcn ui": "Building clean, reusable interface components with modern UI libraries.",
  "express.js": "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
  express: "Developing scalable REST APIs with Node.js, Express.js, authentication, and secure server-side architecture.",
  nestjs: "Building modular, scalable backend applications with NestJS, TypeScript, and clean architecture patterns.",
  "nest.js": "Building modular, scalable backend applications with NestJS, TypeScript, and clean architecture patterns.",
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


