import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export function BrandsSection() {
  return (
    <section
      aria-labelledby="marcas-title"
      className="border-y border-bone/10 bg-ink text-bone"
    >
      <div className="shell flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between md:py-12">
        <p
          id="marcas-title"
          className="text-[0.68rem] font-medium tracking-[0.22em] text-bone/55 uppercase"
        >
          Marcas que vendemos
        </p>

        <ul className="flex items-center gap-10 sm:gap-14">
          <li>
            <Image
              src="/images/brand-gymshark.png"
              alt="Gymshark"
              width={577}
              height={514}
              className="h-10 w-auto opacity-85 md:h-12"
            />
          </li>
          <li>
            <Image
              src="/images/brand-youngla.png"
              alt="YoungLA"
              width={138}
              height={138}
              className="h-11 w-auto opacity-85 md:h-14"
            />
          </li>
        </ul>

        <Link
          href="/catalog"
          className="group inline-flex items-center gap-2 self-start text-[0.72rem] font-semibold tracking-[0.18em] text-bone/70 uppercase transition-colors hover:text-bone sm:self-auto"
        >
          Ver catálogo
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
