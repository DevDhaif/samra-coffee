import { useTranslations } from "next-intl";
import ProductCard from "@/components/ProductCard";
import { products } from "@/content/products";

export default function Shop() {
  const t = useTranslations("shop");
  return (
    <section id="shop" className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <header data-reveal className="mb-12 text-center">
          <p className="font-hand text-2xl text-terracotta">{t("eyebrow")}</p>
          <h2 className="font-display text-h2 text-espresso">{t("title")}</h2>
          <p className="mx-auto mt-3 max-w-lg text-espresso/70">
            {t("subhead")}
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div key={p.id} data-reveal className="h-full">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
