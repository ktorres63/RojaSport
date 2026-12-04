# ROJASPORT

Tienda deportiva de ROJASPORT: landing, catálogo, carrito persistente y checkout por WhatsApp. Sin pagos en línea.

## Stack

- Next.js 16 (App Router)
- TypeScript estricto
- Tailwind CSS 4
- pnpm

## Desarrollo

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
pnpm exec tsc --noEmit   # TypeScript
pnpm lint                # ESLint
pnpm build               # producción
```

## Configuración

Crea `.env.local` a partir de `.env.example`:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=593999999999
NEXT_PUBLIC_SITE_URL=https://rojasport.ec
```

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: número de WhatsApp con código de país, solo dígitos. El mensaje de checkout se arma en `src/lib/whatsapp.ts` y se abre con `https://wa.me/...`. Si no se define, se usa un número de ejemplo.
- `NEXT_PUBLIC_SITE_URL`: URL pública usada para metadatos y Open Graph.

## Estructura

```text
app/
  page.tsx                 Landing
  catalog/page.tsx         Catálogo con filtros
  catalog/[slug]/page.tsx  Detalle de producto
  cart/page.tsx            Carrito y checkout
src/
  components/              UI, carrito, cabecera y footer
  components/sections/     Secciones de la landing (hero, colecciones, etc.)
  data/products.ts         Datos mock centralizados
  lib/whatsapp.ts          Mensajes y URL de WhatsApp
  lib/format.ts            Formato de precios
public/
  images/                  Fotografía y recortes del logo
```

