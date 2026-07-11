"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function LocaleSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const other = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={other}
      aria-label="Switch language"
      className="grid size-11 place-items-center rounded-[var(--radius-cup)] border-chunky bg-paper font-display text-lg text-espresso shadow-hard transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-3"
    >
      {t("switch")}
    </Link>
  );
}
