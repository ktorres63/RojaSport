"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { CheckIcon } from "@/components/icons";
import type { Product } from "@/data/products";

export function AddToCart({ product }: { product: Product }) {
  const { addItem, count } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [added, setAdded] = useState(false);

  const outOfStock = product.stock === "out_of_stock";
  const disabled = outOfStock || size === null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!size) return;

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      color,
    });

    setAdded(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      <fieldset>
        <legend className="flex w-full items-center justify-between gap-4 text-sm font-semibold">
          <span>Color</span>
          <span className="text-xs font-normal text-ink/60">{color}</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.colors.map((option) => {
            const selected = option.name === color;

            return (
              <button
                key={option.name}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setColor(option.name);
                  setAdded(false);
                }}
                className={`flex items-center gap-2 border px-2.5 py-2 text-sm transition-colors ${
                  selected
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/20 text-ink/70 hover:border-ink/50 hover:text-ink"
                }`}
              >
                <span
                  className="size-3.5 rounded-full border border-ink/15"
                  style={{ backgroundColor: option.hex }}
                  aria-hidden
                />
                {option.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="flex w-full items-center justify-between gap-4 text-sm font-semibold">
          <span>Talla</span>
          <span className="text-xs font-normal text-ink/60">
            {size ?? "Selecciona una talla"}
          </span>
        </legend>
        <div
          className={`mt-3 grid gap-2 ${
            product.sizes.length === 1 ? "grid-cols-2" : "grid-cols-5"
          }`}
        >
          {product.sizes.map((option) => {
            const selected = option === size;

            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                disabled={outOfStock}
                onClick={() => {
                  setSize(option);
                  setAdded(false);
                }}
                className={`border px-2 py-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                  selected
                    ? "border-ink bg-ink text-bone"
                    : "border-ink/20 text-ink/70 hover:border-ink/50 hover:text-ink"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={disabled}
        className="btn btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/40"
      >
        {outOfStock
          ? "Agotado por ahora"
          : size
            ? "Añadir al carrito"
            : "Elige una talla"}
      </button>

      <p className="mt-3 min-h-5 text-center text-xs text-ink/65" aria-live="polite">
        {added ? (
          <span className="inline-flex items-center gap-1.5 font-medium text-ink">
            <CheckIcon className="size-3.5 text-crimson" />
            Añadido.{" "}
            <Link href="/cart" className="underline underline-offset-2">
              Ver carrito ({count})
            </Link>
          </span>
        ) : outOfStock ? (
          "Déjanos tu talla por WhatsApp y te avisamos cuando vuelva."
        ) : (
          "Sin pagos en línea. Confirmamos todo por WhatsApp."
        )}
      </p>
    </form>
  );
}
