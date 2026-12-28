import { Fragment } from "react";

/** Renders `**bold**`, and keeps short hyphenated words such as "real-time" on one line. */
export function RichText({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|[\w]+-[\w]+)/).map((part, index) => {
    if (part.startsWith("**")) return <b key={index}>{part.slice(2, -2)}</b>;
    if (/^\w+-\w+$/.test(part)) {
      return (
        <span key={index} className="nowrap">
          {part}
        </span>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}
