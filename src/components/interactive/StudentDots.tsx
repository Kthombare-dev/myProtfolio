"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#14233f", "#cc3f1a", "#5f9f7d", "#14233f", "#8dbb9f"];
/** How far below the screen the drawing starts being prepared. */
const PREPARE_MARGIN = "600px";
const LONGEST_FONT_WAIT_MS = 2000;
const POINTER_RADIUS = 80;
const FRICTION = 0.82;

type Dot = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  velocityX: number;
  velocityY: number;
  pull: number;
  color: string;
};

/** Finds `count` evenly spaced points inside the drawn number. */
function pointsInside(text: string, count: number, width: number, height: number, font: string) {
  if (width === 0 || height === 0) return { points: [], spacing: 0 };
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return { points: [], spacing: 0 };

  let size = height * 1.2;
  context.font = `700 ${size}px ${font}`;
  size *= Math.min(1, (width * 0.96) / context.measureText(text).width);
  context.font = `700 ${size}px ${font}`;
  context.textAlign = "center";
  const { actualBoundingBoxAscent: ascent, actualBoundingBoxDescent: descent } =
    context.measureText(text);
  context.fillText(text, width / 2, height / 2 + (ascent - descent) / 2);

  const pixels = context.getImageData(0, 0, width, height).data;
  const isInk = (x: number, y: number) => pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 128;
  let area = 0;
  for (let alpha = 3; alpha < pixels.length; alpha += 4) if (pixels[alpha] > 128) area++;
  if (area === 0) return { points: [], spacing: 0 };

  // Tighten a staggered grid until enough points land on the ink, then thin it out.
  let spacing = Math.sqrt(area / count);
  let points: [number, number][] = [];
  while (points.length < count) {
    points = [];
    let row = 0;
    for (let y = spacing / 2; y < height; y += spacing * 0.9, row++) {
      for (let x = ((row % 2) * spacing) / 2; x < width; x += spacing * 1.1) {
        if (isInk(x, y)) points.push([x, y]);
      }
    }
    spacing *= 0.99;
  }
  while (points.length > count) points.splice(Math.floor(Math.random() * points.length), 1);
  return { points, spacing };
}

/** The dots only need the site's font to match it, so a missing font is not a reason to stop. */
const waitForFont = (font: string) =>
  Promise.race([
    document.fonts.load(`700 100px ${font}`).catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, LONGEST_FONT_WAIT_MS)),
  ]);

/**
 * One dot per student. They gather into the number and scatter from the pointer.
 * The number is also plain text, which stays if the browser blocks canvas reading.
 */
export function StudentDots({ count }: { count: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const keepStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(canvas).fontFamily;
    let dots: Dot[] = [];
    let radius = 0;
    let width = 0;
    let height = 0;
    let builtForWidth = 0;
    let hasGathered = keepStill;
    let frame = 0;
    let pointer = { x: -999, y: -999 };
    let isUnmounted = false;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const dot of dots) {
        context.fillStyle = dot.color;
        context.beginPath();
        context.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const build = () => {
      const density = Math.min(devicePixelRatio, 2);
      builtForWidth = innerWidth;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * density;
      canvas.height = height * density;
      context.setTransform(density, 0, 0, density, 0, 0);

      const { points, spacing } = pointsInside(String(count), count, width, height, font);
      radius = spacing * 0.4;
      dots = points.map(([targetX, targetY], index) => ({
        targetX,
        targetY,
        x: hasGathered ? targetX : Math.random() * width,
        y: hasGathered ? targetY : Math.random() * height,
        velocityX: 0,
        velocityY: 0,
        pull: Math.random() * 0.03 + 0.02,
        color: COLORS[Math.random() < 0.45 ? 0 : 1 + (index % 4)],
      }));
      draw();
      canvas.parentElement?.toggleAttribute("data-drawn", dots.length > 0);
    };

    const animate = () => {
      for (const dot of dots) {
        if (hasGathered) {
          dot.velocityX += (dot.targetX - dot.x) * dot.pull;
          dot.velocityY += (dot.targetY - dot.y) * dot.pull;
        }
        const awayX = dot.x - pointer.x;
        const awayY = dot.y - pointer.y;
        const distance = Math.hypot(awayX, awayY);
        if (distance > 0 && distance < POINTER_RADIUS) {
          const push = ((1 - distance / POINTER_RADIUS) * 3) / distance;
          dot.velocityX += awayX * push;
          dot.velocityY += awayY * push;
        }
        dot.x += dot.velocityX *= FRICTION;
        dot.y += dot.velocityY *= FRICTION;
      }
      draw();
      const isMoving = dots.some((d) => Math.abs(d.velocityX) + Math.abs(d.velocityY) > 0.01);
      frame = isMoving ? requestAnimationFrame(animate) : 0;
    };
    const wake = () => {
      if (!frame && !keepStill) frame = requestAnimationFrame(animate);
    };
    const sleep = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const followPointer = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      wake();
    };
    const forgetPointer = () => {
      pointer = { x: -999, y: -999 };
      wake();
    };
    const rebuildOnWidthChange = () => {
      if (innerWidth !== builtForWidth) build();
    };

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio > 0.35) hasGathered = true;
        if (entry.isIntersecting) wake();
        else sleep();
      },
      { threshold: [0, 0.4] },
    );
    const approach = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        approach.disconnect();
        await waitForFont(font);
        if (isUnmounted) return;
        build();
        addEventListener("resize", rebuildOnWidthChange);
        if (!keepStill) visibility.observe(canvas);
      },
      { rootMargin: PREPARE_MARGIN },
    );
    approach.observe(canvas);
    canvas.addEventListener("pointermove", followPointer);
    canvas.addEventListener("pointerleave", forgetPointer);

    return () => {
      isUnmounted = true;
      sleep();
      approach.disconnect();
      visibility.disconnect();
      canvas.removeEventListener("pointermove", followPointer);
      canvas.removeEventListener("pointerleave", forgetPointer);
      removeEventListener("resize", rebuildOnWidthChange);
    };
  }, [count]);

  return (
    <div className="student-dots">
      <span aria-hidden="true">{count}</span>
      <canvas ref={ref} role="img" aria-label={String(count)} />
    </div>
  );
}
