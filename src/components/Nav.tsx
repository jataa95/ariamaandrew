"use client";

import { useState } from "react";
import Line from "./Line";

const links = [
  ["#collection", "Collection"],
  ["#close", "Up close"],
  ["#line", "The line"],
  ["#studio", "Studio"],
  ["#index", "Index"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className={open ? "is-open" : ""} aria-label="Main" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <a className="mark" href="#top" onClick={() => setOpen(false)}>
        <Line />
        <span>Okeoghene Ariama</span>
      </a>
      <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <div id="links" onClick={() => setOpen(false)}>
        {links.map(([href, name]) => (
          <a key={href} href={href}>{name}</a>
        ))}
        <a className="pill" href="#enquire">Enquire</a>
      </div>
    </nav>
  );
}
