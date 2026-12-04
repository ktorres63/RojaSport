import Image from "next/image";

const pillars = [
  ["Materiales", "Alto gramaje y costuras reforzadas."],
  ["Movimiento", "Cortes pensados para entrenar."],
  ["Diseño", "Limpio, funcional, sin ruido."],
] as const;

export function AboutSection() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-title"
      className="grain scroll-mt-24 overflow-hidden bg-coal py-20 text-bone md:py-28"
    >
      <div className="grain-overlay" />
      <div className="shell relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <div className="border border-bone/15 bg-ink p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)] md:p-4">
            <Image
              src="/images/logo-sign.jpg"
              alt="Letrero metálico ROJASPORT: ropa de alta calidad"
              width={1040}
              height={690}
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="h-auto w-full"
            />
          </div>
          <p className="mt-4 text-center text-[0.68rem] font-medium tracking-[0.16em] text-bone/55 uppercase">
            Ropa de alta calidad · Sin atajos
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="label label-light">Nosotros</p>
          <h2
            id="nosotros-title"
            className="mt-4 font-display text-4xl leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            El cuerpo es el taller.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/65">
            ROJASPORT nace de una idea sencilla: la ropa deportiva tiene que
            trabajar tan duro como tú. Elegimos telas resistentes, cortes que se
            mueven contigo y terminaciones que no piden atención. Sin promesas
            mágicas. Solo ropa bien hecha, lista para el siguiente
            entrenamiento.
          </p>

          <p className="mt-8 border-l-2 border-crimson pl-5 font-display text-xl leading-snug text-bone sm:text-2xl">
            No vendemos motivación.
            <br />
            Vendemos equipo.
          </p>

          <dl className="mt-10 grid gap-5 sm:grid-cols-3">
            {pillars.map(([title, text]) => (
              <div key={title} className="border-t border-bone/15 pt-4">
                <dt className="text-sm font-semibold text-bone">{title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-bone/65">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
