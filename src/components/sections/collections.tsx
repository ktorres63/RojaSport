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
            Tres frentes, la misma exigencia. Encuentra la prenda que acompaña
            tu forma de entrenar.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {collectionCards.map((collection, index) => {
            const isMain = index === 0;

            return (
              <Link
                key={collection.id}
                href="/catalog"
                className={`group relative isolate flex overflow-hidden bg-coal text-bone focus-visible:outline-offset-4 ${
                  isMain
                    ? "min-h-[24rem] lg:col-span-7 lg:row-span-2 lg:min-h-[36rem]"
                    : "min-h-[15rem] lg:col-span-5 lg:min-h-0"
                }`}
              >
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes={
                    isMain
                      ? "(min-width: 1024px) 58vw, 100vw"
                      : "(min-width: 1024px) 42vw, 100vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />

                <div className="relative z-10 mt-auto flex w-full flex-col gap-3 p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-medium text-bone/65">
                      {collection.id === "entrenamiento"
                        ? "Fuerza y acondicionamiento"
                        : collection.id === "running"
                          ? "Ruta y resistencia"
                          : "Fuera del gimnasio"}
                    </p>
                    <h3
                      className={`mt-1 font-display leading-none tracking-tight ${
                        isMain ? "text-4xl sm:text-5xl" : "text-3xl"
                      }`}
                    >
                      {collection.title}
                    </h3>
                  </div>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
