import { describe, expect, it } from "vitest";

import { crafts, filterCrafts, findCraft } from "@/data/crafts";

describe("Craft discovery", () => {
  it("shows seven unique crafts for All Crafts", () => {
    expect(filterCrafts("all")).toHaveLength(7);
    expect(new Set(crafts.map((craft) => craft.id)).size).toBe(7);
  });

  it.each([
    ["textiles", ["banarasi-silk"]],
    ["carpets", ["bhadohi-carpets"]],
    ["perfumes", ["kannauj-attar"]],
    ["metal", ["moradabad-brassware"]],
    ["carving", ["wooden-toys", "stone-craft"]],
    ["embroidery", ["lucknow-chikankari"]],
  ])("filters %s to only the relevant crafts", (category, ids) => {
    expect(filterCrafts(category).map((craft) => craft.id)).toEqual(ids);
  });

  it("treats unknown URL categories as All Crafts", () => {
    expect(filterCrafts("unrecognized")).toHaveLength(7);
  });

  it("resolves every collection identifier to the same shared craft record", () => {
    for (const craft of crafts) expect(findCraft(craft.id)).toBe(craft);
    expect(findCraft("not-a-craft")).toBeUndefined();
  });

  it("keeps Wooden Toys and Agra Stone Craft separate", () => {
    expect(findCraft("wooden-toys")?.district).toBe("Varanasi");
    expect(findCraft("stone-craft")?.district).toBe("Agra");
  });
});