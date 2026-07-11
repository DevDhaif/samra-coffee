import { useTranslations } from "next-intl";
import Logo from "@/components/art/Logo";
import MobileNav from "@/components/MobileNav";
import LocaleSwitch from "@/components/LocaleSwitch";

export default function Header() {
  const t = useTranslations("nav");
  const links = [
    { href: "#journey", label: t("journey") },
    { href: "#shop", label: t("shop") },
    { href: "#brew", label: t("brew") },
    { href: "#subscribe", label: t("subscribe") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b-2 border-espresso bg-paper/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex items-center gap-3" aria-label="محمصة سمراء">
          <Logo className="h-11 w-11 shrink-0" spin />
          <span className="font-display text-2xl leading-none text-espresso">
            محمصة سمراء
          </span>
        </a>

        <ul className="hidden items-center gap-7 text-lg font-bold md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-espresso transition-colors hover:text-terracotta"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <LocaleSwitch />
          <a
            href="#shop"
            className="btn btn-terracotta hidden text-base md:inline-flex"
          >
            {t("cta")}
          </a>
          <MobileNav links={links} cta={t("cta")} />
        </div>
      </nav>
    </header>
  );
}
