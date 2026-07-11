import type { Metadata, Viewport } from "next";
import {
  Lalezar,
  Almarai,
  Caveat,
  Titan_One,
  Nunito_Sans,
} from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CursorFollower from "@/components/CursorFollower";

const lalezar = Lalezar({
  weight: "400",
  subsets: ["arabic", "latin"],
  variable: "--font-lalezar",
  display: "swap",
});
const almarai = Almarai({
  weight: ["300", "400", "700", "800"],
  subsets: ["arabic"],
  variable: "--font-almarai",
  display: "swap",
});
const caveat = Caveat({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const titan = Titan_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-titan",
  display: "swap",
});
const nunito = Nunito_Sans({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F6EFE4",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/ar", en: "/en" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      type: "website",
      siteName: "Samra Roastery",
      locale: locale === "ar" ? "ar_SA" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const dir = locale === "ar" ? "rtl" : "ltr";

  const localeFontVars =
    locale === "en"
      ? ({
          "--font-display": "var(--font-titan), system-ui, sans-serif",
          "--font-body": "var(--font-nunito), system-ui, sans-serif",
        } as React.CSSProperties)
      : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: locale === "ar" ? "محمصة سمراء" : "Samra Roastery",
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}/${locale}/opengraph-image`,
    servesCuisine: "Coffee",
    areaServed: "SA",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Jazan",
      addressCountry: "SA",
    },
  };

  return (
    <html
      lang={locale}
      dir={dir}
      style={localeFontVars}

      suppressHydrationWarning
      className={`${lalezar.variable} ${almarai.variable} ${caveat.variable} ${titan.variable} ${nunito.variable} antialiased`}
    >
      <body className={locale === "en" ? "leading-[1.6]" : undefined}>

        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <CursorFollower />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
