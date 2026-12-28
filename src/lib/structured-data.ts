import { education } from "@/content/experience";
import { profile, seo } from "@/content/profile";
import { projects, type Project } from "@/content/projects";
import { absoluteUrl, SITE_URL } from "@/lib/site";

const HOME = absoluteUrl();
const PERSON = { "@id": `${HOME}#person` };
const WEBSITE = { "@id": `${HOME}#website` };

/** Company products name the company as provider and Ketan only as a contributor. */
const describeProject = ({ name, summary, url, owner }: Project) => ({
  "@type": owner ? "SoftwareApplication" : "CreativeWork",
  name,
  description: summary,
  url,
  ...(owner
    ? {
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        provider: { "@type": "Organization", name: owner.name },
        contributor: PERSON,
      }
    : { creator: PERSON }),
});

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      ...WEBSITE,
      url: HOME,
      name: profile.name,
      description: seo.description,
      inLanguage: "en",
      publisher: PERSON,
    },
    {
      "@type": "ProfilePage",
      "@id": `${HOME}#profile`,
      url: HOME,
      name: seo.title,
      isPartOf: WEBSITE,
      mainEntity: PERSON,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      ...PERSON,
      name: profile.name,
      url: HOME,
      image: `${SITE_URL}${profile.portrait.src}`,
      description: seo.description,
      jobTitle: profile.title,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.address.locality,
        addressRegion: profile.address.region,
        addressCountry: profile.address.country,
      },
      worksFor: { "@type": "Organization", name: profile.employer },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      knowsAbout: profile.specialisms,
      sameAs: Object.values(profile.links),
    },
    ...projects.map(describeProject),
  ],
};
