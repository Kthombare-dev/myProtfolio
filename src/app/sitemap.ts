import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/** Change this when the page's content changes, not on every deploy. */
const CONTENT_UPDATED = "2026-12-28";

/** Section addresses are left out because they all point to `/` as canonical. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: absoluteUrl(), lastModified: CONTENT_UPDATED }];
}
