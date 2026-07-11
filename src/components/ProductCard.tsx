"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import CoffeeBag from "@/components/art/CoffeeBag";
import BeanRating from "@/components/BeanRating";
import type { Product } from "@/content/products";

export default function ProductCard({ product }: { product: Product }) {
  const tp = useTranslations("products");
  const ts = useTranslations("shop");
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notes = tp.raw(`${product.id}.notes`) as string[];

  function add() {
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className="card card-lift group flex h-full flex-col p-5">

      <div className="mb-4 grid place-items-center">
        <div className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[4deg]">
          <CoffeeBag color={product.color} className="h-40 w-auto" />
        </div>
      </div>

      <h3 className="font-display text-2xl leading-tight text-espresso">
        {tp(`${product.id}.name`)}
      </h3>
      <p className="text-sm text-espresso/60">{tp(`${product.id}.origin`)}</p>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-sm text-espresso/70">{ts("roast")}</span>
        <BeanRating
          level={product.roast}
          label={ts("roastAria", { level: product.roast })}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {notes.map((n) => (
          <span key={n} className="pill">
            {n}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="font-display text-2xl text-terracotta">
          {product.price}
          <span className="ms-1 text-base text-espresso/70">
            {ts("currency")}
          </span>
        </span>
        <button
          type="button"
          onClick={add}
          className="btn text-base"
          style={
            added
              ? { background: "var(--color-leaf)", color: "var(--color-cream)" }
              : undefined
          }
          aria-live="polite"
        >
          {added ? ts("added") : ts("add")}
        </button>
      </div>
    </article>
  );
}
