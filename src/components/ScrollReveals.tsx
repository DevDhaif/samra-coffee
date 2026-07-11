"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ScrollReveals() {
  useGSAP(() => {
    if (!document.documentElement.classList.contains("js-reveal")) return;

    const triggers = ScrollTrigger.batch("[data-reveal]", {
      start: "top 86%",
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.4)",
          stagger: 0.09,
          overwrite: true,
        }),
    });

    return () => triggers.forEach((t) => t.kill());
  });

  return null;
}
