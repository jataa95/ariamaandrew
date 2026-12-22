"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { details, works } from "@/works";

type Ctx = {
  open: (slug: string) => void;
  chosen: string;
  choose: (title: string) => void;
};
const Context = createContext<Ctx | null>(null);

export function useViewer() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useViewer needs ViewerProvider");
  return ctx;
}

export function ViewerProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<{ work: number; view: number } | null>(null);
  const [chosen, choose] = useState("");

  const isOpen = at !== null;
  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
  }, [isOpen]);

  useEffect(() => {
    dialog.current?.scrollTo(0, 0);
  }, [at]);

  const work = at && works[at.work];
  const go = (step: number) =>
    setAt((a) => a && { work: (a.work + step + works.length) % works.length, view: 0 });

  return (
    <Context.Provider
      value={{ open: (slug) => setAt({ work: works.findIndex((w) => w.slug === slug), view: 0 }), chosen, choose }}
    >
      {children}
      <dialog
        ref={dialog}
        className={`viewer ${work?.pale ? "pale" : ""}`}
        style={work ? { background: work.wall } : undefined}
        aria-label={work ? work.title : undefined}
        onClose={() => setAt(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        {at && work && (
          <>
            <button className="viewer-close" onClick={() => dialog.current?.close()}>Close</button>
            <div className="viewer-stage">
              <Image
                key={work.views[at.view].src}
                src={work.views[at.view].src}
                width={work.views[at.view].w}
                height={work.views[at.view].h}
                alt={work.views[at.view].alt}
              />
            </div>
            <div className="viewer-side">
              <div className="viewer-text" aria-live="polite">
                <h2>{work.title}</h2>
                <p>{details(work)}</p>
                {work.note && <blockquote>{work.note}</blockquote>}
              </div>
              <div className="thumbs">
                {work.views.map((v, i) => (
                  <button
                    key={v.src}
                    aria-label={`View ${i + 1} of ${work.views.length}`}
                    aria-pressed={i === at.view}
                    onClick={() => setAt({ ...at, view: i })}
                  >
                    <Image src={v.src} width={v.w} height={v.h} alt="" />
                  </button>
                ))}
              </div>
              <div className="viewer-actions">
                <a
                  className="button"
                  href="#enquire"
                  onClick={() => {
                    choose(work.title);
                    dialog.current?.close();
                  }}
                >
                  Enquire about this work
                </a>
                <button className="text-button" onClick={() => go(-1)}>Previous</button>
                <button className="text-button" onClick={() => go(1)}>Next</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </Context.Provider>
  );
}

export function Open({ slug, label, className, children }: { slug: string; label: string; className?: string; children: ReactNode }) {
  const { open } = useViewer();
  return (
    <button type="button" className={`open ${className ?? ""}`} aria-label={label} onClick={() => open(slug)}>
      {children}
    </button>
  );
}
