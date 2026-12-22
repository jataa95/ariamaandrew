import type { View } from "@/works";

/** A plain <img>: the file in /public is what the browser gets, with no optimiser in between. */
export default function Picture({ view, alt = view.alt, eager = false }: { view: View; alt?: string; eager?: boolean }) {
  return (
    <img
      src={view.src}
      width={view.w}
      height={view.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
