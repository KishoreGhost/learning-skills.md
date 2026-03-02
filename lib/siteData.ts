export type SkillGroup = {
  title: string;
  items: string[];
};

export type Project = {
  title: string;
  problem: string;
  solution: string;
  stack: string[];
  impact: string;
  liveUrl: string;
  githubUrl: string;
};

export type Service = {
  title: string;
  description: string;
  deliverables: string;
};

export const siteData = {
  name: "Kishore Kumar",
  role: "Full Stack Developer | AI Engineer",
  headline:
    "I build high-performance digital products that merge strong engineering with practical AI outcomes.",
  intro:
    "Full-stack builder with a product-first mindset, focused on shipping reliable web platforms, integrating AI where it creates measurable leverage, and turning complex ideas into scalable user experiences.",
  availability: [
    "Open to freelance",
    "Open to collaborations",
    "Currently looking for opportunities"
  ],
  email: "twins.kishore0@gmail.com",
  linkedin: "https://www.linkedin.com/in/kishore-g0",
  github: "https://github.com/KishoreGhost",
  resumeFile: "/Kishore-Kumar-Resume.pdf",
  about:
    "I work at the intersection of product, engineering, and execution. My approach is simple: understand the bottleneck, design a clean technical strategy, and ship quickly without compromising maintainability. I enjoy leading from the front during high-pressure builds, including hackathon-style environments where speed, architecture decisions, and clarity matter. Over time, this has shaped me into a developer who can own both product direction and implementation across frontend, backend, and AI-enabled workflows.",
  achievements: [
    "Hackathon winner with rapid end-to-end product delivery under tight timelines.",
    "Led cross-functional build cycles from idea validation to production-ready releases.",
    "Built AI-driven features that improve workflow automation and decision speed.",
    "Consistently recognized for ownership, execution quality, and technical leadership."
  ],
  skills: [
    {
      title: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"]
    },
    {
      title: "Backend",
      items: ["Node.js", "Express", "REST APIs", "Authentication", "Server Actions", "API Design"]
    },
    {
      title: "DevOps",
      items: ["Vercel", "CI/CD", "Performance Tuning", "Deployment Automation", "Monitoring Basics"]
    },
    {
      title: "AI / ML",
      items: ["LLM Integrations", "Prompt Engineering", "AI Workflows", "OpenAI APIs", "Retrieval Patterns"]
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MongoDB", "MySQL", "Prisma", "Schema Design"]
    },
    {
      title: "Tools",
      items: ["Git", "GitHub", "Postman", "VS Code", "Figma", "Linux CLI"]
    }
  ] as SkillGroup[],
  projects: [
    {
      title: "Lowe's Commerce Experience",
      problem:
        "The business needed a faster, cleaner web experience to showcase products and reduce friction in customer discovery.",
      solution:
        "Engineered a responsive full-stack storefront experience with optimized rendering, structured product browsing, and conversion-oriented UI flows.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      impact:
        "Improved content discoverability, stronger engagement quality, and a faster visual performance profile.",
      liveUrl: "https://lowes.co.in/",
      githubUrl: "https://github.com/KishoreGhost"
    },
    {
      title: "AI Support Copilot",
      problem:
        "Support teams were spending too much time handling repetitive queries and manual response drafting.",
      solution:
        "Built an AI-assisted support layer that classifies intent, drafts contextual responses, and routes escalations intelligently.",
      stack: ["Next.js", "OpenAI API", "Node.js", "PostgreSQL"],
      impact:
        "Reduced response turnaround and increased team throughput while maintaining response consistency.",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/KishoreGhost"
    },
    {
      title: "MVP Launch Engine",
      problem:
        "Early-stage founders needed a way to launch validated products quickly without engineering drag.",
      solution:
        "Created a reusable full-stack MVP framework with authentication, analytics hooks, and clean deployment pipelines.",
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
      impact:
        "Cut build time for new products and enabled faster user feedback loops for product decisions.",
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/KishoreGhost"
    }
  ] as Project[],
  services: [
    {
      title: "Full-Stack Product Development",
      description:
        "From concept to production web app with robust architecture and scalable code quality.",
      deliverables: "Architecture, frontend, backend APIs, deployment, and performance optimization."
    },
    {
      title: "AI Integration for Products",
      description:
        "Embed practical AI into workflows that improve speed, accuracy, and user outcomes.",
      deliverables: "LLM integration, prompt systems, retrieval pipelines, and AI feature UX."
    },
    {
      title: "Startup MVP Development",
      description:
        "Build validated MVPs quickly with a product-first, metrics-oriented engineering approach.",
      deliverables: "Rapid build cycles, instrumentation setup, and launch-ready deployment."
    },
    {
      title: "Workflow Automation",
      description:
        "Automate repetitive operations using dependable scripts, integrations, and API orchestration.",
      deliverables: "Automation design, integrations, dashboards, and handoff documentation."
    }
  ] as Service[]
};