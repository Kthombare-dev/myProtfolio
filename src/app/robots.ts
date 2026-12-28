import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** These find pages for search results and for answers that link back. */
const SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "Claude-SearchBot",
  "PerplexityBot",
];
/** These open a page because a person asked an assistant about it. */
const USER_REQUESTED = ["ChatGPT-User", "Claude-User", "Perplexity-User"];
/**
 * These collect text for training AI models. Allowed, because the aim of this
 * site is to be known. To opt out, move this list into a rule with `disallow: "/"`.
 * Search visibility does not depend on it.
 */
const TRAINING_CRAWLERS = ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: SEARCH_CRAWLERS, allow: "/" },
      { userAgent: USER_REQUESTED, allow: "/" },
      { userAgent: TRAINING_CRAWLERS, allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
