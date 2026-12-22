import type { CSSProperties } from "react";
import type { View } from "@/works";

type Props = { view: View; alt?: string; eager?: boolean; className?: string; style?: CSSProperties };

/** A plain <img>: the file in /public is what the browser gets, with no optimiser in between. */
export default function Picture({ view, alt = view.alt, eager = false, className, style }: Props) {
  return (
    <img
      src={view.src}
      width={view.w}
      height={view.h}
      alt={alt}
      className={className || undefined}
      style={style}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
