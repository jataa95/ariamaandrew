"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { details, works } from "@/works";
import { createPainter } from "./painter";
import Picture from "./Picture";
import { Open } from "./Viewer";

const first = works.findIndex((w) => w.slug === "united-in-spirit");
const after = (n: number) => (n + 1) % works.length;

export default function Hero() {
  const [i, setI] = useState(first);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [away, setAway] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const painter = useRef<ReturnType<typeof createPainter> | null>(null);
  const at = useRef(first);
  const w = works[i];

  const show = useCallback((n: number) => {
    if (n === at.current) return;
    at.current = n;
    setI(n);
    painter.current
      ?.sweep(works[n])
      .then(() => (at.current === n ? painter.current?.ready(works[after(n)]) : undefined))
      .catch(() => setLive(false)); // the plain picture underneath takes over
  }, []);

  // Without the canvas (reduced motion, no script, a failed image) the hero is a plain picture that swaps.
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let resize: ResizeObserver | undefined;
    let timer = 0;
    const stop = () => {
      resize?.disconnect();
      clearTimeout(timer);
      painter.current?.stop();
      painter.current = null;
      setLive(false);
    };
    const start = () => {
      stop();
      if (calm.matches) return;
      const p = createPainter(canvas.current!, art.current!, () => show(after(at.current)));
      painter.current = p;
      let size = "";
      const draw = () => {
        size = p.size();
        p.set(works[at.current])
          .then(() => {
            if (painter.current !== p) return;
            setLive(true);
            return p.ready(works[after(at.current)]);
          })
          .catch(() => setLive(false));
      };
      resize = new ResizeObserver(() => {
        clearTimeout(timer);
        if (p.size() !== size) timer = window.setTimeout(draw, size ? 180 : 0);
      });
      resize.observe(canvas.current!);
    };
    start();
    calm.addEventListener("change", start);
    const view = new IntersectionObserver(([e]) => setAway(!e.isIntersecting), { threshold: 0.25 });
    view.observe(hero.current!);
    return () => {
      calm.removeEventListener("change", start);
      view.disconnect();
      stop();
    };
  }, [show]);

  return (
    <header
      ref={hero}
      className={`hero ${live ? "is-live" : ""} ${paused || away ? "is-paused" : ""}`}
      id="top"
      style={{ "--ground": w.ground } as React.CSSProperties}
      onPointerMove={(e) => {
        const box = canvas.current!.getBoundingClientRect();
        painter.current?.brush(e.clientX - box.left, e.clientY - box.top);
      }}
      onPointerLeave={() => painter.current?.lift()}
      onPointerCancel={() => painter.current?.lift()}
      onPointerUp={(e) => e.pointerType !== "mouse" && painter.current?.lift()}
    >
      <div ref={art} className="hero-art">
        <Picture key={w.slug} view={w.views[0]} eager style={{ objectPosition: `${w.focus ?? 50}% 20%` }} />
      </div>
      <canvas ref={canvas} aria-hidden="true" />
      <Open slug={w.slug} label={`See all of ${w.title}`} className="hero-open">{null}</Open>

      <div className="hero-text">
        <h1>
          <span>Okeoghene</span> <span>Ariama</span>
        </h1>
        <p className="lead">“Expression of brush, acrylic, and passion.”</p>
        <p className="hero-about">Figure paintings from Lagos, Nigeria. People with dark skin and lit eyes, sitting still against loud colour.</p>
        <div className="row">
          <a className="paint" href="#collection">See the collection</a>
          <a className="stroke-link" href="#enquire">Enquire</a>
        </div>
      </div>

      <div className="hero-pick">
        <p>
          <b>{w.title}</b>
          <span>{details(w)}</span>
        </p>
        <ul>
          {works.map((x, n) => (
            <li key={x.slug}>
              <button aria-label={`Show ${x.title}`} aria-pressed={n === i} onClick={() => show(n)}>
                <Picture view={{ src: `/works/${x.slug}-face.webp`, w: 480, h: 600, alt: "" }} eager />
                {n === i && live && <i className="hold" onAnimationEnd={() => show(after(n))} />}
              </button>
            </li>
          ))}
        </ul>
        {live && (
          <div className="hero-hint">
            <span>Brush over the screen to paint in the next one.</span>
            <button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
          </div>
        )}
      </div>
    </header>
  );
}
