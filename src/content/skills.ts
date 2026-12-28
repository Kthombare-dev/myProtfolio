export type Skill = {
  name: string;
  icon: string;
  /** Pressing this letter on a real keyboard selects the skill. */
  shortcut: string;
  /** Where Ketan has actually used it. */
  evidence: string;
};

export type SkillGroup = {
  label: string;
  /** Full wording for screen readers when the visible label is shortened. */
  fullLabel?: string;
  skills: Skill[];
};

/** Six groups: the first two fill a row each, the rest sit in pairs on wide screens. */
export const skillGroups: SkillGroup[] = [
  {
    label: "Backend",
    skills: [
      {
        name: "Node.js",
        icon: "node",
        shortcut: "n",
        evidence: "8 client backends at Developer Bazaar, and the Collectent.ai API.",
      },
      {
        name: "Express",
        icon: "express",
        shortcut: "e",
        evidence: "The API layer in Collectent.ai, CivicLens and the client backends.",
      },
      {
        name: "REST APIs",
        icon: "rest",
        shortcut: "r",
        evidence: "Subscriptions, notifications and role-based access for client products.",
      },
      {
        name: "WebSockets",
        icon: "socketio",
        shortcut: "w",
        evidence: "Live updates in Collectent.ai and CivicLens, and chat for a client product.",
      },
      {
        name: "Authentication",
        icon: "jwt",
        shortcut: "a",
        evidence: "JWT sign-in with separate access for citizens, officers and admins in CivicLens.",
      },
      {
        name: "FastAPI",
        icon: "fastapi",
        shortcut: "f",
        evidence: "The service that reads invoices for Collectent.ai.",
      },
    ],
  },
  {
    label: "Data + queues",
    fullLabel: "Data and queues",
    skills: [
      {
        name: "MongoDB",
        icon: "mongodb",
        shortcut: "m",
        evidence: "Collectent.ai, CivicLens and most of the client backends.",
      },
      {
        name: "PostgreSQL",
        icon: "postgresql",
        shortcut: "p",
        evidence: "The database behind Emilio Beaufort.",
      },
      {
        name: "Prisma",
        icon: "prisma",
        shortcut: "p",
        evidence: "The schema and queries for Emilio Beaufort.",
      },
      {
        name: "Redis",
        icon: "redis",
        shortcut: "r",
        evidence: "Behind the job queues in client backends.",
      },
      {
        name: "BullMQ",
        icon: "bullmq",
        shortcut: "b",
        evidence: "Background jobs in client backends, like sending emails and notifications.",
      },
      {
        name: "Supabase",
        icon: "supabase",
        shortcut: "s",
        evidence: "Product modules at Emilio Beaufort, and photo storage in CivicLens.",
      },
      {
        name: "Firebase",
        icon: "firebase",
        shortcut: "f",
        evidence: "Vaultify and Emilio Beaufort.",
      },
    ],
  },
  {
    label: "Frontend",
    skills: [
      {
        name: "React",
        icon: "react",
        shortcut: "r",
        evidence: "The Collectent.ai app and CivicLens.",
      },
      {
        name: "Next.js",
        icon: "nextjs",
        shortcut: "n",
        evidence: "Vaultify, and product modules at Emilio Beaufort.",
      },
      {
        name: "Tailwind CSS",
        icon: "tailwind",
        shortcut: "t",
        evidence: "Emilio Beaufort and Vaultify.",
      },
      {
        name: "shadcn/ui",
        icon: "shadcn",
        shortcut: "s",
        evidence: "Vaultify, and the Emilio Beaufort site.",
      },
    ],
  },
  {
    label: "Applied AI",
    skills: [
      {
        name: "OCR",
        icon: "ocr",
        shortcut: "o",
        evidence: "Reads invoices in several languages for Collectent.ai.",
      },
      {
        name: "Voice agents",
        icon: "voice",
        shortcut: "v",
        evidence: "The AI calling feature in Collectent.ai.",
      },
      {
        name: "Gemini API",
        icon: "gemini",
        shortcut: "g",
        evidence: "Invoices in Collectent.ai, photos in CivicLens and exam papers in Vaultify.",
      },
      {
        name: "LLM workflows",
        icon: "prompt",
        shortcut: "l",
        evidence: "Structured answers with checks and fallbacks, in Collectent.ai, CivicLens and Vaultify.",
      },
    ],
  },
  {
    label: "Languages",
    skills: [
      {
        name: "JavaScript",
        icon: "javascript",
        shortcut: "j",
        evidence: "Collectent.ai, CivicLens and the client backends.",
      },
      {
        name: "TypeScript",
        icon: "typescript",
        shortcut: "t",
        evidence: "Vaultify and Emilio Beaufort.",
      },
      {
        name: "Python",
        icon: "python",
        shortcut: "p",
        evidence: "The invoice reader for Collectent.ai, and an expense tracker with forecasts.",
      },
      {
        name: "SQL",
        icon: "sql",
        shortcut: "s",
        evidence: "PostgreSQL at Emilio Beaufort.",
      },
    ],
  },
  {
    label: "Infra + tools",
    fullLabel: "Infrastructure and tools",
    skills: [
      {
        name: "Azure",
        icon: "azure",
        shortcut: "a",
        evidence: "Part of my cloud toolkit, alongside AWS and DigitalOcean.",
      },
      {
        name: "AWS",
        icon: "aws",
        shortcut: "a",
        evidence: "File storage on S3 in a client backend. Also AWS Cloud Foundation certified.",
      },
      {
        name: "DigitalOcean",
        icon: "digitalocean",
        shortcut: "d",
        evidence: "Hosting and managed Redis for client products at Developer Bazaar.",
      },
      {
        name: "CI/CD",
        icon: "cicd",
        shortcut: "c",
        evidence: "The CI workflow for a client backend, and the pipelines at Emilio Beaufort.",
      },
      {
        name: "Git",
        icon: "git",
        shortcut: "g",
        evidence: "Every project here, and code reviews for a team of 10.",
      },
      {
        name: "Postman",
        icon: "postman",
        shortcut: "p",
        evidence: "Testing APIs. Also certified in API fundamentals.",
      },
    ],
  },
];
