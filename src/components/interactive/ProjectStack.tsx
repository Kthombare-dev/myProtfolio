"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Cards pile up as the page scrolls. CSS does the sticking; this measures the
 * cards so each one covers the last, and straightens photos as they arrive.
 */
export function ProjectStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = ref.current;
    if (!stack) return;
    const cards = [...stack.querySelectorAll<HTMLElement>(".project")];
    const keepStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let measuredWidth = 0;

    const measure = () => {
      measuredWidth = innerWidth;
      stack.style.removeProperty("--stack-height");
      const tallest = Math.max(...cards.map((card) => card.offsetHeight));
      stack.style.setProperty("--stack-height", `${tallest}px`);
      stack.style.setProperty("--card-height", `${tallest}px`);
    };
    // Phone browsers fire resize when the address bar hides; only width changes matter.
    const measureOnWidthChange = () => {
      if (innerWidth !== measuredWidth) measure();
    };
    const tilt = () => {
      // Read every position before writing, so the browser lays the page out only once.
      const distances = cards.map((card) => card.getBoundingClientRect().top / innerHeight - 0.05);
      cards.forEach((card, index) => {
        const amount = Math.max(0, Math.min(1, distances[index]));
        card.style.setProperty("--tilt", amount.toFixed(3));
      });
    };

    measure();
    document.fonts.ready.then(measure);
    addEventListener("resize", measureOnWidthChange);
    if (!keepStill) {
      tilt();
      addEventListener("scroll", tilt, { passive: true });
    }
    return () => {
      removeEventListener("resize", measureOnWidthChange);
      removeEventListener("scroll", tilt);
    };
  }, []);

  return (
    <div className="project-stack" ref={ref}>
      {children}
    </div>
  );
}
