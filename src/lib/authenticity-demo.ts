import { analysisStages, demoPassport } from "@/data/passport";

export const maxCraftImageBytes = 10 * 1024 * 1024;
const imageFormats: Readonly<Record<string, readonly string[]>> = {
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "image/webp": ["webp"],
};

export function validateCraftImage(file: Pick<File, "name" | "type" | "size">): string | null {
  const extensions = imageFormats[file.type];
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!extensions?.includes(extension)) return "Choose a JPG, PNG or WEBP image.";
  if (file.size === 0) return "This image is empty. Please choose another photograph.";
  if (file.size > maxCraftImageBytes) return "Your image is too large. Choose a photograph up to 10 MB.";
  return null;
}

/** A deterministic simulator seam, intentionally independent of image content. */
export function getDemoAnalysisResult() {
  return { status: "Demo Verification" as const, passport: demoPassport };
}

export function getAnalysisProgress(stage: number) {
  return Math.round((Math.min(Math.max(stage + 1, 0), analysisStages.length) / analysisStages.length) * 100);
}

/** Never includes a local image URL, file name or visitor-specific information. */
export function getDemoPassportPath(id: string) {
  return `/passports/${encodeURIComponent(id)}`;
}