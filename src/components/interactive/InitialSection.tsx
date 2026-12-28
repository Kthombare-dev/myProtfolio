"use client";

import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";

/** Opens addresses such as `/work` at their section, and corrects once fonts have settled. */
export function InitialSection({ id }: { id: string }) {
  useEffect(() => {
    scrollToSection(id, { instant: true });
    const landedAt = scrollY;
    let cancelled = false;
    document.fonts.ready.then(() => {
      const visitorHasScrolled = Math.abs(scrollY - landedAt) > 4;
      if (!cancelled && !visitorHasScrolled) scrollToSection(id, { instant: true });
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  return null;
}
