import type { CSSProperties } from "react";

export function Tape({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <i className={`tape ${className}`.trim()} style={style} aria-hidden="true" />;
}
