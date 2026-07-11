"use client";

import { useEffect, useState } from "react";

type Link = { href: string; label: string };

export default function MobileNav({
  links,
  cta,
}: {
  links: Link[];
  cta: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-[var(--radius-cup)] border-chunky bg-paper shadow-hard"
      >
        <span className="relative block h-4 w-6">
          <span
            className="absolute inset-x-0 top-0 h-0.5 rounded bg-espresso transition-transform duration-300"
            style={open ? { transform: "translateY(7px) rotate(45deg)" } : undefined}
          />
          <span
            className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded bg-espresso transition-opacity duration-200"
            style={open ? { opacity: 0 } : undefined}
          />
          <span
            className="absolute inset-x-0 bottom-0 h-0.5 rounded bg-espresso transition-transform duration-300"
            style={open ? { transform: "translateY(-7px) rotate(-45deg)" } : undefined}
          />
        </span>
      </button>

      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-espresso/20 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-3 top-[calc(100%+0.5rem)] z-50 rounded-[var(--radius-cup)] border-chunky bg-paper p-4 shadow-hard-lg transition-all duration-300 ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-[12px] px-3 py-3 text-xl font-bold text-espresso transition-colors hover:bg-sun/40"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#shop"
          onClick={() => setOpen(false)}
          className="btn btn-terracotta mt-3 w-full justify-center"
        >
          {cta}
        </a>
      </nav>
    </div>
  );
}
