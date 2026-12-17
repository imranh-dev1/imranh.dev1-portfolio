export interface Experience {
  id: number
  period: string
  current?: boolean
  title: string
  company: string
  employmentType?: string
  location?: string
  description: string
  achievements: string[]
  technologies: string[]
}

export const experienceData: Experience[] = [
  {
    id: 1,
    period: "Sep 01, 2026 – Nov 30, 2026",
    title: "Web Development Intern",
    company: "Zidio Development",
    employmentType: "Internship",
    location: "Remote – Bengaluru, India",
    description:
      "Contributed to the development and maintenance of modern web applications using React, Next.js, TypeScript, and Node.js while collaborating closely with the Tech Lead and development team.",
    achievements: [
      "Contributing to the development and maintenance of modern web applications using React, Next.js, TypeScript, and Node.js.",
      "Working closely with the Tech Lead and development team to implement assigned features and improve application functionality.",
      "Developing reusable and responsive UI components using React, Next.js, and Tailwind CSS.",
      "Building and integrating RESTful APIs with Express.js and working with MongoDB and PostgreSQL databases.",
      "Using Git and GitHub for version control, code collaboration, and maintaining development workflows.",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Tailwind CSS",
      "REST API",
      "Git",
      "GitHub",
    ],
  },
  {
    id: 2,
    period: "Jun 16, 2025 – October 31, 2026",
    title: "Front-End Developer",
    company: "Softvence Agency IT, BD",
    employmentType: "Full-time",
    location: "On-site – Dhaka, Bangladesh",
    description:
      "Developed and maintained MERN-stack features for a SaaS platform serving 25K+ active users, with a focus on performance, security, and reliable Agile delivery.",
    achievements: [
      "Developed and maintained MERN stack features using React, Next.js, and Node.js for a SaaS platform serving 25K+ active users.",
      "Built RESTful APIs and optimized database queries, reducing response time by 35%.",
      "Implemented JWT authentication and role-based access control, enhancing security for multi-tenant architecture.",
      "Collaborated in Agile sprints, delivering 15+ features with zero critical production bugs.",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "JWT",
      "Role-Based Access Control",
      "Tailwind CSS",
      "Agile",
    ],
  },
]
