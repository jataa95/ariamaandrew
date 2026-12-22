"use client";

import { useState } from "react";
import { details, works } from "@/works";
import Picture from "./Picture";
import { Open } from "./Viewer";

export default function Hero() {
  const [i, setI] = useState(0);
  const w = works[i];
  const step = (n: number) => setI((i + n + works.length) % works.length);

  return (
    <header className="hero" id="top" style={{ "--glow": w.glow } as React.CSSProperties}>
      <div className="hero-text">
        <h1>Okeoghene Ariama</h1>
        <p className="lead">“Expression of brush, acrylic, and passion.”</p>
        <p>Figure paintings from Lagos, Nigeria. People with dark skin and lit eyes, sitting still against loud colour.</p>
        <div className="row">
          <a className="pill solid" href="#collection">See the collection</a>
          <a href="#enquire">Enquire</a>
        </div>
      </div>
      <div className="hero-wall">
        <Open slug={w.slug} label={`Look closer at ${w.title}`} className="frame">
          <Picture key={w.slug} view={w.views[0]} eager />
        </Open>
        <div className="card">
          <div aria-live="polite">
            <p className="small">On the wall</p>
            <h2>{w.title}</h2>
            <p className="small">{details(w)}</p>
          </div>
          <div className="card-steps">
            <button aria-label="Previous painting" onClick={() => step(-1)}>←</button>
            <button aria-label="Next painting" onClick={() => step(1)}>→</button>
          </div>
        </div>
      </div>
    </header>
  );
}
