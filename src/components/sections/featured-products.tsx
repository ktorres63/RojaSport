import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ArrowRightIcon } from "@/components/icons";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section
      aria-labelledby="seleccion-title"
      className="border-y border-ink/10 bg-[#eeebe6] py-20 md:py-28"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label">Selección</p>
            <h2
              id="seleccion-title"
              className="mt-4 font-display text-4xl leading-none tracking-[-0.02em] sm:text-5xl lg:text-6xl"
            >
              Hecho para repetir.
            </h2>
          </div>
          <Link
            href="/catalog"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-ink md:pb-1"
          >
            Ver todo el catálogo
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
