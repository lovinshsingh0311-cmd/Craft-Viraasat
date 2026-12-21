import { craftCategories, findCraft, type CraftImage } from "@/data/crafts";

export interface ProvenanceRecord {
  title: string;
  date: string;
  description: string;
}

export interface DemoPassport {
  id: string;
  craftId: string;
  craft: string;
  region: string;
  district: string;
  category: string;
  identity: string;
  artisan: string;
  village: string;
  material: string;
  technique: string;
  story: string;
  image: CraftImage;
  timeline: readonly ProvenanceRecord[];
}

const craft = findCraft("banarasi-silk");
if (!craft) throw new Error("The Banarasi Silk demonstration requires its shared craft record.");

/** Illustrative record, not an authenticated product or registered artisan. */
export const demoPassport: DemoPassport = {
  id: "ODOP-VAR-2026-88421",
  craftId: craft.id,
  craft: craft.name,
  region: "Varanasi, Uttar Pradesh",
  district: craft.district,
  category: craftCategories.find((item) => item.id === craft.category)?.label ?? "Traditional Craft",
  identity: "Traditional Banarasi Weaving",
  artisan: "Sample Artisan Profile",
  village: "Illustrative Varanasi workshop village",
  material: "Silk with zari detailing",
  technique: "Traditional handloom weaving",
  story: "In this illustrative story, a weaver learns the language of the loom from an older generation. Each shuttle carries a patient rhythm; floral motifs emerge in silk and zari. This sample celebrates a tradition, not the biography of a registered artisan.",
  image: { ...craft.image, alt: "AI-generated demonstration photograph of Banarasi silk weaving" },
  timeline: [
    { title: "A tradition rooted in Varanasi", date: "Regional context · sample record", description: "Banarasi weaving provides the cultural setting for this demonstration." },
    { title: "The artisan & the workshop", date: "01 December 2026 · sample date", description: "An illustrative artisan profile and workshop village are associated with the sample." },
    { title: "From thread to textile", date: "08 December 2026 · sample date", description: "A fictional creation record describes handloom weaving with silk and zari detailing." },
    { title: "Craft documentation", date: "12 December 2026 · sample date", description: "Illustrative material and technique notes. No laboratory testing, quality certification or GI evidence is attached." },
    { title: "A digital soul", date: "20 December 2026 · sample date", description: "The demonstration passport is assembled from predefined sample information." },
  ],
};

export const analysisStages = [
  { name: "Image processing", message: "Preparing your craft for analysis..." },
  { name: "Pattern recognition", message: "Exploring patterns and craftsmanship..." },
  { name: "Material exploration", message: "Examining material characteristics..." },
  { name: "Craft identity", message: "Matching regional craft identity..." },
  { name: "Passport generation", message: "Preparing your Digital Passport..." },
] as const;

export const demoDisclosure = "Simulated prototype — no AI model analyzes your photograph. Every image leads to the same illustrative Banarasi Silk passport, not independent authentication.";