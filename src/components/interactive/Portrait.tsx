"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";

/** The cut-out photo. It leans very slightly away from the pointer. */
export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const follow = (event: PointerEvent) => {
      ref.current?.style.setProperty("--pointer-x", String(event.clientX / innerWidth - 0.5));
    };
    addEventListener("pointermove", follow, { passive: true });
    return () => removeEventListener("pointermove", follow);
  }, []);

  return (
    <div className="portrait" ref={ref}>
      <Image
        {...profile.portrait}
        alt={profile.portrait.alt}
        preload
        sizes="(max-width: 599px) 62vw, (max-width: 820px) 46vw, min(54vh, 37vw)"
      />
    </div>
  );
}
