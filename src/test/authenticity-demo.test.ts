import { describe, expect, it } from "vitest";
import { analysisStages, demoPassport } from "@/data/passport";
import { getAnalysisProgress, getDemoAnalysisResult, getDemoPassportPath, maxCraftImageBytes, validateCraftImage } from "@/lib/authenticity-demo";

describe("Craft photograph validation", () => {
  it.each([["craft.jpg", "image/jpeg"], ["craft.jpeg", "image/jpeg"], ["craft.PNG", "image/png"], ["craft.webp", "image/webp"]])("accepts supported format %s", (name, type) => {
    expect(validateCraftImage({ name, type, size: 1024 })).toBeNull();
  });
  it("rejects unsupported images and mismatched extensions", () => {
    expect(validateCraftImage({ name: "craft.gif", type: "image/gif", size: 1024 })).toBe("Choose a JPG, PNG or WEBP image.");
    expect(validateCraftImage({ name: "craft.svg", type: "image/png", size: 1024 })).toBe("Choose a JPG, PNG or WEBP image.");
  });
  it("accepts 10 MB and rejects larger images", () => {
    expect(validateCraftImage({ name: "craft.jpg", type: "image/jpeg", size: maxCraftImageBytes })).toBeNull();
    expect(validateCraftImage({ name: "craft.jpg", type: "image/jpeg", size: maxCraftImageBytes + 1 })).toContain("up to 10 MB");
  });
  it("rejects an empty image", () => {
    expect(validateCraftImage({ name: "craft.png", type: "image/png", size: 0 })).toContain("empty");
  });
});

describe("Honest demonstration records", () => {
  it("returns the predefined Banarasi Silk demo, never a real verification", () => {
    expect(getDemoAnalysisResult()).toEqual({ status: "Demo Verification", passport: demoPassport });
    expect(demoPassport.craft).toBe("Banarasi Silk");
    expect(demoPassport.id).toBe("ODOP-VAR-2026-88421");
    expect(demoPassport.artisan).toBe("Sample Artisan Profile");
  });
  it("progresses through the requested five stages", () => {
    expect(analysisStages).toHaveLength(5);
    expect(analysisStages.map((_, stage) => getAnalysisProgress(stage))).toEqual([20, 40, 60, 80, 100]);
  });
  it("shares only the stable demonstration route", () => {
    expect(getDemoPassportPath(demoPassport.id)).toBe("/passports/ODOP-VAR-2026-88421");
  });
});