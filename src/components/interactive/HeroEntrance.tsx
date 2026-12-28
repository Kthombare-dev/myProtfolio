"use client";

import { useEffect } from "react";
import { TOP_ID } from "@/lib/site";

const SMOOTH_FRAME_MS = 40;
const SMOOTH_FRAMES_NEEDED = 3;

/** Moves the waiting animations forward together, so the first one starts now. */
function skipTheWait() {
  const animations = document.getElementById(TOP_ID)?.getAnimations({ subtree: true }) ?? [];
  const waits = animations.map(
    ({ effect, currentTime }) => Number(effect?.getTiming().delay) - Number(currentTime),
  );
  const shortestWait = Math.min(...waits);
  if (!Number.isFinite(shortestWait) || shortestWait <= 0) return;
  for (const animation of animations) {
    animation.currentTime = Number(animation.currentTime) + shortestWait;
  }
}

/**
 * The hero's entrance is plain CSS with a built-in wait, because browsers start
 * the clock before the first paint and it would otherwise play unseen. This ends
 * the wait early, once the page is on screen and frames are arriving smoothly.
 */
export function HeroEntrance() {
  useEffect(() => {
    let previousFrame = 0;
    let smoothFrames = 0;

    const waitForSmoothFrames = (time: number) => {
      smoothFrames = time - previousFrame < SMOOTH_FRAME_MS ? smoothFrames + 1 : 0;
      previousFrame = time;
      if (smoothFrames >= SMOOTH_FRAMES_NEEDED) skipTheWait();
      else frame = requestAnimationFrame(waitForSmoothFrames);
    };

    let frame = requestAnimationFrame(waitForSmoothFrames);
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}
