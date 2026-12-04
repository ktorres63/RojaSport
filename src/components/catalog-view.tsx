"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import {
  categoryFilters,
  type Product,
  type ProductCategory,
} from "@/data/products";

type Filter = ProductCategory | "all";

export function CatalogView({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return products;
    return products.filter((product) => product.category === filter);
  }, [filter, products]);

  return (
    <>
      <div className="sticky top-16 z-30 border-y border-ink/10 bg-bone/95 backdrop-blur md:top-20">
        <div className="shell flex items-center justify-between gap-4 py-3">
          <div
            role="group"
            aria-label="Filtrar prendas por categoría"
            className="flex flex-wrap gap-2"
          >
            {categoryFilters.map((category) => {
              const count =
                category.id === "all"
                  ? products.length
                  : products.filter((product) => product.category === category.id)
                      .length;
              const active = filter === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category.id)}
                  className={`flex shrink-0 items-center gap-2 border px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "border-ink bg-ink text-bone"
                      : "border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {category.label}
                  <span
                    className={`text-[0.68rem] tabular-nums ${
                      active ? "text-bone/70" : "text-ink/60"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="hidden shrink-0 text-xs text-ink/65 sm:block">
            <span aria-live="polite">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "prenda" : "prendas"}
          </p>
        </div>
      </div>

      <div className="shell py-10 md:py-14">
        <h2 className="sr-only">Prendas del catálogo</h2>
        <p className="sr-only" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "prenda" : "prendas"} en
          el catálogo.
        </p>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
