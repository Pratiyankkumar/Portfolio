export const portfolio = {
  name: "Pratiyank",
  age: 18,
  tagline: "Shipping code, figuring it out.",
  about:
    "18, self-taught, and already shipping. I picked up everything from first principles — no CS degree, no bootcamp. I build full-stack products, contribute to open source, and I'm always looking for the next problem to solve.",
  links: {
    github: "https://github.com/Pratiyankkumar",
    linkedin: "https://www.linkedin.com/in/pratiyank/",
    x: "https://x.com/pratiyank",
    resume:
      "https://docs.google.com/document/d/1-oTbHGl8RgCik1ZWTgqm_9IyDOzj2JhbGRmPKcEXaac/edit?usp=sharing",
  },
  projects: [
    {
      name: "EditPDF",
      description:
        "A free, open-source PDF editor that runs entirely in your browser. Edit the text already on the page, add text and images, and your file never leaves your device.",
      live: "https://editpdf.website/",
      github: "https://github.com/Pratiyankkumar/EditPDF",
    },
    {
      name: "Frontend Forge",
      description:
        "A platform inspired by greatfrontend where devs can practice their frontend skills.",
      live: "https://frontend-forge-web.vercel.app",
      github: "https://github.com/Frontend-Forge",
    },
    {
      name: "Create Express App",
      description:
        "A boilerplate for quickly setting up an Express.js backend, making backend development smoother.",
      live: "https://npmjs.com/package/@pratiyank/create-express-app",
      github: "https://github.com/Pratiyankkumar/create-express-app",
    },
  ],
  experience: [
    {
      company: "Cubbie AI",
      url: "https://cubbie.ai/",
      roles: [
        { title: "Software Engineer", period: "October 2026 - Present" },
      ],
      summary:
        "Started on the frontend of the Chrome extension and web app. Now working on the agent behind Cubbie, an AI school assistant students text, and building regression tests for it.",
    },
    {
      company: "VideoTutor",
      url: "https://videotutor.io",
      roles: [
        {
          title: "Software Engineer",
          period: "May 2026 - October 2026 (6 Months)",
        },
        {
          title: "Software Engineer Intern",
          period: "April 2025 - May 2026 (1 Year and 2 Months)",
        },
      ],
      summary:
        "Helped cut render time on the original Python (Manim) pipeline by 30% with parallel scene rendering. Then worked on the in-house TypeScript animation framework that replaced it, which renders videos live with no wait, and the AI agent that drives it. Adapted the PGDP geometry-parsing model, deployed it on Modal and wired it into the pipeline.",
    },
    {
      company: "Nspira",
      url: "https://www.nspira.in/",
      roles: [
        {
          title: "Backend Developer (Part-time)",
          period: "August 2025 - March 2026 (7 Months)",
        },
      ],
      summary:
        "Built a RAG chatbot that talks to customers and captures leads, and an embeddings pipeline that groups 100k+ call transcripts by issue to show which problems customers hit most and how often.",
    },
  ],
  // Merged pull requests only. `proof` links to the PRs themselves.
  contributions: [
    {
      name: "OpenCut",
      url: "https://github.com/OpenCut-app/OpenCut",
      proof: {
        label: "6 merged PRs",
        url: "https://github.com/OpenCut-app/OpenCut/pulls?q=is%3Apr+author%3APratiyankkumar+is%3Amerged",
      },
      summary:
        "Open-source video editor. Added multi-select and bulk delete for projects, text styling and opacity controls, and tab tooltips, and fixed context menu and playhead layering bugs in the timeline.",
    },
    {
      name: "Magic UI",
      url: "https://github.com/magicuidesign/magicui",
      proof: {
        label: "PR #543",
        url: "https://github.com/magicuidesign/magicui/pull/543",
      },
      summary:
        "Wrote the Highlighter component, which is now part of the library.",
    },
    {
      name: "Supermemory",
      url: "https://github.com/supermemoryai/supermemory",
      proof: {
        label: "PR #347",
        url: "https://github.com/supermemoryai/supermemory/pull/347",
      },
      summary: "Fixed overflowing content in the add-memory dialog.",
    },
    {
      name: "Better Auth",
      url: "https://github.com/better-auth/better-auth",
      proof: {
        label: "PR #1321",
        url: "https://github.com/better-auth/better-auth/pull/1321",
      },
      summary: "Fixed React prop warnings in the docs code editor.",
    },
    {
      name: "Zero",
      url: "https://github.com/Mail-0/Zero",
      proof: {
        label: "PR #1324",
        url: "https://github.com/Mail-0/Zero/pull/1324",
      },
      summary: "Fixed light-mode border colours in the pricing dialog.",
    },
  ],
  tech: {
    mostly: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js"],
    ai: ["LLM agents", "RAG", "embeddings"],
    also: ["Python", "FastAPI", "PostgreSQL", "Prisma", "Docker", "Modal"],
  },
} as const;

