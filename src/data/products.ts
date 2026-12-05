export type ProductCategory = "pantalones" | "polos";

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
  sizes: string[];
  colors: ProductColor[];
  stock: StockStatus;
  tag?: string;
  featured?: boolean;
  specs: ProductSpec[];
}

export const categoryLabels: Record<ProductCategory, string> = {
  pantalones: "Pantalones",
  polos: "Polos",
};

export const categoryFilters: Array<{
  id: ProductCategory | "all";
  label: string;
}> = [
  { id: "all", label: "Todo" },
  { id: "pantalones", label: "Pantalones" },
  { id: "polos", label: "Polos" },
];

export const collectionCards: Array<{
  id: ProductCategory;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}> = [
  {
    id: "pantalones",
    title: "Pantalones",
    description:
      "Baggy, cargo y wide leg. Caída amplia y gráficos de gran formato.",
    image: "/images/pantalon1.jpeg",
    imageAlt: "Pantalón baggy negro con gráfico Spartan",
  },
  {
    id: "polos",
    title: "Polos",
    description:
      "Oversize, con estampados de series y personajes que ya conoces.",
    image: "/images/polo5.jpeg",
    imageAlt: "Polo oversize negro con estampado en la espalda",
  },
];

const careNote: ProductSpec = {
  label: "Cuidado",
  value: "Lavar en frío, secar a la sombra",
};

export const products: Product[] = [
  {
    id: "pantalon-spartan-baggy",
    slug: "pantalon-spartan-baggy",
    name: "Pantalón Spartan Baggy",
    brand: "YoungLA",
    category: "pantalones",
    price: 185,
    image: "/images/pantalon1.jpeg",
    imageAlt:
      "Pantalón baggy negro con estampado gótico YoungLA y gráfico Spartan en rojo",
    description:
      "Pantalón baggy con cintura elástica y cordón. Estampado gótico de YoungLA y gráfico Spartan en rojo sobre negro desgastado, con caída amplia hasta el suelo.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    tag: "Nuevo",
    featured: true,
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Baggy" },
      careNote,
    ],
  },
  {
    id: "pantalon-cargo-washed",
    slug: "pantalon-cargo-washed",
    name: "Pantalón Cargo Washed",
    brand: "YoungLA",
    category: "pantalones",
    price: 185,
    image: "/images/pantalon2.jpeg",
    imageAlt:
      "Pantalón cargo washed negro con bolsillos laterales y logo bordado",
    description:
      "Pantalón cargo en negro washed con bolsillos de fuelle y solapa, detalles bordados del logo y bajo ancho. Cintura elástica para un calce cómodo.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Cargo" },
      careNote,
    ],
  },
  {
    id: "pantalon-attack-on-titan",
    slug: "pantalon-attack-on-titan",
    name: "Pantalón Attack on Titan",
    brand: "YoungLA",
    category: "pantalones",
    price: 185,
    image: "/images/pantoalon3.jpeg",
    imageAlt:
      "Pantalón negro de caída amplia con estampado Attack on Titan y Levi",
    description:
      "Pantalón negro de caída amplia con estampado de Attack on Titan y el gráfico de Levi en la pierna. Cintura elástica con cordón y bolsillos laterales.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    tag: "Nuevo",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Wide leg" },
      careNote,
    ],
  },
  {
    id: "pantalon-spartan-wash",
    slug: "pantalon-spartan-wash",
    name: "Pantalón Spartan Wash",
    brand: "YoungLA",
    category: "pantalones",
    price: 185,
    image: "/images/pantalon4.jpeg",
    imageAlt:
      "Pantalón negro desgastado con gráfico Spartan y estrellas en la pierna",
    description:
      "Pantalón de caída amplia en negro desgastado, con gráfico Spartan y estrellas en la pierna. Cintura elástica y bolsillos laterales.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Wide leg" },
      careNote,
    ],
  },
  {
    id: "pantalon-wide-leg-washed",
    slug: "pantalon-wide-leg-washed",
    name: "Pantalón Wide Leg Washed",
    brand: "YoungLA",
    category: "pantalones",
    price: 245,
    image: "/images/pantalon5.jpeg",
    imageAlt:
      "Pantalón wide leg washed negro con logo YoungLA y bajo deshilachado",
    description:
      "Pantalón wide leg washed con logo YoungLA y murciélago bordado. Cintura elástica con cordón y bajo deshilachado para una caída relajada.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Wide leg" },
      careNote,
    ],
  },
  {
    id: "pantalon-camo-wide-leg",
    slug: "pantalon-camo-wide-leg",
    name: "Pantalón Camo Wide Leg",
    brand: "YoungLA",
    category: "pantalones",
    price: 185,
    image: "/images/pantalon6.jpeg",
    imageAlt:
      "Pantalón wide leg con estampado camo en tonos tierra y logo YoungLA",
    description:
      "Pantalón wide leg con estampado camo en tonos tierra y logo YoungLA en la pierna. Cintura elástica y caída amplia.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Camo", hex: "#6b4a2b" }],
    stock: "in_stock",
    tag: "Nuevo",
    featured: true,
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Wide leg" },
      careNote,
    ],
  },
  {
    id: "polo-vegeta-oversize",
    slug: "polo-vegeta-oversize",
    name: "Polo Vegeta Oversize",
    brand: "YoungLA",
    category: "polos",
    price: 90,
    image: "/images/polo1.jpeg",
    imageAlt: "Polo oversize negro con estampado de Vegeta y acabado nebular",
    description:
      "Polo oversize negro con estampado de Vegeta, acabado nebular en tonos vino y gráficos en las mangas. Cuello redondo y caída amplia.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    tag: "Nuevo",
    featured: true,
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Oversize" },
      careNote,
    ],
  },
  {
    id: "polo-superman-oversize",
    slug: "polo-superman-oversize",
    name: "Polo Superman Oversize",
    brand: "YoungLA",
    category: "polos",
    price: 90,
    image: "/images/polo2.jpeg",
    imageAlt: "Polo oversize negro con estampado de Superman en la espalda",
    description:
      "Polo oversize negro con estampado de Superman en la espalda y el logo en el pecho. Cuello redondo y caída amplia.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Oversize" },
      careNote,
    ],
  },
  {
    id: "polo-homelander-oversize",
    slug: "polo-homelander-oversize",
    name: "Polo Homelander Oversize",
    brand: "YoungLA",
    category: "polos",
    price: 90,
    image: "/images/polo3.jpeg",
    imageAlt: "Polo oversize negro con estampado de Homelander de The Boys",
    description:
      "Polo oversize negro con estampado de Homelander y gráficos de The Boys en el frente y la espalda. Cuello redondo y caída amplia.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    tag: "Nuevo",
    featured: true,
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Oversize" },
      careNote,
    ],
  },
  {
    id: "polo-dragon-oversize",
    slug: "polo-dragon-oversize",
    name: "Polo Dragon Oversize",
    brand: "YoungLA",
    category: "polos",
    price: 90,
    image: "/images/polo4.jpeg",
    imageAlt:
      "Polo oversize negro con dragones dorados y calavera en la espalda",
    description:
      "Polo oversize negro con dragones dorados y una calavera en la espalda, impresión de gran formato. Cuello redondo y caída amplia.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Oversize" },
      careNote,
    ],
  },
  {
    id: "polo-terminator-oversize",
    slug: "polo-terminator-oversize",
    name: "Polo Terminator Oversize",
    brand: "YoungLA",
    category: "polos",
    price: 90,
    image: "/images/polo5.jpeg",
    imageAlt: "Polo oversize negro con retrato de Terminator en la espalda",
    description:
      "Polo oversize negro con retrato de Terminator en la espalda y tipografía roja. Cuello redondo y caída amplia.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#171515" }],
    stock: "in_stock",
    specs: [
      { label: "Marca", value: "YoungLA" },
      { label: "Corte", value: "Oversize" },
      careNote,
    ],
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(
  category: ProductCategory,
  limit?: number,
): Product[] {
  const matches = products.filter((product) => product.category === category);
  return typeof limit === "number" ? matches.slice(0, limit) : matches;
}

export const stockLabels: Record<StockStatus, string> = {
  in_stock: "En stock",
  low_stock: "Últimas unidades",
  out_of_stock: "Agotado",
};
