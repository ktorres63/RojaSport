import Image from "next/image";
import Link from "next/link";
import { categoryLabels, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";

function sizeRange(sizes: string[]): string {
  if (sizes.length === 0) return "";
  if (sizes.length === 1) return sizes[0];
  return `${sizes[0]}–${sizes[sizes.length - 1]}`;
}

export function ProductCard({ product }: { product: Product }) {
  const outOfStock = product.stock === "out_of_stock";

  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="group block focus-visible:outline-offset-4"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e5e0]">
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={900}
          height={1125}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 32vw, 46vw"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
            outOfStock ? "opacity-65 grayscale" : ""
          }`}
        />
        {product.tag && !outOfStock ? (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[0.65rem] font-semibold ${
              product.tag === "Nuevo"
                ? "bg-crimson text-bone"
                : "bg-ink/90 text-bone backdrop-blur-sm"
            }`}
          >
            {product.tag}
          </span>
        ) : null}
        {outOfStock ? (
          <span className="absolute left-3 top-3 bg-ink/90 px-2.5 py-1 text-[0.65rem] font-semibold text-bone backdrop-blur-sm">
            Agotado
          </span>
        ) : null}
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-rust">{categoryLabels[product.category]}</p>
          <p className="shrink-0 text-sm font-semibold tabular-nums">
            {formatPrice(product.price)}
          </p>
        </div>
        <h3 className="mt-1 text-[0.98rem] font-semibold leading-snug">
          {product.name}
        </h3>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            {product.colors.map((color) => (
              <span
                key={color.name}
                className="size-2.5 rounded-full border border-ink/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
          <span className="text-[0.7rem] text-ink/70">
            {outOfStock ? "Sin stock" : `Tallas ${sizeRange(product.sizes)}`}
          </span>
        </div>
        <span className="sr-only">
          Colores disponibles: {product.colors.map((color) => color.name).join(", ")}.
        </span>
      </div>
    </Link>
  );
}
