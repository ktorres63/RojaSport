import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export function HeroSection() {
  return (
    <section className="relative isolate -mt-[calc(4rem_+_1px)] flex min-h-svh items-end overflow-hidden bg-coal text-bone md:-mt-[calc(5rem_+_1px)]">
      <Image
        src="/images/Hero-img.png"
        alt="Atleta con camiseta de entrenamiento en un callejón industrial"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[40%_30%] opacity-90"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,21,21,0.6)_0%,rgba(23,21,21,0.15)_38%,rgba(23,21,21,0.55)_72%,rgba(23,21,21,0.94)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,21,21,0.72)_0%,rgba(23,21,21,0.2)_42%,transparent_68%)]" />
      <div className="grain-overlay" />

      <div className="shell relative z-10 pb-12 pt-28 md:pb-20">
        <div className="max-w-md">
          <p className="hero-rise text-[0.68rem] font-medium tracking-[0.22em] text-bone/65 uppercase">
            (YoungLA · Gymshark)
          </p>

          <h1 className="hero-rise hero-rise-1 mt-3 font-display text-[clamp(2rem,2.8vw,2.9rem)] leading-[0.98] tracking-[-0.01em] uppercase">
            Forjado para
            <br />
            el esfuerzo.
          </h1>

          <p className="hero-rise hero-rise-2 mt-4 max-w-sm text-xs leading-relaxed tracking-[0.12em] text-bone/70 uppercase">
            Prendas de alto gramaje, cortes funcionales y costuras que aguantan
            el ritmo.
          </p>

          <Link
            href="/catalog"
            className="hero-rise hero-rise-3 group mt-7 inline-flex items-center gap-2 border-b border-bone/40 pb-1 text-[0.72rem] font-semibold tracking-[0.18em] uppercase transition-colors hover:border-bone"
          >
            Ver catálogo
            <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
