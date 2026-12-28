import type { CSSProperties } from "react";

/** React's style type has no room for custom properties, so this adds them. */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;
