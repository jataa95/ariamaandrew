"use client";

import { useState } from "react";
import { instagram, works } from "@/works";
import { useViewer } from "./Viewer";

export default function Enquire() {
  const { chosen, choose } = useViewer();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<"" | "copied" | "manual">("");

  const text = [
    chosen ? `Hello, I'm writing about “${chosen}”.` : "Hello, I'm writing about your paintings.",
    message.trim(),
    name.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <form
      onChange={() => setSent("")}
      onSubmit={(e) => {
        e.preventDefault();
        const copy = navigator.clipboard?.writeText(text) ?? Promise.reject();
        copy.then(() => setSent("copied"), () => setSent("manual"));
        window.open(`https://ig.me/m/${instagram}`, "_blank", "noopener");
      }}
    >
      <label htmlFor="work">Which work?</label>
      <select id="work" value={chosen} onChange={(e) => choose(e.target.value)}>
        <option value="">No particular one</option>
        {works.map((w) => (
          <option key={w.slug}>{w.title}</option>
        ))}
      </select>
      <label htmlFor="name">Your name</label>
      <input id="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="message">Your message</label>
      <textarea id="message" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} />
      <button className="pill solid">Copy message and open Instagram</button>
      <div role="status">
        {sent === "copied" && <p>Message copied. Paste it into the Instagram chat to send it.</p>}
        {sent === "manual" && (
          <>
            <p>Your browser blocked copying. Select this and paste it into the Instagram chat:</p>
            <pre>{text}</pre>
          </>
        )}
      </div>
    </form>
  );
}
