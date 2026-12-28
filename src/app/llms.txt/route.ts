import { jobs } from "@/content/experience";
import { leadership } from "@/content/leadership";
import { profile, seo } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatMonth } from "@/lib/dates";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** A short plain-text index, built from the same content as the page. */
export function GET() {
  const text = `# ${profile.name}

> ${seo.description}

- Website: ${absoluteUrl()}
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}
- Email: ${profile.email}

## Experience

${jobs
  .map(
    (job) =>
      `- ${job.role}, ${job.company} (${formatMonth(job.start)} to ${job.end ? formatMonth(job.end) : "present"})`,
  )
  .join("\n")}
- ${leadership.role}, ${leadership.organization} (${leadership.period})

## Projects

${projects.map(({ name, url, context, summary }) => `- [${name}](${url}): ${context}. ${summary}`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
