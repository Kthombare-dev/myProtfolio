import type { ComponentProps } from "react";

/** Opens in a new tab without giving the other page access to this one. */
export function ExternalLink(props: ComponentProps<"a">) {
  return <a target="_blank" rel="noopener" {...props} />;
}
