import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import * as bcrypt from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter } as any);

const projects = [
  {
    title: 'DevReview',
    slug: 'devreview',
    category: 'Full Stack Project Review & Evaluation Platform',
    overview:
      'DevReview is a role-based project review platform built with Next.js and Node.js that replaces scattered feedback with a traceable workflow. Students submit projects, reviewers score them against a shared six-criteria rubric, and administrators manage users, reviewer assignments, and platform-wide analytics. Every state change is recorded and mirrored in notifications and audit logs, making the entire review process consistent, measurable, and fully auditable.',
    description:
      'DevReview is a role-based project review platform built with Next.js and Node.js that replaces scattered feedback with a traceable workflow. Students submit projects, reviewers score them against a shared six-criteria rubric, and administrators manage users, reviewer assignments, and platform-wide analytics. Every state change is recorded and mirrored in notifications and audit logs, making the entire review process consistent, measurable, and fully auditable.',
    imageUrl: '/images/projects/devreview.png',
    liveUrl: 'https://dev-review-frontend.vercel.app/',
    githubUrl: 'https://github.com/imranh-dev1/Dev-Review',
    features: [
      'Role-Based Dashboards for Admin, Reviewer & Student',
      'JWT Authentication with HTTP-Only Cookie Sessions',
      'Email Verification & Password Reset via 6-Digit OTP',
      'Protected Routes with AuthGuard & RoleGuard',
      'Submission Lifecycle (Draft -> Submitted -> In Review -> Approved/Rejected)',
      'Six-Criteria Rubric Scoring (1-10) with Written Feedback',
      'Reviewer Assignment, Acceptance & Review Queue',
      'Cloudinary Image Upload for Screenshots & Avatars',
      'Dashboard Analytics with Charts & Status Breakdown',
      'Notification System with Unread Counts',
      'Audit Log Tracking Every Action & Transition',
      'Responsive Mobile-First Interface with Dark/Light Theme',
    ],
    technologies: [
      'Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui',
      'TanStack Query v5', 'React Hook Form', 'Zod', 'Recharts', 'Node.js',
      'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'Cloudinary', 'Redis', 'Nodemailer', 'Biome', 'Bun',
    ],
    challenges:
      'Designing a secure multi-role platform required enforcing different permissions for students, reviewers, and administrators while protecting both pages and API routes. The project also had to coordinate a seven-state submission lifecycle, reviewer assignment and acceptance flow, validated multipart image uploads, OTP-based email verification and password reset, and cache-consistent dashboards driven by a separate REST API and cookie-based sessions.',
    solution:
      'Built a decoupled full-stack architecture: a Next.js 16 App Router frontend backed by an Express 5 REST API with Prisma and PostgreSQL. JWT sessions are stored in HTTP-only cookies, with AuthGuard and RoleGuard components layering authentication and role checks. TanStack Query manages all server state through dedicated api/hook modules, React Hook Form with Zod handles validation, Cloudinary stores images via Multer, Nodemailer delivers OTP emails, Recharts renders analytics, and every transition is persisted in status history, notifications, and audit logs.',
    stats: [
      { label: 'User Roles', value: '3' },
      { label: 'Lifecycle States', value: '7' },
      { label: 'Review Criteria', value: '6' },
      { label: 'Audit Logged', value: '100%' },
    ],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'TanStack Query v5', 'React Hook Form', 'Zod', 'Recharts', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'Cloudinary', 'Redis', 'Nodemailer', 'Biome', 'Bun'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 1,
  },
  {
    title: 'Rent Nest',
    slug: 'rent-nest',
    category: 'Full Stack Rental Property Management Platform',
    overview:
      'RentNest is a modern rental property marketplace built with Next.js and Node.js that connects tenants, landlords, and administrators in one platform. It provides property discovery, rental requests, role-based dashboards, secure payments, property management, and administrative controls through a responsive and user-friendly interface.',
    description:
      'RentNest is a modern rental property marketplace built with Next.js and Node.js that connects tenants, landlords, and administrators in one platform. It provides property discovery, rental requests, role-based dashboards, secure payments, property management, and administrative controls through a responsive and user-friendly interface.',
    imageUrl: '/images/projects/rent-nest.png',
    liveUrl: 'https://rent-nest-liart.vercel.app',
    githubUrl: 'https://github.com/imranh-dev1/Rent_Nest_Frontend',
    features: [
      'Role-Based Dashboards for Admin, Landlord & Tenant',
      'JWT Authentication with Protected Routes',
      'Property Listing, Management & Moderation',
      'Advanced Property Search & Filtering',
      'Rental Request & Approval Workflow',
      'Stripe Checkout Payment Integration',
      'Cloudinary Image Upload & Optimization',
      'Dashboard Analytics & Earnings Overview',
      'Property Review System',
      'Responsive Mobile-First Interface',
    ],
    technologies: [
      'Next.js 16', 'TypeScript', 'React', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'Stripe', 'Cloudinary', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'React Hook Form', 'Zod',
    ],
    challenges:
      'Designing a secure multi-role rental platform required handling different permissions for tenants, landlords, and administrators, while also managing rental workflows, protected routes, image uploads, form validation, and secure online payments.',
    solution:
      'Built a modular full-stack architecture using Next.js, Express.js, Prisma, and PostgreSQL. Implemented JWT-based authentication with HTTP-only cookies, role-based route protection, React Hook Form with Zod validation, TanStack Query for server-state management, Cloudinary for image handling, and Stripe Checkout for secure payments.',
    stats: [
      { label: 'User Roles', value: '3' },
      { label: 'Payment', value: 'Stripe' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Responsive', value: '100%' },
    ],
    techStack: ['Next.js 16', 'TypeScript', 'React', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'JWT', 'Stripe', 'Cloudinary', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'React Hook Form', 'Zod'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 2,
  },
  {
    title: 'Hostel Hub',
    slug: 'hostel-hub',
    category: 'Mern Stack Hostel Management System',
    overview:
      'HostelHub is a modern hostel management platform designed to simplify meal management, user administration, payments, and community engagement for students and administrators. Built with React, Node.js, MongoDB, and Stripe, it provides a seamless and responsive experience across devices.',
    description:
      'HostelHub is a modern hostel management platform designed to simplify meal management, user administration, payments, and community engagement for students and administrators. Built with React, Node.js, MongoDB, and Stripe, it provides a seamless and responsive experience across devices.',
    imageUrl: '/images/projects/hostel-hub.png',
    liveUrl: 'https://hostel-management-system-78bac.web.app',
    githubUrl: 'https://github.com/imran-information/Hostel-Management-System/tree/main',
    features: [
      'JWT Authentication & Protected Routes',
      'Student & Admin Management',
      'Hostel Meal Management System',
      'Secure Online Payment Integration',
      'Table Management with Pagination',
      'Search & Filtering Functionality',
      'Community Engagement Features',
      'Responsive Web & Mobile-Friendly Design',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'Firebase Auth', 'JWT', 'Tailwind CSS', 'Framer Motion', 'React Query'],
    challenges:
      'Implementing secure authentication for sensitive routes and building efficient table management with pagination and search capabilities while keeping the platform responsive and easy to use.',
    solution:
      'Implemented JWT-based authentication and protected routes, added reusable table components with pagination and search functionality, integrated Stripe for online payments, and used React Query for efficient server-state management.',
    stats: [
      { label: 'Authentication', value: 'JWT' },
      { label: 'Payment', value: 'Stripe' },
      { label: 'Responsive', value: '100%' },
      { label: 'Database', value: 'MongoDB' },
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'Firebase Auth', 'JWT', 'Tailwind CSS', 'Framer Motion', 'React Query'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 3,
  },
  {
    title: 'Medical Camp Management System',
    slug: 'medical-camp-management-system',
    category: 'Mern Stack Medical Camp Management Platform',
    overview:
      'Medical Camp Management System (MCMS) is a MERN stack-based platform designed to simplify the organization and participation of medical camps. It provides organizers with tools to manage camps, registrations, participants, payments, and volunteers while giving participants a seamless experience for discovering and joining medical camps.',
    description:
      'Medical Camp Management System (MCMS) is a MERN stack-based platform designed to simplify the organization and participation of medical camps. It provides organizers with tools to manage camps, registrations, participants, payments, and volunteers while giving participants a seamless experience for discovering and joining medical camps.',
    imageUrl: '/images/projects/medical-camp.png',
    liveUrl: 'https://medical-camp-management-1b67d.web.app/',
    githubUrl: 'https://github.com/imranh-dev1/Medical-Camp-Management-System-client',
    features: [
      'Role-Based Dashboard for Organizers & Participants',
      'Firebase Authentication & JWT Authorization',
      'Medical Camp Creation & Management',
      'Camp Registration & Participant Management',
      'Stripe Payment Integration',
      'Participant Feedback & Rating System',
      'Advanced Search, Sorting & Pagination',
      'Participant Analytics with Recharts',
      'Health Records Management',
      'Volunteer Management System',
      'Responsive Mobile, Tablet & Desktop Design',
      'Axios Interceptors for Secure API Requests',
    ],
    technologies: ['React', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Firebase', 'JWT', 'Stripe', 'TanStack Query', 'Tailwind CSS', 'Recharts', 'AOS', 'Material Tailwind'],
    challenges:
      'Implementing secure authentication and role-based access control, managing camp registrations and payments, and building efficient dashboards with searchable and paginated tables while maintaining a responsive user experience.',
    solution:
      'Implemented Firebase authentication with JWT-secured API endpoints, separate organizer and participant dashboards, Stripe payment integration, reusable table components with search and pagination, Recharts for analytics, and responsive interfaces with smooth AOS animations.',
    stats: [
      { label: 'User Roles', value: '2+' },
      { label: 'Payment', value: 'Stripe' },
      { label: 'Responsive', value: '100%' },
      { label: 'Authentication', value: 'JWT' },
    ],
    techStack: ['React', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Firebase', 'JWT', 'Stripe', 'TanStack Query', 'Tailwind CSS', 'Recharts', 'AOS', 'Material Tailwind'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 4,
  },
  {
    title: 'Next Generation',
    slug: 'next-generation',
    category: 'Mern Stack Blogging Platform',
    overview:
      'Next Generation is a modern blogging platform where users can discover, write, manage, and interact with blog content. The platform includes secure authentication, blog management, wishlists, comments, search and filtering, featured blogs, and personalized user experiences.',
    description:
      'Next Generation is a modern blogging platform where users can discover, write, manage, and interact with blog content. The platform includes secure authentication, blog management, wishlists, comments, search and filtering, featured blogs, and personalized user experiences.',
    imageUrl: '/images/projects/next-gen.png',
    liveUrl: 'https://next-gen-230be.web.app/',
    githubUrl: 'https://github.com/imranh-dev1/next-generation-client',
    features: [
      'Email/Password & Google Authentication',
      'JWT Authentication & Protected Routes',
      'Blog Creation, Update & Management',
      'Blog Search & Category Filtering',
      'Personalized Blog Wishlist',
      'Interactive Comments on Blog Details',
      'Featured Blogs Based on Word Count',
      'Dynamic Authentication-Based Navbar',
      'Sortable Featured Blogs Table',
      'Responsive Mobile-First Design',
      'Loading Skeletons for Better UX',
      'Full-Screen Blog Image Preview',
    ],
    technologies: ['React', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'JWT', 'TanStack Query', 'Redux', 'Framer Motion', 'DaisyUI', 'TanStack Table', 'React Hot Toast'],
    challenges:
      'Implementing secure authentication and protected routes while managing blog ownership, wishlists, comments, dynamic filtering, and searchable content across different user interactions.',
    solution:
      'Implemented Firebase authentication with JWT-secured API routes, MongoDB-based blog and user management, protected blog operations, dynamic search and category filtering, personalized wishlists, interactive comments, and reusable UI components with TanStack Query and Redux.',
    stats: [
      { label: 'Authentication', value: 'JWT' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Social Login', value: 'Google' },
      { label: 'Responsive', value: '100%' },
    ],
    techStack: ['React', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'JWT', 'TanStack Query', 'Redux', 'Framer Motion', 'DaisyUI', 'TanStack Table', 'React Hot Toast'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 5,
  },
  {
    title: 'Car Doctor',
    slug: 'car-doctor',
    category: 'Next.js Car Repair Service Platform',
    overview:
      'Car Doctor is a modern car repair service platform built with Next.js that allows users to explore available automotive services, view service details, book appointments, and manage their bookings through a responsive and user-friendly interface.',
    description:
      'Car Doctor is a modern car repair service platform built with Next.js that allows users to explore available automotive services, view service details, book appointments, and manage their bookings through a responsive and user-friendly interface.',
    imageUrl: '/images/projects/car-doctor.png',
    liveUrl: 'https://car-doctor-next-js.vercel.app/',
    githubUrl: 'https://github.com/imran-information/car-doctor-next-JS',
    features: [
      'Car Repair Service Listing',
      'Service Details Page',
      'Online Appointment Booking',
      'Booking Management System',
      'Update & Delete Bookings',
      'User Authentication & Authorization',
      'Protected Booking Management',
      'Responsive Mobile & Desktop Design',
      'MongoDB Database Integration',
      'Secure Environment Variable Configuration',
    ],
    technologies: ['Next.js', 'React', 'MongoDB', 'NextAuth.js', 'JavaScript', 'Tailwind CSS', 'REST API'],
    challenges:
      'Building a smooth appointment booking workflow while implementing authentication, protected booking management, and reliable database operations for creating, updating, and deleting appointments.',
    solution:
      'Built the application with Next.js and MongoDB, implemented authentication and authorization with NextAuth.js, created service and booking workflows, and designed responsive interfaces for managing automotive services and appointments.',
    stats: [
      { label: 'Framework', value: 'Next.js' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Authentication', value: 'NextAuth' },
      { label: 'Responsive', value: '100%' },
    ],
    techStack: ['Next.js', 'React', 'MongoDB', 'NextAuth.js', 'JavaScript', 'Tailwind CSS', 'REST API'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 6,
  },
  {
    title: 'Chill Gamer',
    slug: 'chill-gamer',
    category: 'Mern Stack Game Review Platform',
    overview:
      'Chill Gamer is a modern game review platform where users can explore, create, manage, and save game reviews. It provides secure authentication, personalized watchlists, rating-based sorting, genre filtering, and a responsive interface for a smooth gaming community experience.',
    description:
      'Chill Gamer is a modern game review platform where users can explore, create, manage, and save game reviews. It provides secure authentication, personalized watchlists, rating-based sorting, genre filtering, and a responsive interface for a smooth gaming community experience.',
    imageUrl: '/images/projects/chill-gamer.png',
    liveUrl: 'https://chill-gamer-3528e.web.app/',
    githubUrl: 'https://github.com/imranh-dev1/chill-gamer-client',
    features: [
      'User Registration & Authentication',
      'Game Review Creation & Management',
      'Update & Delete Own Reviews',
      'Personalized Game Watchlist',
      'Highest Rated Games Section',
      'Rating & Genre Based Filtering',
      'Review Sorting & Search',
      'Dark & Light Theme Toggle',
      'Responsive Mobile-First Design',
      'Custom 404 Error Page',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Authentication', 'Tailwind CSS', 'Material UI', 'JavaScript'],
    challenges:
      'Implementing secure user authentication, managing user-generated reviews, building a personalized watchlist, and providing efficient filtering and sorting while maintaining a responsive user experience.',
    solution:
      'Built a REST API with Node.js and Express.js, used MongoDB for review and watchlist management, integrated Firebase Authentication for secure user access, and created responsive interfaces with React, Tailwind CSS, and Material UI.',
    stats: [
      { label: 'Authentication', value: 'Firebase' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Review System', value: 'CRUD' },
      { label: 'Responsive', value: '100%' },
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Firebase Authentication', 'Tailwind CSS', 'Material UI', 'JavaScript'],
    featured: true,
    status: 'PUBLISHED' as const,
    order: 7,
  },
];

const skills = [
  {
    name: 'Frontend Development',
    category: 'FRONTEND' as const,
    proficiency: 95,
    order: 0,
    featured: true,
    description: 'Building responsive, accessible, high-performance user interfaces using React.js, Next.js, and modern UI libraries.',
  },
  {
    name: 'Tools & Technologies',
    category: 'TOOLS' as const,
    proficiency: 90,
    order: 0,
    featured: true,
    description: 'Using Git, GitHub, Docker, Postman, Cloudinary, Firebase, and modern development workflows for efficient collaboration and delivery.',
  },
  { name: 'React', category: 'FRONTEND' as const, proficiency: 95, order: 1, featured: true },
  { name: 'Next.js', category: 'FRONTEND' as const, proficiency: 90, order: 2, featured: true },
  { name: 'TypeScript', category: 'FRONTEND' as const, proficiency: 92, order: 3, featured: true },
  { name: 'JavaScript', category: 'FRONTEND' as const, proficiency: 95, order: 4, featured: true },
  { name: 'Tailwind CSS', category: 'FRONTEND' as const, proficiency: 95, order: 5, featured: true },
  { name: 'Shadcn UI', category: 'FRONTEND' as const, proficiency: 90, order: 6, featured: false },
  { name: 'Redux', category: 'FRONTEND' as const, proficiency: 85, order: 7, featured: false },
  { name: 'TanStack Query', category: 'FRONTEND' as const, proficiency: 90, order: 8, featured: false },
  { name: 'Node.js', category: 'BACKEND' as const, proficiency: 92, order: 1, featured: true },
  { name: 'Express.js', category: 'BACKEND' as const, proficiency: 90, order: 2, featured: true },
  { name: 'NestJS', category: 'BACKEND' as const, proficiency: 82, order: 3, featured: false },
  { name: 'REST API', category: 'BACKEND' as const, proficiency: 92, order: 4, featured: false },
  { name: 'JWT', category: 'BACKEND' as const, proficiency: 92, order: 5, featured: false },
  { name: 'MongoDB', category: 'DATABASE' as const, proficiency: 90, order: 1, featured: true },
  { name: 'PostgreSQL', category: 'DATABASE' as const, proficiency: 85, order: 2, featured: true },
  { name: 'Prisma', category: 'DATABASE' as const, proficiency: 88, order: 3, featured: true },
  { name: 'Mongoose', category: 'DATABASE' as const, proficiency: 88, order: 4, featured: false },
  { name: 'Git', category: 'TOOLS' as const, proficiency: 95, order: 1, featured: true },
  { name: 'GitHub', category: 'TOOLS' as const, proficiency: 95, order: 2, featured: true },
  { name: 'Docker', category: 'DEVOPS' as const, proficiency: 80, order: 1, featured: false },
  { name: 'Postman', category: 'TOOLS' as const, proficiency: 95, order: 3, featured: false },
  { name: 'Cloudinary', category: 'TOOLS' as const, proficiency: 90, order: 4, featured: false },
  { name: 'Figma', category: 'TOOLS' as const, proficiency: 92, order: 5, featured: false },
  { name: 'Firebase', category: 'TOOLS' as const, proficiency: 85, order: 6, featured: false },
  { name: 'Stripe', category: 'TOOLS' as const, proficiency: 82, order: 7, featured: false },
];

const experiences = [
  {
    company: 'Zidio Development',
    role: 'Web Development Intern',
    employmentType: 'Internship',
    location: 'Remote – Bengaluru, India',
    description:
      'Contributed to the development and maintenance of modern web applications using React, Next.js, TypeScript, and Node.js while collaborating closely with the Tech Lead and development team.',
    achievements: [
      'Contributing to the development and maintenance of modern web applications using React, Next.js, TypeScript, and Node.js.',
      'Working closely with the Tech Lead and development team to implement assigned features and improve application functionality.',
      'Developing reusable and responsive UI components using React, Next.js, and Tailwind CSS.',
      'Building and integrating RESTful APIs with Express.js and working with MongoDB and PostgreSQL databases.',
      'Using Git and GitHub for version control, code collaboration, and maintaining development workflows.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'REST API', 'Git', 'GitHub'],
    startDate: new Date('2026-09-01'),
    endDate: new Date('2026-11-30'),
    isCurrent: false,
    order: 1,
  },
  {
    company: 'Softvence Agency IT, BD',
    role: 'Front-End Developer',
    employmentType: 'Full-time',
    location: 'On-site – Dhaka, Bangladesh',
    description:
      'Developed and maintained MERN-stack features for a SaaS platform serving 25K+ active users, with a focus on performance, security, and reliable Agile delivery.',
    achievements: [
      'Developed and maintained MERN stack features using React, Next.js, and Node.js for a SaaS platform serving 25K+ active users.',
      'Built RESTful APIs and optimized database queries, reducing response time by 35%.',
      'Implemented JWT authentication and role-based access control, enhancing security for multi-tenant architecture.',
      'Collaborated in Agile sprints, delivering 15+ features with zero critical production bugs.',
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'JWT', 'Role-Based Access Control', 'Tailwind CSS', 'Agile'],
    startDate: new Date('2025-06-16'),
    endDate: new Date('2026-10-31'),
    isCurrent: false,
    order: 2,
  },
];

async function main() {
  console.log('Seeding database...');

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: { ...p, stats: p.stats as any },
      create: { ...p, stats: p.stats as any },
    });
    console.log(`  project: ${p.slug}`);
  }

  await prisma.skill.deleteMany({});
  await prisma.skill.createMany({ data: skills as any });
  console.log(`  skills: ${skills.length}`);

  await prisma.experience.deleteMany({});
  await prisma.experience.createMany({ data: experiences as any });
  console.log(`  experiences: ${experiences.length}`);

  // Admin / portfolio owner (login email kept exactly as provided).
  // The public profile fields mirror the portfolio site's existing content and
  // are the authoritative source for the database-backed chatbot.
  const adminEmail = 'imranh.dev1@gmial.com'; // as provided
  const adminPassword = await bcrypt.hash('imran@portfolio', 10);
  const profile = {
    name: 'Imran Hossain',
    role: 'ADMIN' as const,
    isActive: true,
    headline: 'Full Stack Developer',
    bio: `I'm Imran Hossain, a full stack developer focused on building fast, responsive, and user-friendly web applications. I enjoy turning ideas into real products using modern technologies and clean development practices. My journey started with curiosity about how websites work, and over time it grew into a passion for creating modern web applications. I work with React, Next.js, TypeScript, Node.js, Express, Prisma, PostgreSQL, and MongoDB to build scalable and maintainable solutions. Whether it's a portfolio website, dashboard, e-commerce platform, or SaaS application, I focus on performance, accessibility, SEO, and great user experience. My goal is to write code that is not only functional but also clean, maintainable, and production-ready.`,
    contactEmail: 'imranh.dev1@gmail.com',
    phone: '+88 01646-048556',
    whatsapp: 'https://wa.me/8801646048556',
    location: 'Bangladesh',
    githubUrl: 'https://github.com/imranh-dev1',
    linkedinUrl: 'https://www.linkedin.com/in/imranh-dev1',
    twitterUrl: 'https://x.com/imranh_dev1',
    facebookUrl: 'https://www.facebook.com/imranh.dev1',
    services: [
      'Pixel-Perfect UI: Crafting beautiful, intuitive, and highly polished user interfaces that provide an exceptional user experience.',
      'Scalable Backend: Building robust, efficient, and secure server-side logic and RESTful APIs that can grow with your product.',
      'Clean Code: Writing professional, well-structured, and documented code that is easy to understand, test, and maintain.',
    ],
  };
  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: { ...profile, password: adminPassword },
    create: { email: adminEmail, ...profile, password: adminPassword },
  });
  console.log(`  admin: ${adminEmail}`);

  const counts = {
    projects: await prisma.project.count(),
    skills: await prisma.skill.count(),
    experiences: await prisma.experience.count(),
    admins: await prisma.admin.count(),
  };
  console.log('Done.', counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
