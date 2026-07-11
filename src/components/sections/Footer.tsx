import { useTranslations } from "next-intl";
import Logo from "@/components/art/Logo";
import Bean from "@/components/art/Bean";

const WHATSAPP_NUMBER = "966500000000";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.15-.174.2-.298.298-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.463 3.488" />
    </svg>
  );
}

function GlobeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z" />
    </svg>
  );
}

function GithubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const socials = [
  { label: "Portfolio", href: "https://devdhaif.vercel.app/", Glyph: GlobeGlyph },
  { label: "GitHub", href: "https://github.com/DevDhaif/", Glyph: GithubGlyph },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/devdhaif/", Glyph: LinkedinGlyph },
];

const columnKeys = ["shop", "roastery", "contact"] as const;

export default function Footer() {
  const t = useTranslations("footer");
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t("whatsappMessage"),
  )}`;

  return (
    <footer className="bg-espresso px-5 pb-10 pt-16 text-cream">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">

          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-14 w-14" />
              <span className="font-display text-3xl">محمصة سمراء</span>
            </div>
            <p className="mt-4 max-w-xs text-cream/70">{t("blurb")}</p>
          </div>

          {columnKeys.map((key) => {
            const links = t.raw(`columns.${key}.links`) as string[];
            return (
              <div key={key}>
                <h4 className="mb-4 font-display text-xl text-sun">
                  {t(`columns.${key}.title`)}
                </h4>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-cream/80 transition-colors hover:text-sun"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-14 border-t-2 border-cream/15 pt-10">
          <p className="mb-1 font-hand text-2xl text-sun">
            {t("whatsappTitle")}
          </p>
          <p className="mb-4 text-cream/70">{t("whatsappBody")}</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-terracotta">
              <Bean face className="h-8 w-8" />
            </span>
            <svg
              className="hidden h-6 w-40 sm:block"
              viewBox="0 0 160 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M2 12c30-14 60 14 90 0s50-10 66 0"
                stroke="var(--color-sun)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="1 9"
              />
            </svg>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: "#25d366", color: "#0b141a" }}
            >
              <WhatsAppGlyph className="h-5 w-5" />
              {t("whatsappCta")}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-cream/10 pt-6 sm:flex-row">
          <p className="text-sm text-cream/50">{t("copyright")}</p>
          <div className="flex items-center gap-4">
            <span className="font-hand text-lg text-cream/60">
              {t("builtBy")}
            </span>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-cream/60 transition-colors hover:text-sun"
              >
                <s.Glyph className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
