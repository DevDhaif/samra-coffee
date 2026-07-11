import { useTranslations } from "next-intl";

export default function Stockists() {
  const t = useTranslations("stockists");
  const cafes = t.raw("cafes") as string[];

  return (
    <section className="border-y-2 border-espresso bg-paper px-5 py-14">
      <div className="mx-auto max-w-6xl text-center">
        <p data-reveal className="mb-8 font-hand text-2xl text-terracotta">
          {t("label")}
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-4">
          {cafes.map((c) => (
            <li
              key={c}
              data-reveal
              className="rounded-[var(--radius-cup)] border-chunky bg-paper px-6 py-3 font-display text-2xl text-espresso shadow-hard transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-2"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
