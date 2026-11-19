"use client";

import { useEffect, useState } from "react";

const links = [
  ["Work", "#work"],
  ["Capabilities", "#capabilities"],
  ["Studio", "#studio"],
  ["Contact", "#contact"],
] as const;

export function StudioNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="studio-nav">
      <a className="studio-mark" href="#top" aria-label="UR Studio, home">
        <span>UR</span><small>Studio</small>
      </a>
      <button className="studio-menu" type="button" aria-expanded={open} aria-controls="studio-navigation" onClick={() => setOpen((value) => !value)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="studio-navigation" className={open ? "studio-links is-open" : "studio-links"} aria-label="Primary navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
