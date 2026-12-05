import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { WhatsAppIcon } from "@/components/icons";
import {
  categoryLabels,
  getProductBySlug,
  products,
  stockLabels,
} from "@/data/products";
import { formatPrice } from "@/lib/format";
import { getSiteUrl } from "@/lib/site";
import { buildProductMessage, getWhatsAppUrl } from "@/lib/whatsapp";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Prenda no encontrada" };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} — ROJASPORT`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 900,
          height: 1125,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ROJASPORT`,
      description: product.description,
      images: [product.image],
    },
  };
}

const stockMessage: Record<string, string> = {
  in_stock: "En stock — listo para coordinar el recojo",
  low_stock: "Últimas unidades disponibles",
  out_of_stock: "Agotado por ahora",
};

const stockDot: Record<string, string> = {
  in_stock: "bg-crimson",
  low_stock: "bg-rust",
  out_of_stock: "bg-muted",
};

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductPageSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductPageSkeleton() {
  return (
    <div className="bg-bone">
      <div className="shell py-7 md:py-10" aria-hidden>
        <div className="h-3 w-56 animate-pulse bg-ink/10" />
        <div className="mt-7 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="aspect-[4/5] animate-pulse bg-ink/10" />
          <div className="space-y-4 pt-2">
            <div className="h-3 w-24 animate-pulse bg-ink/10" />
            <div className="h-12 w-3/4 animate-pulse bg-ink/10" />
            <div className="h-7 w-24 animate-pulse bg-ink/10" />
            <div className="h-24 w-full animate-pulse bg-ink/10" />
            <div className="h-12 w-full animate-pulse bg-ink/10" />
          </div>
        </div>
      </div>
      <p className="sr-only">Cargando la prenda</p>
    </div>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const aMatch = a.category === product.category ? 1 : 0;
      const bMatch = b.category === product.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const whatsappUrl = getWhatsAppUrl(buildProductMessage(product.name));
  const canBuy = product.stock !== "out_of_stock";
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [`${getSiteUrl()}${product.image}`],
    description: product.description,
    brand: { "@type": "Brand", name: product.brand },
    sku: product.id,
    url: `${getSiteUrl()}/catalog/${product.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "PEN",
      price: product.price.toFixed(2),
      availability: canBuy
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="bg-bone">
        <div className="shell py-7 md:py-10">
          <nav aria-label="Ruta de navegación" className="text-xs text-ink/60">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Inicio
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link
                  href="/catalog"
                  className="transition-colors hover:text-ink"
                >
                  Catálogo
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink/75">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-14">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e5e0]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={900}
                  height={1125}
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  preload
                  className={`h-full w-full object-cover ${
                    canBuy ? "" : "opacity-70 grayscale"
                  }`}
                />
                {product.tag && canBuy ? (
                  <span className="absolute left-4 top-4 bg-crimson px-3 py-1.5 text-[0.68rem] font-semibold text-bone">
                    {product.tag}
                  </span>
                ) : null}
                {!canBuy ? (
                  <span className="absolute left-4 top-4 bg-ink px-3 py-1.5 text-[0.68rem] font-semibold text-bone">
                    Agotado
                  </span>
                ) : null}
              </div>
            </div>

            <div className="max-w-xl">
              <p className="text-xs font-medium text-rust">
                {product.brand} · {categoryLabels[product.category]}
              </p>
              <h1 className="mt-2 font-display text-4xl leading-[0.98] tracking-[-0.025em] sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-2xl font-semibold tabular-nums">
                {formatPrice(product.price)}
              </p>

              <p className="mt-3 flex items-center gap-2 text-xs text-ink/60">
                <span
                  className={`size-2 rounded-full ${stockDot[product.stock]}`}
                  aria-hidden
                />
                {stockMessage[product.stock]}
              </p>

              <p className="mt-6 text-[0.95rem] leading-relaxed text-ink/65">
                {product.description}
              </p>

              <AddToCart product={product} />

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-ink/65 underline underline-offset-4 transition-colors hover:text-ink"
              >
                <WhatsAppIcon className="size-3.5" />
                ¿Dudas con la talla? Escríbenos
              </a>

              <div className="mt-10 border-t border-ink/10">
                <details className="group border-b border-ink/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    Detalles de la prenda
                    <span
                      className="text-lg leading-none text-ink/40 transition-transform group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <dl className="grid gap-3 pb-5 text-sm sm:grid-cols-2">
                    {product.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="text-xs text-ink/60">{spec.label}</dt>
                        <dd className="mt-1 text-ink/75">{spec.value}</dd>
                      </div>
                    ))}
                    <div>
                      <dt className="text-xs text-ink/60">Stock</dt>
                      <dd className="mt-1 text-ink/75">
                        {stockLabels[product.stock]}
                      </dd>
                    </div>
                  </dl>
                </details>

                <details className="group border-b border-ink/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    Recojo y cambios
                    <span
                      className="text-lg leading-none text-ink/40 transition-transform group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <div className="space-y-3 pb-5 text-sm leading-relaxed text-ink/60">
                    <p>
                      El recojo es en nuestra tienda de Arequipa. Coordinamos
                      día y hora por WhatsApp.
                    </p>
                    <p>
                      Si la talla no queda, escríbenos dentro de los 30 días
                      para coordinar el cambio. La prenda debe estar sin uso y
                      con sus etiquetas.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="relacionados-title"
        className="border-t border-ink/10 bg-[#eeebe6] py-16 md:py-20"
      >
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label">Sigue armando tu equipo</p>
              <h2
                id="relacionados-title"
                className="mt-3 font-display text-3xl tracking-tight sm:text-4xl"
              >
                También te puede servir.
              </h2>
            </div>
            <Link
              href="/catalog"
              className="text-sm font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              Ver todo el catálogo
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
