import { useTranslations } from "next-intl";
import { Sun } from "@/components/art/Stickers";

export default function Subscription() {
  const t = useTranslations("subscription");
  return (
    <section id="subscribe" className="px-5 py-16 md:py-24">
      <div
        data-reveal
        className="relative mx-auto max-w-5xl rounded-[var(--radius-cup)] border-chunky bg-leaf px-6 py-14 text-center shadow-hard-lg md:px-12 md:py-20"
      >
        <p className="font-hand text-2xl text-sun">{t("eyebrow")}</p>
        <h2 className="mx-auto mt-2 max-w-2xl font-display text-h2 text-cream">
          {t("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-cream/80">{t("body")}</p>

        <button type="button" className="btn peer mt-8">
          {t("cta")}
        </button>
        <Sun className="pointer-events-none absolute -top-16 size-32 rotate-6 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] [inset-inline-end:-1.5rem] peer-hover:rotate-[26deg]" />
      </div>
    </section>
  );
}
