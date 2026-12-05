import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { collectionCards } from "@/data/products";

export function CollectionsSection() {
  return (
    <section
      id="colecciones"
      aria-labelledby="colecciones-title"
      className="scroll-mt-24 bg-bone py-20 md:py-28"
    >
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label">Colecciones</p>
            <h2
              id="colecciones-title"
              className="mt-4 font-display text-4xl leading-none tracking-[-0.02em] sm:text-5xl lg:text-6xl"
            >
              Elige tu terreno.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60 md:pb-1 md:text-right">
            Dos frentes: la caída amplia de los pantalones y los polos
            oversize. Todo de YoungLA.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {collectionCards.map((collection) => (
            <Link
              key={collection.id}
              href="/catalog"
              className="group relative isolate flex min-h-[24rem] overflow-hidden bg-coal text-bone focus-visible:outline-offset-4 md:min-h-[30rem]"
            >
              <Image
                src={collection.image}
                alt={collection.imageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />

              <div className="relative z-10 mt-auto flex w-full flex-col gap-3 p-5 sm:p-6">
                <h3 className="font-display text-4xl leading-none tracking-tight sm:text-5xl">
                  {collection.title}
                </h3>
                <div className="flex items-end justify-between gap-4">
                  <p className="max-w-xs text-sm leading-snug text-bone/70">
                    {collection.description}
                  </p>
                  <span className="grid size-10 shrink-0 place-items-center border border-bone/30 transition-colors group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                    <ArrowRightIcon className="size-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
