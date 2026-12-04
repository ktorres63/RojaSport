import {
  ChatIcon,
  ShieldIcon,
  StoreIcon,
  SwapIcon,
} from "@/components/icons";

const benefits = [
  {
    icon: StoreIcon,
    title: "Recojo en tienda",
    text: "Coordina el recojo en nuestra tienda de Arequipa por WhatsApp.",
  },
  {
    icon: SwapIcon,
    title: "Cambios sin complicación",
    text: "Si la talla no queda, la cambiamos. Escríbenos y lo resolvemos.",
  },
  {
    icon: ChatIcon,
    title: "Asesoría de verdad",
    text: "Te ayudamos con talla, color y disponibilidad antes de comprar.",
  },
  {
    icon: ShieldIcon,
    title: "Compra sin pagos en línea",
    text: "Revisas tu pedido y lo confirmas directamente en la conversación.",
  },
];

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      aria-labelledby="beneficios-title"
      className="scroll-mt-24 bg-bone py-20 md:py-28"
    >
      <div className="shell">
        <div className="max-w-2xl">
          <p className="label">Antes de comprar</p>
          <h2
            id="beneficios-title"
            className="mt-4 font-display text-4xl leading-none tracking-[-0.02em] sm:text-5xl"
          >
            Claro desde el principio.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">
            Así funciona comprar en ROJASPORT. Sin pagos en línea, sin letra
            pequeña.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div key={benefit.title} className="border-t border-ink/15 pt-6">
                <Icon className="size-6 text-crimson" />
                <h3 className="mt-4 text-base font-semibold">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {benefit.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
