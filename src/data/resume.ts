export const resumeData = {
  name: "Rishav Raj",
  title: "Full-Stack & AI Systems Engineer",
  location: "Ghaziabad, India",
  phone: "+91 9204369955",
  email: "rishavraj.rr1234@gmail.com",
  github: "github.com/rishav-raj-genx",
  linkedin: "linkedin.com/in/rishav-raj-915b432a3",
  education: [
    {
      institution: "Hi-Tech Institute of Engineering & Technology (AKTU)",
      degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering (AI & ML)",
      duration: "2025 – 2029",
      gpa: "9.5 / 10",
      honors: "Recipient of the Reliance Foundation Scholarship (2026)"
    }
  ],
  skills: {
    languages: ["TypeScript", "JavaScript (ES6+)", "Python", "C++", "SQL", "HTML5", "CSS3"],
    frontend: ["React", "Next.js", "Tailwind CSS", "Vite", "Zustand", "TanStack Query"],
    backend: ["Node.js", "Express.js", "FastAPI", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "MongoDB", "Supabase", "Socket.IO"],
    ai_devops: ["LLM Evaluation Pipelines", "RAG", "Pytest", "Vitest", "Playwright", "Docker", "Git", "GitHub CI/CD", "Linux CLI"]
  },
  projects: [
    {
      name: "Hireable AI",
      tech: ["Next.js", "TypeScript", "FastAPI", "Supabase", "Pytest"],
      description: "Engineered a full-stack diagnostic and mock-interview platform combining 8+ deterministic rule-based checks with structured LLM rubric scoring.",
      highlights: [
        "Built automated evaluation pipelines ingesting GitHub, resume, and role context.",
        "Backed by pytest and vitest suites."
      ],
      links: {
        demo: "https://hireable-ai.vercel.app",
        github: "https://github.com/rishav-raj-genx/hireable-ai"
      }
    },
    {
      name: "MindCraft",
      tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
      description: "Architected a full-stack peer-learning and skill-matching monorepo using weighted PostgreSQL queries and Redis caching.",
      highlights: [
        "Implemented real-time Socket.IO messaging and Google Calendar scheduling.",
        "Integrated Sarvam AI bilingual study hints."
      ],
      links: {
        demo: "https://mindcraft-peer.vercel.app",
        github: "https://github.com/rishav-raj-genx/mindcraft"
      }
    },
    {
      name: "KheLEO",
      tech: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Redis", "Socket.IO"],
      description: "Architected a decoupled sports management and analytics platform separating client dashboard from NestJS REST API.",
      highlights: [
        "Designed role-based access workflows and real-time updates.",
        "Built BullMQ worker pipelines for modular scaling."
      ],
      links: {
        github: "https://github.com/Kaizen-Tech-Society/KheLEO"
      }
    }
  ],
  openSource: [
    {
      name: "Avenx-JS",
      role: "Core Contributor",
      highlights: [
        "Shipped 28 merged pull requests across compiler internals and runtime tokenizer.",
        "Implemented reactive-state diagnostics and scoped CSS hot-swapping.",
        "Contribution selected for the XERJ Corpus Hub."
      ],
      repo: "https://github.com/avenx-js/avenx"
    },
    {
      name: "cBioPortal",
      role: "Contributor",
      highlights: [
        "Resolved responsive layout regressions across clinical genomics data views in a production React application."
      ],
      pr: "https://github.com/cBioPortal/cbioportal-frontend/pull/5397"
    }
  ],
  achievements: [
    "President, Kaizen Tech Society (Lead 32-member society)",
    "Solved 260+ DSA problems on LeetCode (100 Days Badge 2026)",
    "Winner, CSS Battle Competition (Unifest 2026)",
    "Reliance Foundation Undergraduate Scholar (2026)"
  ]
};
