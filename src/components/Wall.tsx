"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { details, works } from "@/works";
import { Open } from "./Viewer";

/**
 * The paintings hang in one row and the room takes the colour of whichever is nearest the middle.
 * Wide screens: the section pins and page scroll moves the row. Otherwise: an ordinary swipeable row.
 */
export default function Wall() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const room = works[active];

  useEffect(() => {
    const s = section.current!;
    const t = track.current!;
    const wide = matchMedia("(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let travel = 0;

    const update = () => {
      frame = 0;
      if (wide.matches) {
        const x = Math.min(Math.max(-s.getBoundingClientRect().top, 0), travel);
        t.style.transform = `translate3d(${-x}px,0,0)`;
      }
      const middle = innerWidth / 2;
      let best = 0;
      let least = Infinity;
      [...t.children].forEach((li, i) => {
        const r = li.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - middle);
        if (d < least) [best, least] = [i, d];
      });
      setActive(best);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    const measure = () => {
      s.classList.toggle("pinned", wide.matches);
      t.style.transform = "";
      // The row stops with the last painting in the middle.
      const last = t.lastElementChild as HTMLElement;
      travel = last.offsetLeft + last.offsetWidth / 2 - innerWidth / 2;
      s.style.height = wide.matches ? `${travel + innerHeight}px` : "";
      queue();
    };
    // Tabbing to a painting that is off screen brings it to the middle.
    const focus = (e: FocusEvent) => {
      const li = (e.target as HTMLElement).closest("li");
      if (!li || !wide.matches || !(e.target as HTMLElement).matches(":focus-visible")) return;
      t.parentElement!.scrollLeft = 0;
      scrollTo({ top: s.offsetTop + li.offsetLeft + li.offsetWidth / 2 - innerWidth / 2, behavior: "instant" });
    };

    measure();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", measure);
    t.addEventListener("scroll", queue, { passive: true });
    t.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", measure);
      t.removeEventListener("scroll", queue);
      t.removeEventListener("focusin", focus);
    };
  }, []);

  return (
    <section
      id="works"
      ref={section}
      className={`wall ${room.pale ? "pale" : ""}`}
      style={{ backgroundColor: room.wall }}
      aria-labelledby="works-title"
    >
      <div className="wall-room">
        <h2 id="works-title" className="sr-only">Works</h2>
        <ol ref={track} className="wall-track">
          {works.map((w, i) => (
            <li key={w.slug} style={{ "--ratio": w.views[0].w / w.views[0].h } as React.CSSProperties}>
              <Open slug={w.slug} label={`Look closer at ${w.title}`}>
                <Image
                  src={w.views[0].src}
                  width={w.views[0].w}
                  height={w.views[0].h}
                  alt={w.views[0].alt}
                  loading={i < 3 ? "eager" : "lazy"}
                />
              </Open>
              <div className="label">
                <h3>{w.title}</h3>
                <p>{details(w)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
