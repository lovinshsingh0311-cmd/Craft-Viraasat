import { describe, expect, it } from "vitest";
import { products, artisans, selectProducts, changeCart, cartTotal } from "@/data/marketplace";
describe("Demonstration marketplace", () => {
  it("provides three shared sample products per artisan", () => {
    expect(products).toHaveLength(18);
    for (const a of artisans) expect(products.filter((p) => p.artisanId === a.id)).toHaveLength(3);
    expect(new Set(products.map((p) => p.slug)).size).toBe(18);
  });
  it("filters a craft and category without unrelated pieces", () => {
    expect(selectProducts({ craft: "banarasi-silk" })).toHaveLength(3);
    expect(
      selectProducts({ category: "embroidery" }).every((p) => p.craftId === "lucknow-chikankari"),
    ).toBe(true);
    expect(selectProducts({ artisan: "studio-kannauj-attar" })).toHaveLength(3);
  });
  it("filters sample prices inclusively and allows an empty range", () => {
    expect(selectProducts({ min: 1800, max: 1800 }).map((p) => p.price)).toEqual([1800]);
    expect(selectProducts({ min: 10000, max: 100 })).toHaveLength(0);
  });
  it("never claims certification for unverified samples", () => {
    expect(selectProducts({ gi: true })).toHaveLength(0);
    expect(selectProducts({ passport: true })).toHaveLength(0);
    expect(selectProducts({ handmade: true })).toHaveLength(18);
  });
  it("sorts prices and newest records", () => {
    const asc = selectProducts({ sort: "price-asc" });
    expect(asc[0]?.price).toBe(1200);
    expect(asc.at(-1)?.price).toBe(25000);
    expect(selectProducts({ sort: "price-desc" })[0]?.price).toBe(25000);
    expect(selectProducts({ sort: "newest" })[0]?.added).toBe("2026-12-17");
    expect(
      selectProducts({ sort: "featured" })
        .slice(0, 6)
        .every((p) => p.featured),
    ).toBe(true);
  });
  it("shows only saved products", () => {
    expect(selectProducts({ saved: true }, ["banarasi-silk-1"]).map((p) => p.id)).toEqual([
      "banarasi-silk-1",
    ]);
  });
  it("adjusts quantities and computes totals from shared prices", () => {
    let cart = changeCart([], "banarasi-silk-1", 2);
    expect(cartTotal(cart)).toBe(37000);
    cart = changeCart(cart, "kannauj-attar-1", 1);
    expect(cartTotal(cart)).toBe(38800);
    cart = changeCart(cart, "banarasi-silk-1", 0);
    expect(cartTotal(cart)).toBe(1800);
    expect(changeCart(cart, "unknown", 5)).toEqual(cart);
  });
});
