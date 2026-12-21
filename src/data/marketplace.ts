import { crafts, heritageImage, type CraftCategory, type CraftImage } from "./crafts";
import { demoPassport } from "./passport";

export interface Artisan {
  id: string;
  slug: string;
  name: string;
  district: string;
  village: string;
  specialization: string;
  biography: string;
  quote: string;
  workshop: CraftImage;
  process: readonly { title: string; description: string }[];
}
export interface Product {
  id: string;
  slug: string;
  name: string;
  craftId: string;
  category: CraftCategory;
  description: string;
  price: number;
  images: readonly CraftImage[];
  artisanId: string;
  location: string;
  material: string;
  technique: string;
  dimensions: string;
  careInstructions: string;
  giVerified: boolean;
  passportVerified: boolean;
  handcrafted: boolean;
  featured: boolean;
  added: string;
  passportId?: string;
}
const names = [
  "Banarasi Silk Saree",
  "Bhadohi Handwoven Carpet",
  "Kannauj Traditional Attar",
  "Moradabad Brass Vase",
  "Lucknow Chikankari Kurta",
  "Varanasi Wooden Toy",
];
const materials = [
  "Silk with zari detailing",
  "Wool and cotton foundation",
  "Botanical distillate in a sandalwood base",
  "Brass",
  "Cotton muslin",
  "Turned and lacquered wood",
];
const techniques = [
  "Handloom weaving",
  "Hand-knotting",
  "Traditional deg-bhapka distillation",
  "Hand engraving",
  "Chikankari hand embroidery",
  "Wood turning and hand finishing",
];
const sizes = [
  "5.5 m saree · illustrative size",
  "120 × 180 cm · illustrative size",
  "10 ml · illustrative size",
  "25 cm high · illustrative size",
  "Medium · illustrative size",
  "15 cm high · illustrative size",
];
const prices = [18500, 24000, 1800, 4200, 6500, 1200];
const sourceCrafts = crafts.filter((c) => c.id !== "stone-craft");
export const artisans: readonly Artisan[] = sourceCrafts.map((c) => ({
  id: `studio-${c.id}`,
  slug: `studio-${c.id}`,
  name: `${c.district} ${c.discipline} Studio`,
  district: c.district,
  village: "Workshop setting is illustrative",
  specialization: c.name,
  biography: `This fictional studio profile imagines a small workshop in ${c.district}, where the practice of ${c.name.toLowerCase()} is passed between generations. It celebrates patient making, material knowledge and the everyday rhythm of a craft. It does not describe a registered artisan or a real business.`,
  quote: "A piece is finished when it carries the patience of the hands that made it.",
  workshop: {
    ...c.image,
    alt: `Generated illustrative ${c.name} workshop scene; not a portrait of this fictional studio`,
  },
  process: [
    {
      title: "Choose the material",
      description:
        "An illustrative first step: select materials suited to the craft and intended use.",
    },
    {
      title: "Work by hand",
      description: `Sample process note: ${c.discipline.toLowerCase()} shapes the piece through repeated, careful gestures.`,
    },
    {
      title: "Finish with care",
      description:
        "Inspect the surfaces and details. These process notes are demonstration content, not production documentation.",
    },
  ],
}));
export const products: readonly Product[] = sourceCrafts.flatMap((c, index) =>
  ["", " — Heritage Edition", " — Atelier Edition"].map((suffix, variant) => ({
    id: `${c.id}-${variant + 1}`,
    slug: `${c.id}-${variant + 1}`,
    name: `${names[index] ?? c.name}${suffix}`,
    craftId: c.id,
    category: c.category,
    description: `${c.description} This illustrative piece is a demonstration record, not an item available for sale.`,
    price: (prices[index] ?? 1000) + variant * 500,
    artisanId: `studio-${c.id}`,
    location: c.district,
    images: [
      {
        ...c.image,
        alt: `Generated ${c.name} craft context, not a photograph of this sample product`,
      },
      {
        ...heritageImage,
        alt: "Generated atmospheric workshop reference, not another angle of this product",
      },
    ],
    material: materials[index] ?? "Traditional materials",
    technique: techniques[index] ?? c.discipline,
    dimensions: sizes[index] ?? "Illustrative dimensions",
    careInstructions:
      "Keep dry and away from direct sunlight. Consult the maker for material-specific cleaning; these are sample care notes.",
    giVerified: false,
    passportVerified: false,
    handcrafted: true,
    featured: variant === 0,
    added: `2026-12-${String(10 + index + variant).padStart(2, "0")}`,
    ...(index === 0 && variant === 0 ? { passportId: demoPassport.id } : {}),
  })),
);
export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const findArtisan = (slug: string) => artisans.find((a) => a.slug === slug);
export const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
export interface CollectionFilters {
  category?: string;
  craft?: string;
  artisan?: string;
  min?: number;
  max?: number;
  gi?: boolean;
  handmade?: boolean;
  passport?: boolean;
  saved?: boolean;
  sort?: string;
}
export function selectProducts(filters: CollectionFilters, wishlist: readonly string[] = []) {
  const min = Math.max(0, filters.min ?? 0);
  const max = Math.max(0, filters.max ?? Infinity);
  const result = products.filter(
    (p) =>
      (!filters.category || filters.category === "all" || p.category === filters.category) &&
      (!filters.craft || p.craftId === filters.craft) &&
      (!filters.artisan || p.artisanId === filters.artisan) &&
      p.price >= min &&
      p.price <= max &&
      (!filters.gi || p.giVerified) &&
      (!filters.handmade || p.handcrafted) &&
      (!filters.passport || p.passportVerified) &&
      (!filters.saved || wishlist.includes(p.id)),
  );
  return result.sort((a, b) =>
    filters.sort === "price-asc"
      ? a.price - b.price
      : filters.sort === "price-desc"
        ? b.price - a.price
        : filters.sort === "newest"
          ? b.added.localeCompare(a.added)
          : Number(b.featured) - Number(a.featured),
  );
}
export interface CartLine {
  productId: string;
  quantity: number;
}
export function changeCart(
  lines: readonly CartLine[],
  productId: string,
  quantity: number,
): CartLine[] {
  if (!products.some((p) => p.id === productId) || !Number.isFinite(quantity)) return [...lines];
  const rest = lines.filter((l) => l.productId !== productId);
  return quantity <= 0
    ? rest
    : [...rest, { productId, quantity: Math.min(99, Math.floor(quantity)) }];
}
export function cartTotal(lines: readonly CartLine[]) {
  return lines.reduce(
    (sum, line) =>
      sum + (products.find((p) => p.id === line.productId)?.price ?? 0) * line.quantity,
    0,
  );
}
