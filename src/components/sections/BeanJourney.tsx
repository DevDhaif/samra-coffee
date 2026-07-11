"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bean from "@/components/art/Bean";
import { scenes } from "@/components/art/JourneyScenes";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const tint: Record<string, string> = {
  farm: "var(--color-paper)",
  drying: "color-mix(in srgb, var(--color-sky) 32%, var(--color-paper))",
  roast: "var(--color-paper-warm)",
  pour: "color-mix(in srgb, var(--color-leaf) 22%, var(--color-paper))",
};

export default function BeanJourney() {
  const t = useTranslations("journey");
  const scope = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const beanRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const pin = pinRef.current!;
      const track = trackRef.current!;
      const panels = gsap.utils.toArray<HTMLElement>(".journey-panel");

      const dir =
        getComputedStyle(document.documentElement).direction === "rtl"
          ? -1
          : 1;

      const prime = () => {
        panels.forEach((p) => {
          p.querySelectorAll<SVGGeometryElement>(".j-draw").forEach((el) => {
            const len = el.getTotalLength();
            gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          });
          gsap.set(p.querySelectorAll(".j-fill"), { opacity: 0 });
        });
      };

      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
            reduce: boolean;
          };

          if (reduce) return;

          prime();

          if (desktop) {

            pin.classList.add("is-horizontal");
            track.classList.add("is-horizontal");

            const distance = () => track.scrollWidth - pin.clientWidth;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => "+=" + distance(),
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            const span = panels.length - 1;

            tl.to(track, { x: () => -distance() * dir, duration: span, ease: "none" }, 0);

            tl.to(
              beanRef.current,
              { x: () => (pin.clientWidth - 90) * dir, duration: span, ease: "none" },
              0,
            );

            panels.forEach((p, i) => {
              const draws = p.querySelectorAll(".j-draw");
              const fills = p.querySelectorAll(".j-fill");
              if (i === 0) {

                tl.to(
                  draws,
                  { strokeDashoffset: 0, duration: 0.22, ease: "none", stagger: { amount: 0.1 } },
                  0,
                );
                tl.to(fills, { opacity: 1, duration: 0.22, ease: "power1.out" }, 0.06);
              } else {

                const start = i - 0.6;
                tl.to(
                  draws,
                  { strokeDashoffset: 0, duration: 0.4, ease: "none", stagger: { amount: 0.2 } },
                  start,
                );
                tl.to(fills, { opacity: 1, duration: 0.35, ease: "power1.out" }, start + 0.15);
              }
            });
          } else {

            panels.forEach((p) => {
              const tl = gsap.timeline({
                scrollTrigger: { trigger: p, start: "top 72%" },
              });
              tl.to(p.querySelectorAll(".j-draw"), {
                strokeDashoffset: 0,
                duration: 1,
                ease: "power1.out",
                stagger: 0.03,
              }).to(
                p.querySelectorAll(".j-fill"),
                { opacity: 1, duration: 0.5 },
                0.3,
              );
            });
          }

          return () => {
            pin.classList.remove("is-horizontal");
            track.classList.remove("is-horizontal");
          };
        },
      );
    },
    { scope },
  );

  return (
    <section ref={scope} id="journey" className="bg-paper">

      <div className="mx-auto max-w-3xl px-5 pt-20 text-center md:pt-28">
        <p className="font-hand text-2xl text-terracotta">{t("eyebrow")}</p>
        <h2 className="font-display text-h2 text-espresso">{t("title")}</h2>
        <p className="mx-auto mt-3 max-w-md text-espresso/70">{t("subhead")}</p>
      </div>

      <div
        ref={pinRef}
        className="journey-pin relative mt-10 overflow-hidden md:mt-16"
      >

        <span className="pointer-events-none absolute top-5 z-20 font-display text-lg text-espresso/40 [inset-inline-start:1.5rem]">
          {t("cornerLabel")}
        </span>

        <div ref={trackRef} className="journey-track flex flex-col">
          {scenes.map((s, i) => {
            const Scene = s.Scene;
            return (
              <div
                key={s.key}
                data-index={i}
                className="journey-panel flex min-h-[85vh] w-full shrink-0 items-center justify-center px-6"
                style={{ background: tint[s.key] }}
              >
                <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-2">
                  <div className="order-2 text-center md:order-1 md:text-start">
                    <span className="font-display text-6xl text-terracotta/30">
                      {t(`scenes.${s.key}.num`)}
                    </span>
                    <h3 className="font-display text-4xl text-espresso md:text-5xl">
                      {t(`scenes.${s.key}.title`)}
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-espresso/75 md:mx-0">
                      {t(`scenes.${s.key}.caption`)}
                    </p>
                  </div>
                  <div className="order-1 mx-auto w-full max-w-xs md:order-2 md:max-w-sm">
                    <Scene className="h-auto w-full" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="journey-walker pointer-events-none absolute inset-x-6 bottom-[38px] border-t-2 border-dashed border-espresso/25" />
        <div
          ref={beanRef}
          className="journey-walker absolute bottom-5 z-20 [inset-inline-start:1.5rem]"
        >
          <span
            className="block text-terracotta"
            style={{ animation: "bob 0.9s ease-in-out infinite" }}
          >
            <Bean face className="h-12 w-12" />
          </span>
        </div>
      </div>
    </section>
  );
}
