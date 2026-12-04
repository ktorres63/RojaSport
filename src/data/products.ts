export type ProductCategory =
  | "entrenamiento"
  | "running"
  | "lifestyle"
  | "accesorios";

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
  entrenamiento: "Entrenamiento",
  running: "Running",
  lifestyle: "Lifestyle",
  accesorios: "Accesorios",
};

export const categoryFilters: Array<{
  id: ProductCategory | "all";
  label: string;
}> = [
  { id: "all", label: "Todo" },
  { id: "entrenamiento", label: "Entrenamiento" },
  { id: "running", label: "Running" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "accesorios", label: "Accesorios" },
];

export const collectionCards: Array<{
  id: ProductCategory;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}> = [
  {
    id: "entrenamiento",
    title: "Entrenamiento",
    description: "Fuerza, sudor y repeticiones. Prendas para el trabajo pesado.",
    image: "/images/cat-training.jpg",
    imageAlt: "Atleta levantando peso en un gimnasio industrial",
  },
  {
    id: "running",
    title: "Running",
    description: "Ligereza y soporte para sumar kilómetros.",
    image: "/images/cat-running.jpg",
    imageAlt: "Deportista con leggings azules entrenando",
  },
  {
    id: "lifestyle",
    title: "Lifestyle",
    description: "El mismo estándar, dentro y fuera del gimnasio.",
    image: "/images/cat-lifestyle.jpg",
    imageAlt: "Sudadera gris ROJASPORT vista desde la espalda",
  },
];

export const products: Product[] = [
  {
    id: "camiseta-nucleo",
    slug: "camiseta-nucleo",
    name: "Camiseta Núcleo",
    category: "entrenamiento",
    price: 24.9,
    image: "/images/p-camiseta.jpg",
    imageAlt: "Camiseta blanca de entrenamiento ROJASPORT Núcleo",
    description:
      "Camiseta de corte regular en algodón peinado de alto gramaje. Cuello reforzado y caída limpia para entrenar o salir sin cambiarte.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blanco", hex: "#f5f3f0" },
      { name: "Negro", hex: "#171515" },
      { name: "Piedra", hex: "#a8a29e" },
    ],
    stock: "in_stock",
    tag: "Nuevo",
    featured: true,
    specs: [
      { label: "Tejido", value: "Algodón peinado, 240 g/m²" },
      { label: "Corte", value: "Regular" },
      { label: "Cuidado", value: "Lavar en frío, secar a la sombra" },
    ],
  },
  {
    id: "sudadera-forge",
    slug: "sudadera-forge",
    name: "Sudadera Forge",
    category: "entrenamiento",
    price: 49.9,
    image: "/images/p-sudadera.jpg",
    imageAlt: "Sudadera color hueso ROJASPORT Forge sobre fondo claro",
    description:
      "Sudadera de cuello redondo en felpa perchada. Cuerpo amplio, puños y cintura elásticos. Abrigo sin peso extra para los días de descanso activo.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Hueso", hex: "#f5f3f0" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "in_stock",
    tag: "Nuevo",
    featured: true,
    specs: [
      { label: "Tejido", value: "Felpa de algodón, 340 g/m²" },
      { label: "Corte", value: "Oversize" },
      { label: "Cuidado", value: "Lavar del revés en frío" },
    ],
  },
  {
    id: "chaqueta-temple",
    slug: "chaqueta-temple",
    name: "Chaqueta Temple",
    category: "lifestyle",
    price: 79.9,
    image: "/images/p-chaqueta.jpg",
    imageAlt: "Chaqueta bomber color óxido ROJASPORT Temple",
    description:
      "Bomber ligera en nylon técnico con forro interior. Cierre metálico, bolsillos laterales y puños elásticos. La capa que resuelve media temporada.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Óxido", hex: "#8a452b" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "in_stock",
    tag: "Edición limitada",
    featured: true,
    specs: [
      { label: "Tejido", value: "Nylon técnico con forro" },
      { label: "Corte", value: "Regular" },
      { label: "Cuidado", value: "Lavado en frío, no usar secadora" },
    ],
  },
  {
    id: "gorra-forge",
    slug: "gorra-forge",
    name: "Gorra Forge",
    category: "accesorios",
    price: 19.9,
    image: "/images/p-gorra.jpg",
    imageAlt: "Gorra blanca ROJASPORT Forge",
    description:
      "Gorra de cinco paneles con malla trasera y cierre ajustable. Estructura firme, visera curva y perfil bajo. Para el sol de la ruta o el viaje.",
    sizes: ["Única"],
    colors: [
      { name: "Hueso", hex: "#f5f3f0" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "in_stock",
    specs: [
      { label: "Tejido", value: "Sarga de algodón y malla" },
      { label: "Talla", value: "Única ajustable" },
      { label: "Cuidado", value: "Lavar a mano" },
    ],
  },
  {
    id: "jogger-pulso",
    slug: "jogger-pulso",
    name: "Jogger Pulso",
    category: "lifestyle",
    price: 44.9,
    image: "/images/p-leggings-pulso.jpg",
    imageAlt: "Jogger azul acero ROJASPORT Pulso, detalle del bolsillo",
    description:
      "Jogger de felpa ligera con cintura elástica y bolsillos laterales. Caída relajada y puños suaves para antes y después de entrenar.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Azul acero", hex: "#4d6f78" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "in_stock",
    specs: [
      { label: "Tejido", value: "Felpa de algodón, 300 g/m²" },
      { label: "Corte", value: "Relajado" },
      { label: "Cuidado", value: "Lavar en frío" },
    ],
  },
  {
    id: "leggings-ascenso",
    slug: "leggings-ascenso",
    name: "Leggings Ascenso",
    category: "running",
    price: 39.9,
    image: "/images/p-leggings-ascenso.jpg",
    imageAlt: "Leggings petróleo ROJASPORT Ascenso en modelo",
    description:
      "Leggings de compresión media con tiro alto y cintura ancha. Tejido elástico que no transparenta y costuras planas para el movimiento.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Petróleo", hex: "#146b7c" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "in_stock",
    featured: true,
    specs: [
      { label: "Tejido", value: "Poliamida y elastano" },
      { label: "Soporte", value: "Compresión media" },
      { label: "Cuidado", value: "Lavar en frío, no usar suavizante" },
    ],
  },
  {
    id: "leggings-brasa",
    slug: "leggings-brasa",
    name: "Leggings Brasa",
    category: "entrenamiento",
    price: 39.9,
    image: "/images/p-leggings-brasa.jpg",
    imageAlt: "Leggings brasa ROJASPORT Brasa en modelo",
    description:
      "Leggings de entrenamiento en tejido de secado rápido. Tiro alto, franja de soporte y bolsillo interior oculto para la llave o el celular.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Brasa", hex: "#c2410c" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "low_stock",
    tag: "Últimas unidades",
    specs: [
      { label: "Tejido", value: "Poliamida y elastano" },
      { label: "Soporte", value: "Compresión alta" },
      { label: "Cuidado", value: "Lavar en frío" },
    ],
  },
  {
    id: "pantalon-taller",
    slug: "pantalon-taller",
    name: "Pantalón Taller",
    category: "lifestyle",
    price: 54.9,
    image: "/images/p-jogger.jpg",
    imageAlt: "Pantalón cargo oliva ROJASPORT Taller en modelo",
    description:
      "Pantalón cargo de entrenamiento con cintura ajustable, rodilla articulada y bolsillos funcionales. Resistente, cómodo y listo para todo.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Oliva", hex: "#4b5320" },
      { name: "Negro", hex: "#171515" },
    ],
    stock: "out_of_stock",
    specs: [
      { label: "Tejido", value: "Ripstop de algodón" },
      { label: "Corte", value: "Relajado" },
      { label: "Cuidado", value: "Lavar en frío" },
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
