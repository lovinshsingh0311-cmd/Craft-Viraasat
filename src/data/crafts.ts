import banarasiSilk from "@/assets/images/banarasi-silk.webp";
import bhadohiCarpet from "@/assets/images/bhadohi-carpet.webp";
import heritageWorkshop from "@/assets/images/heritage-workshop.webp";
import kannaujAttar from "@/assets/images/kannauj-attar.webp";
import lucknowChikankari from "@/assets/images/lucknow-chikankari.webp";
import moradabadBrass from "@/assets/images/moradabad-brass.webp";
import woodStoneCraft from "@/assets/images/wood-stone-craft.webp";
import stoneCraft from "@/assets/images/stone-craft.webp";

export const craftCategories = [
  { id: "all", label: "All Crafts" },
  { id: "textiles", label: "Silk & Textiles" },
  { id: "carpets", label: "Carpets" },
  { id: "perfumes", label: "Perfumes" },
  { id: "metal", label: "Brass & Metal" },
  { id: "carving", label: "Wood & Stone" },
  { id: "embroidery", label: "Embroidery" },
] as const;

export type CraftCategory = Exclude<(typeof craftCategories)[number]["id"], "all">;

export interface CraftImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Craft {
  id: string;
  name: string;
  district: string;
  /** Short discipline label shown as a badge. */
  discipline: string;
  category: CraftCategory;
  description: string;
  image: CraftImage;
}

const portrait = { width: 1088, height: 1360 } as const;

/** The ODOP crafts the platform is built around. Single source for every listing. */
export const crafts: readonly Craft[] = [
  {
    id: "banarasi-silk",
    name: "Banarasi Silk",
    district: "Varanasi",
    discipline: "Handloom",
    category: "textiles",
    description:
      "Exquisite silk weaving celebrated for intricate patterns, rich textures and generations of mastery.",
    image: {
      src: banarasiSilk,
      alt: "A weaver's hands guiding a shuttle across crimson Banarasi silk with gold zari on a wooden handloom",
      ...portrait,
    },
  },
  {
    id: "bhadohi-carpets",
    name: "Bhadohi Carpets",
    district: "Bhadohi",
    discipline: "Hand-knotting",
    category: "carpets",
    description:
      "Handcrafted carpets carrying the intricate artistry of traditional Indian weaving.",
    image: {
      src: bhadohiCarpet,
      alt: "A woman knotting an indigo and red wool carpet on a tall vertical loom in a village workshop",
      ...portrait,
    },
  },
  {
    id: "kannauj-attar",
    name: "Kannauj Attar",
    district: "Kannauj",
    discipline: "Perfumery",
    category: "perfumes",
    description:
      "Traditional natural fragrances created through generations-old distillation practices.",
    image: {
      src: kannaujAttar,
      alt: "Copper distillation pots over a wood fire with rose petals heaped in front, in a Kannauj attar workshop",
      ...portrait,
    },
  },
  {
    id: "moradabad-brassware",
    name: "Moradabad Brassware",
    district: "Moradabad",
    discipline: "Metalwork",
    category: "metal",
    description:
      "Beautiful metal creations shaped through exceptional traditional craftsmanship.",
    image: {
      src: moradabadBrass,
      alt: "An engraver chiselling floral patterns into a brass vase on a worn wooden bench",
      ...portrait,
    },
  },
  {
    id: "lucknow-chikankari",
    name: "Lucknow Chikankari",
    district: "Lucknow",
    discipline: "Embroidery",
    category: "embroidery",
    description:
      "Delicate embroidery that transforms fabric into timeless works of art.",
    image: {
      src: lucknowChikankari,
      alt: "Hands embroidering white chikankari flowers on ivory muslin held in a wooden hoop",
      ...portrait,
    },
  },
  {
    id: "wooden-toys",
    name: "Wooden Toys",
    district: "Varanasi",
    discipline: "Carving",
    category: "carving",
    description:
      "Traditional handcrafted wooden creations reflecting regional artistry.",
    image: {
      src: woodStoneCraft,
      alt: "Brightly lacquered hand-turned wooden toys beside a carved stone box on a toy-maker's bench",
      ...portrait,
    },
  },
  {
    id: "stone-craft",
    name: "Stone Craft",
    district: "Agra",
    discipline: "Stonework",
    category: "carving",
    description: "Intricate stone craftsmanship inspired by Uttar Pradesh's architectural heritage.",
    image: {
      src: stoneCraft,
      alt: "Detail of a carved stone box with intricate floral latticework on a workshop bench",
      width: 900,
      height: 1080,
    },
  },
];

export function normalizeCraftCategory(category?: string) {
  return craftCategories.some((item) => item.id === category) ? category ?? "all" : "all";
}

export function filterCrafts(category?: string) {
  const selected = normalizeCraftCategory(category);
  return selected === "all" ? crafts : crafts.filter((craft) => craft.category === selected);
}

export function findCraft(id: string) {
  return crafts.find((craft) => craft.id === id);
}

/** Wide editorial photograph used for heritage storytelling. */
export const heritageImage: CraftImage = {
  src: heritageWorkshop,
  alt: "Morning light falling across rows of wooden handlooms under carved stone arches in an old Varanasi weaving workshop",
  width: 1600,
  height: 1008,
};
