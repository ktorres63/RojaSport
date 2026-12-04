import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="bg-bone">
      <div className="shell py-24 md:py-32">
        <p className="label">404</p>
        <h1 className="mt-5 max-w-xl font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          Esa página no está en el taller.
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">
          Puede que el enlace haya cambiado o que la prenda ya no esté
          disponible. Vuelve al catálogo para seguir armando tu equipo.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/catalog" className="btn btn-primary">
            Ver catálogo
            <ArrowRightIcon className="size-4" />
          </Link>
          <Link href="/" className="btn btn-ghost">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
