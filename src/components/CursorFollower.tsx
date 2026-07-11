"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const el = dotRef.current;
    if (!fine || reduced || !el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    let shown = false;
    function onMove(e: MouseEvent) {
      if (!shown) {
        shown = true;
        gsap.set(el, { autoAlpha: 1 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    }
    function onOver(e: MouseEvent) {
      const t = e.target as HTMLElement;
      setActive(!!t.closest("a, button, [data-cursor]"));
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className="cursor-follower pointer-events-none fixed left-0 top-0 z-[70] -translate-x-1/2 -translate-y-1/2 opacity-0"
      style={{ willChange: "transform" }}
    >
      <div
        className="grid place-items-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          width: active ? 44 : 14,
          height: active ? 44 : 14,
          backgroundColor: active
            ? "var(--color-terracotta)"
            : "var(--color-espresso)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width={20}
          height={20}
          className="transition-opacity duration-200"
          style={{ opacity: active ? 1 : 0 }}
          fill="none"
          stroke="var(--color-cream)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
          <path d="M17 9h2.5a2.5 2.5 0 0 1 0 5H17" />
          <path d="M8 3c0 1-1 1.5-1 2.5M12 3c0 1-1 1.5-1 2.5" />
        </svg>
      </div>
    </div>
  );
}
