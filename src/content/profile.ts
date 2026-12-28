export const profile = {
  name: "Ketan Thombare",
  title: "Full Stack Engineer",
  location: "Indore, India",
  address: { locality: "Indore", region: "Madhya Pradesh", country: "IN" },
  email: "ketanthombare14@gmail.com",
  introduction:
    "I build web applications, the systems behind them, and AI-powered features that solve real problems.",
  milestones: [
    "Built backend systems for 8 client products",
    "Led development of an AI-powered SaaS",
    "Shipped 10+ projects",
  ],
  employer: "Virtual Practice Solutions",
  portrait: {
    src: "/images/profile/ketan-thombare.webp",
    width: 874,
    height: 1174,
    alt: "Ketan Thombare, arms folded, smiling",
  },
  resume: "/Ketan_Thombare_Resume.pdf",
  links: {
    github: "https://github.com/Kthombare-dev",
    linkedin: "https://www.linkedin.com/in/ketanthombare-tech/",
  },
  specialisms: [
    "Software engineering",
    "Backend engineering",
    "Full stack development",
    "API integrations",
    "SaaS products",
    "Applied AI",
    "Node.js",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
  ],
} as const;

export const seo = {
  title: "Ketan Thombare | Full Stack & Software Engineer in Indore",
  description:
    "Ketan Thombare is a Full Stack Engineer in Indore, India, building backend systems, SaaS products and AI-powered applications with Node.js, React and Next.js.",
} as const;
