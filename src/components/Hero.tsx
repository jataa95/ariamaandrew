"use client";

import { useState } from "react";
import { details, works, type Work } from "@/works";
import Picture from "./Picture";
import { Open } from "./Viewer";

const first = works.findIndex((w) => w.slug === "united-in-spirit");
const at = (w: Work) => ({ objectPosition: `${w.focus ?? 50}% 50%` });

export default function Hero() {
  const [i, setI] = useState(first);
  const [last, setLast] = useState(first);
  const w = works[i];

  const show = (n: number) => {
    if (n === i) return;
    setLast(i);
    setI(n);
  };

  return (
    <header className="hero" id="top" style={{ "--glow": w.glow } as React.CSSProperties}>
      <Open slug={w.slug} label={`See all of ${w.title}`} className="hero-art">
        {last !== i && <Picture key={`under-${works[last].slug}`} view={works[last].views[0]} alt="" eager style={at(works[last])} />}
        <Picture key={w.slug} view={w.views[0]} eager style={at(w)} className={last !== i ? "paint-in" : ""} />
      </Open>

      <div className="hero-text">
        <h1>Okeoghene Ariama</h1>
        <p className="lead">“Expression of brush, acrylic, and passion.”</p>
        <p className="hero-about">Figure paintings from Lagos, Nigeria. People with dark skin and lit eyes, sitting still against loud colour.</p>
        <div className="row">
          <a className="paint" href="#collection">See the collection</a>
          <a className="stroke-link" href="#enquire">Enquire</a>
        </div>
      </div>

      <div className="hero-pick">
        <p aria-live="polite">
          <b>{w.title}</b>
          <span>{details(w)}</span>
        </p>
        <ul>
          {works.map((x, n) => (
            <li key={x.slug}>
              <button aria-label={`Show ${x.title}`} aria-pressed={n === i} onClick={() => show(n)}>
                <Picture view={{ src: `/works/${x.slug}-face.webp`, w: 480, h: 600, alt: "" }} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
