/** The address visitors end up on: the bare domain redirects to www. */
export const SITE_URL = "https://www.ketanthombare.in";

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString();

/**
 * Every section has a real address. `/work` serves the home page already
 * scrolled to the projects, so links can be shared without `#` fragments.
 */
export const sections = [
  { id: "work", path: "/work", label: "Work" },
  { id: "experience", path: "/experience", label: "Experience" },
  { id: "skills", path: "/skills", label: "Skills" },
  { id: "contact", path: "/contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** The element id behind the logo link, at the top of the page. */
export const TOP_ID = "top";
