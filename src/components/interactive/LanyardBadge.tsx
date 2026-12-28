"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { leadership } from "@/content/leadership";

const REST_ANGLE = 2;
const MAX_PULL = 24;
/** Fixed time steps, so the swing looks the same on 60 Hz and 144 Hz screens. */
const STEP_MS = 1000 / 60;
const SPRING = 0.012;
const DAMPING = 0.93;

const clampPull = (angle: number) => Math.max(-MAX_PULL, Math.min(MAX_PULL, angle));

/** Hangs still until someone pulls it, then swings back to rest. */
export function LanyardBadge() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const badge = ref.current;
    if (!badge || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let angle = REST_ANGLE;
    let velocity = 0;
    let isHeld = false;
    let frame = 0;
    let previousTime = 0;
    let unspentTime = 0;

    const render = () => badge.style.setProperty("--angle", `${angle.toFixed(2)}deg`);

    const swing = (time: number) => {
      unspentTime += Math.min(50, time - previousTime);
      previousTime = time;
      for (; unspentTime >= STEP_MS; unspentTime -= STEP_MS) {
        if (isHeld) continue;
        velocity = (velocity - (angle - REST_ANGLE) * SPRING) * DAMPING;
        angle += velocity;
      }
      const hasSettled = Math.abs(angle - REST_ANGLE) < 0.05 && Math.abs(velocity) < 0.01;
      if (!isHeld && hasSettled) {
        angle = REST_ANGLE;
        frame = 0;
      } else {
        frame = requestAnimationFrame(swing);
      }
      render();
    };

    const startSwinging = () => {
      if (frame) return;
      previousTime = performance.now();
      unspentTime = 0;
      frame = requestAnimationFrame(swing);
    };

    const grab = (event: PointerEvent) => {
      isHeld = true;
      velocity = 0;
      badge.setPointerCapture(event.pointerId);
      startSwinging();
    };

    const pull = (event: PointerEvent) => {
      const hero = badge.offsetParent?.getBoundingClientRect();
      if (!isHeld || !hero) return;
      const pivotX = hero.left + badge.offsetLeft + badge.offsetWidth / 2;
      const pivotY = hero.top + badge.offsetTop;
      const radians = Math.atan2(event.clientX - pivotX, Math.max(60, event.clientY - pivotY));
      angle = clampPull((-radians * 180) / Math.PI);
    };

    const release = () => {
      isHeld = false;
    };

    badge.addEventListener("pointerdown", grab);
    badge.addEventListener("pointermove", pull);
    badge.addEventListener("pointerup", release);
    badge.addEventListener("pointercancel", release);

    return () => {
      cancelAnimationFrame(frame);
      badge.removeEventListener("pointerdown", grab);
      badge.removeEventListener("pointermove", pull);
      badge.removeEventListener("pointerup", release);
      badge.removeEventListener("pointercancel", release);
    };
  }, []);

  const { title, chapter, years } = leadership.badge;
  return (
    <div className="badge" ref={ref}>
      <div className="badge-ribbon" />
      <div className="badge-clip" />
      <div className="badge-card">
        <Image src="/images/profile/gdg-logo.webp" alt="" width={225} height={225} sizes="64px" />
        <b>{title}</b>
        {chapter}
        <span className="badge-dates">{years}</span>
      </div>
    </div>
  );
}
