export type Job = {
  company: string;
  role: string;
  type: "Full-time" | "Internship";
  /** ISO month, for the `time` elements. No `end` means it is the current job. */
  start: string;
  end?: string;
  /** `**text**` is shown in bold. */
  points: string[];
  certificate?: string;
};

export const jobs: Job[] = [
  {
    company: "Virtual Practice Solutions",
    role: "Full Stack Engineer",
    type: "Full-time",
    start: "2026-11",
    points: [
      "Contributing to the development of AI-powered healthcare SaaS products across frontend, backend, and applied AI.",
      "Engineering product features, API integrations, intelligent workflows, and analytics within a HIPAA-conscious healthcare environment.",
    ],
  },
  {
    company: "Developer Bazaar Technologies",
    role: "Backend Developer",
    type: "Full-time",
    start: "2025-11",
    end: "2026-11",
    points: [
      "Delivered backend systems for **8 client projects**, including API development, subscriptions, real-time communication, and access control.",
      "Led development of Collectent.ai, the company’s commercial AI-powered debt recovery SaaS product.",
    ],
  },
  {
    company: "Emilio Beaufort",
    role: "Full Stack Developer and Team Lead",
    type: "Internship",
    start: "2025-06",
    end: "2025-10",
    points: [
      "Led a team of **10 interns and junior developers**, managing sprint planning, code reviews, and mentoring.",
      "Developed product modules and implemented CI/CD workflows.",
    ],
    certificate: "https://drive.google.com/file/d/1rI3_XDwM8XyUrGdSEyt5j6clWcM0fh-W/view",
  },
  {
    company: "IBM SkillBuild",
    role: "Data Analyst",
    type: "Internship",
    start: "2024-06",
    end: "2024-08",
    points: [
      "Built a water quality analysis platform with interactive dashboards using React and Flask.",
    ],
    certificate: "https://drive.google.com/file/d/18Asy8xUZq32EiZgfCqK1IdbDmMgIn5Zz/view",
  },
];

export const projectsDelivered = "10+";

export const education = {
  degree: "B.Tech, Computer Science and IT",
  school: "Chameli Devi Group of Institutions",
  city: "Indore",
  years: "2022 – 2026",
  grade: "CGPA 8.4",
};

export const certificates = [
  { name: "AWS Cloud Foundation", url: "https://www.credly.com/go/EbhS6L3q" },
  {
    name: "Postman API Fundamentals",
    url: "https://api.badgr.io/public/assertions/uyukuUlJQEauNUOcmjrAeA",
  },
  {
    name: "Full Stack Development, Udemy",
    url: "https://ude.my/UC-41fd1b4c-d818-4b3f-b663-437e0ddce4d2",
  },
];
