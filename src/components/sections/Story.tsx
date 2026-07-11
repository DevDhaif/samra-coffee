import { useTranslations } from "next-intl";
import BlobPhoto from "@/components/BlobPhoto";
import Bean from "@/components/art/Bean";

const shots = [
  { key: "farmer", src: "/images/farmer-cherries.jpg", blob: "blob-1", rotate: -3, mt: "md:mt-10" },
  { key: "terraces", src: "/images/terraces.jpg", blob: "blob-3", rotate: 2, mt: "" },
  { key: "roasting", src: "/images/roasting-drum.jpg", blob: "blob-4", rotate: -2, mt: "md:mt-16" },
] as const;

export default function Story() {
  const t = useTranslations("story");

  return (
    <section id="story" className="relative overflow-hidden px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <header data-reveal className="mb-14 max-w-2xl">
          <p className="font-hand text-2xl text-terracotta">{t("eyebrow")}</p>
          <h2 className="font-display text-h2 text-espresso">{t("title")}</h2>
          <p className="mt-3 text-espresso/75">{t("body")}</p>
        </header>

        <div className="grid gap-8 sm:grid-cols-3">
          {shots.map((s) => (
            <figure key={s.src} data-reveal className={`${s.mt}`}>
              <BlobPhoto
                src={s.src}
                alt={t(`shots.${s.key}.alt`)}
                blob={s.blob}
                rotate={s.rotate}
                caption={t(`shots.${s.key}.caption`)}
                className="aspect-[4/5] w-full"
                sizes="(max-width: 640px) 90vw, 30vw"
              />
              <figcaption className="mt-4 text-center font-hand text-2xl text-espresso/80">
                {t(`shots.${s.key}.caption`)}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-8 text-leaf [inset-inline-end:2rem]">
        <Bean face className="h-16 w-16 -rotate-12" />
      </span>
    </section>
  );
}
