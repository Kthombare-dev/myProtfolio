export const leadership = {
  role: "Lead Organizer",
  organization: "Google Developer Groups on Campus",
  school: "Chameli Devi Group of Institutions",
  period: "August 2024 to October 2025",
  certificate: "https://drive.google.com/file/d/1nqeKFXlWTVobZkxuqoslRRaR1LKOXUf9/view",
  studentsReached: 1500,
  /** The card on the lanyard in the hero. */
  badge: {
    title: "Former Organizer",
    chapter: "Google Developer Groups on Campus, CDGI",
    years: "2024 – 2025",
  },
};

export type Achievement = {
  title: string;
  detail: string;
  certificate?: { url: string; label: string };
};

export const achievements: Achievement[] = [
  {
    title: "10+ events organized",
    detail: "Workshops and hackathons, run with faculty and people from industry.",
  },
  {
    title: "500+ students guided",
    detail: "Through hands-on cloud labs, as a Google Cloud Arcade facilitator.",
  },
  {
    title: "4500+ skill badges",
    detail: "Earned by those students from April to June 2025.",
    certificate: {
      url: "https://drive.google.com/file/d/1H_HBsk39xqh9CTBlM2FSFEAr69BWfcJ2/view",
      label: "Google Cloud Arcade certificate",
    },
  },
];
