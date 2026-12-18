export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  gpa: string;
  honors: string;
}

export interface ProjectLinks {
  demo?: string;
  github: string;
}

export interface ProjectItem {
  name: string;
  tech: string[];
  description: string;
  highlights: string[];
  links: ProjectLinks;
}

export interface OpenSourceItem {
  name: string;
  role: string;
  highlights: string[];
  repo?: string;
  pr?: string;
  corpusHub?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  duration: string;
  description: string;
}

export interface CompetitiveProgrammingStats {
  leetcode: {
    solved: string;
    badge: string;
  };
  codechef: {
    solved: string;
    maxRating: number;
    contests: number;
  };
  language: string;
}

export interface ResumeData {
  name: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  githubDisplay: string;
  githubUrl: string;
  linkedinDisplay: string;
  linkedinUrl: string;
  education: EducationItem[];
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    aiDevops: string[];
  };
  projects: ProjectItem[];
  openSource: OpenSourceItem[];
  leadership: LeadershipItem;
  competitiveProgramming: CompetitiveProgrammingStats;
  awards: string[];
}

export const resumeData: ResumeData = {
  name: "Rishav Raj",
  title: "Full-Stack & AI Systems Engineer",
  tagline: "Open Source Contributor | B.Tech CSE (AI & ML)",
  location: "Ghaziabad, India",
  phone: "+91 9204369955",
  email: "rishavraj.rr1234@gmail.com",
  githubDisplay: "github.com/rishav-raj-genx",
  githubUrl: "https://github.com/rishav-raj-genx",
  linkedinDisplay: "linkedin.com/in/rishav-raj-915b432a3",
  linkedinUrl: "https://www.linkedin.com/in/rishav-raj-915b432a3",
  education: [
    {
      institution:
        "Hi-Tech Institute of Engineering & Technology (AKTU) & Mirai School of Technology",
      degree:
        "Bachelor of Technology (B.Tech) in Computer Science & Engineering (AI & ML)",
      duration: "2025 – 2029",
      gpa: "9.5 / 10",
      honors:
        "Recipient of the Reliance Foundation Scholarship (2026) (National Undergraduate Merit Award).",
    },
  ],
  skills: {
    languages: [
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "C++",
      "SQL",
      "HTML5",
      "CSS3",
    ],
    frontend: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vite",
      "Zustand",
      "TanStack Query",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "MongoDB",
      "Supabase",
      "Socket.IO",
    ],
    aiDevops: [
      "LLM Evaluation Pipelines",
      "RAG",
      "Pytest",
      "Vitest",
      "Playwright",
      "Docker",
      "Git",
      "GitHub",
      "CI/CD Workflows",
      "Linux CLI",
    ],
  },
  projects: [
    {
      name: "Hireable AI",
      tech: ["Next.js", "TypeScript", "FastAPI", "Supabase", "Pytest"],
      description:
        "Engineered a full-stack diagnostic and mock-interview platform combining 8+ deterministic rule-based checks with structured LLM rubric scoring across Python FastAPI microservices and a Next.js/TypeScript frontend.",
      highlights: [
        "Built automated evaluation pipelines ingesting GitHub, resume, and role context backed by pytest and vitest suites.",
      ],
      links: {
        demo: "https://hireable-ai.vercel.app",
        github: "https://github.com/rishav-raj-genx/hireable-ai",
      },
    },
    {
      name: "MindCraft",
      tech: [
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "BullMQ",
      ],
      description:
        "Architected a full-stack peer-learning and skill-matching monorepo using weighted PostgreSQL (Prisma) queries, Redis caching, Clerk authentication, and BullMQ background workers for reliable async notifications.",
      highlights: [
        "Implemented real-time Socket.IO messaging, Google Calendar session scheduling, and Sarvam AI bilingual study hints.",
      ],
      links: {
        demo: "https://mindcraft-peer.vercel.app",
        github: "https://github.com/rishav-raj-genx/mindcraft",
      },
    },
    {
      name: "KheLEO",
      tech: [
        "Next.js",
        "TypeScript",
        "NestJS",
        "PostgreSQL",
        "Redis",
        "Socket.IO",
      ],
      description:
        "Architected a decoupled sports management and analytics platform separating the Next.js/TypeScript client dashboard from the NestJS/Fastify REST API service for modular scaling and independent deployment.",
      highlights: [
        "Designed role-based access workflows, real-time Socket.IO updates, and BullMQ worker pipelines backed by PostgreSQL and Redis.",
      ],
      links: {
        github: "https://github.com/Kaizen-Tech-Society/KheLEO",
      },
    },
  ],
  openSource: [
    {
      name: "Avenx-JS",
      role: "Organization Member & Core Contributor",
      highlights: [
        "Shipped 28 merged pull requests (100% merge rate) across compiler internals, runtime expression tokenizer/parser refactoring, <provide>/<inject> component tags, scoped CSS hot-swapping, and CLI test scaffolding.",
        "Implemented per-area CI coverage gates, ARIA accessibility validation rules, and property-based minifier safety tests.",
        "Compiler/runtime contribution selected for the XERJ Corpus Hub, with public attribution for a 232-line JavaScript change addressing reactive-state diagnostics.",
      ],
      repo: "https://github.com/avenx-js/avenx",
    },
    {
      name: "cBioPortal (cbioportal-frontend)",
      role: "Open Source Contributor (Merged PR #5397)",
      highlights: [
        "Resolved responsive layout regressions across clinical genomics data views in a production biomedical React/TypeScript web application.",
      ],
      pr: "https://github.com/cBioPortal/cbioportal-frontend/pull/5397",
    },
  ],
  leadership: {
    role: "President, Kaizen Tech Society",
    organization: "Mirai School of Technology",
    duration: "Aug 2025 – Present",
    description:
      "Lead a 32-member technical society across 4 engineering domains, managing event operations, marketing, sponsorships, and budgets for campus hackathons, developer workshops, and open-source onboarding.",
  },
  competitiveProgramming: {
    leetcode: {
      solved: "260+",
      badge: "100 Days Badge 2026",
    },
    codechef: {
      solved: "100+",
      maxRating: 1419,
      contests: 30,
    },
    language: "C++",
  },
  awards: [
    "Winner, CSS Battle Competition (Unifest 2026)",
    "Reliance Foundation Undergraduate Scholar (2026)",
  ],
};
