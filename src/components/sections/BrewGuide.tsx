import { useTranslations } from "next-intl";
import Bean from "@/components/art/Bean";
import { V60 } from "@/components/art/Icons";

type Step = { n: string; title: string; body: string };

export default function BrewGuide() {
  const t = useTranslations("brew");
  const steps = t.raw("steps") as Step[];
  return (
    <section id="brew" className="px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

        <div
          data-reveal
          className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-[var(--radius-cup)] border-chunky bg-sky/40 shadow-hard"
        >

          <div className="absolute inset-x-0 top-10 mx-auto flex w-24 justify-between">
            {[0, 1, 2].map((i) => (
              <svg
                key={i}
                width="16"
                height="40"
                viewBox="0 0 16 40"
                fill="none"
                aria-hidden
                style={{
                  animation: `steam-rise 3s ease-in-out ${i * 0.5}s infinite`,
                }}
              >
                <path
                  d="M8 40c-6-6 6-10 0-16s6-10 0-16"
                  stroke="var(--color-espresso)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />
              </svg>
            ))}
          </div>
          <V60 className="h-40 w-40 text-espresso" />
        </div>

        <div data-reveal>
          <p className="font-hand text-2xl text-terracotta">{t("eyebrow")}</p>
          <h2 className="mb-6 font-display text-h2 text-espresso">
            {t("title")}
          </h2>

          <div className="border-t-2 border-espresso">
            {steps.map((s, i) => (
              <details key={s.n} className="brew-step group" open={i === 0}>
                <summary className="flex items-center gap-4 py-4">
                  <span className="text-terracotta">
                    <Bean className="bean-marker h-6 w-6" />
                  </span>
                  <span className="font-display text-lg text-espresso/50">
                    {s.n}
                  </span>
                  <span className="font-display text-2xl text-espresso">
                    {s.title}
                  </span>
                </summary>
                <p className="pb-5 ps-14 text-espresso/75">{s.body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
