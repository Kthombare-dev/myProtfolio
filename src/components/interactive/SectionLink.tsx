"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToSection } from "@/lib/scroll";

type SectionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  sectionId: string;
};

/**
 * A normal link to a section's own address. On the home page it scrolls there
 * and updates the address bar; anywhere else, or in a new tab, it just navigates.
 */
export function SectionLink({ href, sectionId, onClick, ...props }: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!scrollToSection(sectionId)) return;
    event.preventDefault();
    if (location.pathname !== href) history.pushState(null, "", href);
  };

  return <Link href={href} prefetch={false} onClick={handleClick} {...props} />;
}
