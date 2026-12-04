import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog-view";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Explora la colección ROJASPORT: camisetas, sudaderas, chaquetas, leggings, joggers y accesorios de alta calidad. Elige talla y color; confirmamos disponibilidad y recojo en tienda por WhatsApp.",
};

export default function CatalogPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-bone">
        <div className="shell py-14 md:py-20">
          <p className="label">Catálogo</p>
          <div className="mt-5 grid gap-6 md:grid-cols-[1.5fr_1fr] md:items-end md:gap-12">
            <h1 className="font-display text-4xl leading-[0.95] tracking-[-0.025em] sm:text-5xl lg:text-7xl">
              Equipo para
              <br />
              entrenar en serio.
            </h1>
            <div className="max-w-sm md:pb-1">
              <p className="text-sm leading-relaxed text-ink/60">
                Prendas pensadas para el gimnasio, la ruta y el día a día.
                Elige talla y color; nosotros confirmamos disponibilidad y
                recojo en tienda por WhatsApp.
              </p>
              <p className="mt-4 text-xs font-medium text-rust">
                {products.length} prendas en el catálogo
              </p>
            </div>
          </div>
        </div>
      </section>

      <CatalogView products={products} />
    </>
  );
}
