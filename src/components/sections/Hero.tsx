"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Bean from "@/components/art/Bean";
import BlobPhoto from "@/components/BlobPhoto";
import { FreshBurst } from "@/components/art/Stickers";

gsap.registerPlugin(useGSAP);

const beans = [
  { top: "12%", inset: "6%", size: 68, tint: "text-terracotta", rot: -14, delay: "0s" },
  { top: "26%", inset: "82%", size: 52, tint: "text-leaf", rot: 10, delay: "1.2s" },
  { top: "62%", inset: "12%", size: 44, tint: "text-sun", rot: 22, delay: "0.6s" },
  { top: "72%", inset: "70%", size: 80, tint: "text-espresso", rot: -8, delay: "2s" },
  { top: "44%", inset: "48%", size: 36, tint: "text-terracotta", rot: 16, delay: "1.8s" },
  { top: "8%", inset: "60%", size: 40, tint: "text-leaf", rot: -20, delay: "0.9s" },
];

function Words({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="hero-word me-[0.25em] inline-block">
          {w}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const t = useTranslations("hero");
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });
      tl.from(".hero-word", {
        opacity: 0,
        scale: 0.7,
        y: 16,
        rotate: () => gsap.utils.random(-4, 4),
        duration: 0.55,
        stagger: 0.09,
      })
        .from(
          ".bean-wrap",
          { opacity: 0, y: -90, scale: 0.4, duration: 0.7, stagger: 0.08 },
          "-=0.4",
        )
        .from(
          ".hero-fade",
          { opacity: 0, y: 20, duration: 0.5, stagger: 0.12, ease: "power2.out" },
          "-=0.3",
        );
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      className="relative overflow-hidden px-5 pb-16 pt-10 md:pb-24 md:pt-16"
    >

      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        {beans.map((b, i) => (
          <div
            key={i}
            className="bean-wrap absolute"
            style={{ top: b.top, insetInlineStart: b.inset }}
          >
            <div
              className={b.tint}
              style={{
                width: b.size,
                height: b.size,
                ["--bean-rot" as string]: `${b.rot}deg`,
                animation: `drift ${6 + (i % 4)}s ease-in-out ${b.delay} infinite`,
                opacity: 0.85,
              }}
            >
              <Bean className="h-full w-full" />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-8">

        <div>
          <p className="hero-fade mb-4 font-hand text-2xl text-terracotta">
            {t("eyebrow")}
          </p>

          <h1 className="font-display text-display text-espresso">
            <Words text={t("line1")} className="block" />
            <Words text={t("line2")} className="block text-terracotta" />
          </h1>

          <p className="hero-fade mt-6 max-w-md text-espresso/80">
            {t("subhead")}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <a href="#shop" className="btn btn-terracotta">
              {t("ctaPrimary")}
            </a>
            <a
              href="#journey"
              className="btn"
              style={{ background: "var(--color-paper)" }}
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>

        <div className="hero-fade relative mx-auto w-full max-w-md">
          <BlobPhoto
            src="/images/hero-pour.jpg"
            alt={t("photoAlt")}
            blob="blob-2"
            rotate={-3}
            caption={t("photoCaption")}
            className="aspect-[4/5] w-full"
            sizes="(max-width: 768px) 90vw, 40vw"
          />
          <FreshBurst className="absolute -bottom-6 h-24 w-24 -rotate-12 [inset-inline-start:-1.5rem]" />
        </div>
      </div>
    </section>
  );
}
