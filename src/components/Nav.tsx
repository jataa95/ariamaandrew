"use client";

import { useEffect, useRef, useState } from "react";
import Line from "./Line";

const links = [
  ["collection", "Collection"],
  ["close", "Up close"],
  ["line", "The line"],
  ["studio", "Studio"],
  ["index", "Index"],
];

export default function Nav() {
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [away, setAway] = useState(false);
  const [here, setHere] = useState("");

  // Clear over the hero; after that it steps aside going down and returns going up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > innerHeight * 0.6);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > innerHeight * 0.6 && !nav.current?.querySelector(":focus-visible"));
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: "-45% 0px -54%" },
    );
    document.querySelectorAll("#top, main > section").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const wide = matchMedia("(min-width: 1180px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [open]);

  return (
    <nav
      ref={nav}
      className={`${open ? "is-open" : ""} ${solid ? "is-solid" : ""} ${away && !open ? "is-away" : ""}`}
      aria-label="Main"
      onFocus={() => setAway(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <a className="mark" href="#top" aria-label="Okeoghene Ariama, back to top" onClick={() => setOpen(false)}>
        <Line />
        <span>Okeoghene Ariama</span>
      </a>
      <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <div id="links" onClick={() => setOpen(false)}>
        {links.map(([id, name]) => (
          <a key={id} href={`#${id}`} aria-current={here === id ? "location" : undefined}>
            {name}
            <Line />
          </a>
        ))}
        <a className="paint small-paint" href="#enquire">Enquire</a>
      </div>
    </nav>
  );
}
