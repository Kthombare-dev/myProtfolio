const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Scrolls to a section and moves keyboard focus with it.
 * Returns false when the section is not on this page.
 */
export function scrollToSection(id: string, { instant = false } = {}) {
  const target = document.getElementById(id);
  if (!target) return false;
  target.scrollIntoView({ behavior: instant || prefersReducedMotion() ? "instant" : "smooth" });
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  return true;
}
