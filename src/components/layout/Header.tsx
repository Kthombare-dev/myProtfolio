"use client";

import { useEffect, useRef, useState } from "react";
import { SectionLink } from "@/components/interactive/SectionLink";
import { profile } from "@/content/profile";
import { sections, TOP_ID, type SectionId } from "@/lib/site";

/** The section whose top edge last crossed the upper half of the screen. */
function findCurrentSection(): SectionId | undefined {
  const line = innerHeight * 0.45;
  const distanceToEnd = document.documentElement.scrollHeight - innerHeight - scrollY;
  if (sections.some(({ id }) => document.getElementById(id)) && distanceToEnd < 4) return "contact";

  return sections.findLast(({ id }) => {
    const box = document.getElementById(id)?.getBoundingClientRect();
    if (!box || box.top >= line) return false;
    return id === "contact" || box.bottom > line;
  })?.id;
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [current, setCurrent] = useState<SectionId>();
  const progressRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - innerHeight;
      const progress = scrollable > 0 ? scrollY / scrollable : 0;
      setIsScrolled(scrollY > 40);
      setCurrent(findCurrentSection());
      progressRef.current?.style.setProperty("--progress", String(progress));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const wideScreen = matchMedia("(min-width: 821px)");
    const close = () => setIsMenuOpen(false);
    addEventListener("keydown", closeOnEscape);
    wideScreen.addEventListener("change", close);
    return () => {
      removeEventListener("keydown", closeOnEscape);
      wideScreen.removeEventListener("change", close);
    };
  }, [isMenuOpen]);

  const className = ["site-header", isScrolled && "scrolled", isMenuOpen && "menu-open"]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <i className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className={className}>
        <SectionLink className="skip-link" href="/work" sectionId="work">
          Skip to projects
        </SectionLink>
        <SectionLink className="handwritten" href="/" sectionId={TOP_ID}>
          {profile.name}
        </SectionLink>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span>{isMenuOpen ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
        <nav id="menu" className="site-nav" aria-label="Main">
          {sections.map(({ id, path, label }) => (
            <SectionLink
              key={id}
              href={path}
              sectionId={id}
              aria-current={current === id ? "true" : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </SectionLink>
          ))}
        </nav>
      </header>
      <div className="menu-backdrop" onClick={() => setIsMenuOpen(false)} />
    </>
  );
}
