"use client";

import { useEffect, useRef, type ComponentProps } from "react";

type InViewProps = Omit<ComponentProps<"div">, "ref"> & { as?: "div" | "article" };

/** Adds `in-view` once a quarter of the element has been seen. CSS does the drawing. */
export function InView({ as: Tag = "div", ...props }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const alreadyPassed = entry.boundingClientRect.top < 0;
        if (entry.intersectionRatio < 0.25 && !alreadyPassed) return;
        element.classList.add("in-view");
        observer.disconnect();
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={ref} {...props} />;
}
