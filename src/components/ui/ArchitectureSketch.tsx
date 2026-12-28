import type { Diagram } from "@/content/projects";
import { cssVars } from "@/lib/css-vars";

/** A hand-drawn diagram whose lines draw themselves, with dots moving along the arrows. */
export function ArchitectureSketch({ diagram }: { diagram: Diagram }) {
  return (
    <svg className="sketch pen" viewBox="0 0 360 170" role="img" aria-label={diagram.label}>
      {diagram.boxes.map((box) => (
        <g key={box.label}>
          <path pathLength={1} d={box.path} />
          <text x={box.x} y={box.y}>
            {box.label}
          </text>
        </g>
      ))}
      {diagram.links.map((link) => (
        <g key={link.route}>
          <path pathLength={1} style={cssVars({ "--delay": "0.9s" })} d={link.arrow} />
          <circle className="sketch-packet" r={5}>
            <animateMotion dur={`${link.seconds}s`} repeatCount="indefinite" path={link.route} />
          </circle>
        </g>
      ))}
      {diagram.notes.map((note) => (
        <text key={note.label} className="sketch-note" x={note.x} y={note.y}>
          {note.label}
        </text>
      ))}
    </svg>
  );
}
