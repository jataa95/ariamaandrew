"use client";

import { useRef, useState } from "react";
import { works } from "@/works";
import Picture from "./Picture";

const pick = (slug: string, n: number, name: string) => ({ name, view: works.find((w) => w.slug === slug)!.views[n] });
const surfaces = [
  pick("united-in-spirit", 1, "Sheer cape, green dots"),
  pick("faith", 1, "Red scarf, gold hoop"),
  pick("letter-to-myself", 2, "Lamplight on cloth"),
  pick("eseoghene", 2, "Rosary and tulips"),
  pick("vine", 3, "Three red roses"),
];
const zoom = 2.2;

export default function UpClose() {
  const [i, setI] = useState(0);
  const lens = useRef<HTMLDivElement>(null);
  const { view, name } = surfaces[i];

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const l = lens.current!;
    const r = l.offsetWidth / 2;
    const x = Math.min(Math.max(e.clientX - box.left, 0), box.width);
    const y = Math.min(Math.max(e.clientY - box.top, 0), box.height);
    l.style.opacity = "1";
    l.style.transform = `translate(${x - r}px, ${y - r}px)`;
    l.style.backgroundSize = `${box.width * zoom}px ${box.height * zoom}px`;
    l.style.backgroundPosition = `${r - x * zoom}px ${r - y * zoom}px`;
  };
  const hide = () => {
    lens.current!.style.opacity = "0";
  };

  return (
    <div className="close-grid">
      <div className="glass" onPointerDown={move} onPointerMove={move} onPointerLeave={hide} onPointerCancel={hide}>
        <Picture key={view.src} view={view} />
        <div ref={lens} className="lens" style={{ backgroundImage: `url(${view.src})` }} aria-hidden="true" />
      </div>
      <div className="close-side">
        <h2 id="close-title">Up close, the paint does the talking</h2>
        <p>Move over the painting, or press and drag on a phone, to bring the brushwork closer.</p>
        <ul>
          {surfaces.map((s, n) => (
            <li key={s.name}>
              <button aria-pressed={n === i} onClick={() => setI(n)}>
                <Picture view={s.view} alt="" />
                <span>{s.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sr-only" aria-live="polite">Showing: {name}</p>
      </div>
    </div>
  );
}
