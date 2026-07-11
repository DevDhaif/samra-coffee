import { useTranslations } from "next-intl";
import BlobPhoto from "@/components/BlobPhoto";
import { FreshBurst } from "@/components/art/Stickers";

const statKeys = ["years", "farms", "cafes"] as const;

export default function About() {
  const t = useTranslations("about");

  return (
    <section id="about" className="px-5 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

        <div data-reveal>
          <p className="font-hand text-2xl text-terracotta">{t("eyebrow")}</p>
          <blockquote className="mt-2 font-display text-3xl leading-snug text-espresso md:text-4xl">
            {t("quote")}
          </blockquote>
          <p className="mt-4 font-bold text-espresso">{t("founder")}</p>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {statKeys.map((k) => (
              <div
                key={k}
                className="rounded-[var(--radius-cup)] border-chunky bg-paper p-4 text-center shadow-hard"
              >
                <dt className="font-display text-4xl text-terracotta">
                  {t(`stats.${k}.num`)}
                </dt>
                <dd className="mt-1 text-sm text-espresso/70">
                  {t(`stats.${k}.label`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-sm">
          <BlobPhoto
            src="/images/founder.jpg"
            alt={t("photoAlt")}
            blob="blob-3"
            rotate={3}
            caption={t("photoCaption")}
            className="aspect-[4/5] w-full"
            sizes="(max-width: 768px) 90vw, 40vw"
          />
          <FreshBurst className="absolute -top-6 h-20 w-20 rotate-12 [inset-inline-end:-1rem]" />
        </div>
      </div>
    </section>
  );
}
