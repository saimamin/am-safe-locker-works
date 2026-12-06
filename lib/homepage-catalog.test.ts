import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  computeVaultKinematics,
  consolidateHomepageCategories,
  resolveCanonicalCategoryId,
  selectHomepageFeaturedProducts,
  WHAT_WE_PROVIDE_PILLARS,
} from "./homepage-catalog";
import type { Category, Product } from "./types";

const mockCategories: Category[] = [
  {
    id: "bank-lockers",
    name: "Legacy Bank",
    slug: "bank-locker-cabinets",
    description: "Legacy SVG",
    image: "/assets/product-locker.svg",
  },
  {
    id: "cash-safes",
    name: "Legacy Cash",
    slug: "cash-safes",
    description: "Legacy SVG",
    image: "/assets/product-safe.svg",
  },
  {
    id: "bank-range",
    name: "Heavy Duty Bank Lockers",
    slug: "bank-range",
    description: "Vault banks",
    image: "/products/10-FOR-WEB-02.jpg",
  },
  {
    id: "floor-drop-safe",
    name: "Cash & Floor Drop Safes",
    slug: "floor-drop-safe",
    description: "Cash safes",
    image: "/products/35-FOR-WEB.jpg",
  },
];

const makeProduct = (overrides: Partial<Product>): Product => ({
  id: "p1",
  name: "Test Safe",
  slug: "test-safe",
  categoryId: "bank-range",
  image: "/products/10-FOR-WEB-02.jpg",
  gallery: ["/products/10-FOR-WEB-02.jpg"],
  shortDescription: "Short",
  description: "Full",
  price: null,
  features: [],
  specifications: {},
  badge: "",
  featured: false,
  active: true,
  sortOrder: 1,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

describe("homepage-catalog consolidation", () => {
  it("maps legacy seed categories to canonical categories", () => {
    assert.equal(resolveCanonicalCategoryId("bank-lockers"), "bank-range");
    assert.equal(resolveCanonicalCategoryId("cash-safes"), "floor-drop-safe");
    assert.equal(resolveCanonicalCategoryId("doors"), "doors");
  });

  it("removes legacy SVG duplicate categories and merges active counts", () => {
    const products: Product[] = [
      makeProduct({ id: "l1", categoryId: "bank-lockers", image: "/assets/product-safe.svg" }),
      makeProduct({ id: "r1", categoryId: "bank-range" }),
      makeProduct({ id: "r2", categoryId: "bank-range", active: false }),
      makeProduct({ id: "c1", categoryId: "cash-safes", image: "/assets/product-safe.svg" }),
    ];

    const consolidated = consolidateHomepageCategories(mockCategories, products);
    assert.equal(consolidated.length, 2);
    assert.equal(consolidated[0].category.id, "bank-range");
    assert.equal(consolidated[0].count, 2);
    assert.equal(consolidated[1].category.id, "floor-drop-safe");
    assert.equal(consolidated[1].count, 1);
  });

  it("prefers real-photo featured products over SVG placeholders", () => {
    const products: Product[] = [
      makeProduct({
        id: "svg-featured",
        categoryId: "bank-lockers",
        image: "/assets/product-safe.svg",
        featured: true,
      }),
      makeProduct({
        id: "real-featured",
        categoryId: "bank-range",
        image: "/products/10-FOR-WEB-02.jpg",
        featured: true,
      }),
    ];

    const selected = selectHomepageFeaturedProducts(products, mockCategories);
    assert.equal(selected.products.some((p) => p.image.endsWith(".svg")), false);
    assert.equal(selected.products.some((p) => p.id === "real-featured"), true);
  });

  it("provides four complete manufacturing & service pillars", () => {
    assert.equal(WHAT_WE_PROVIDE_PILLARS.length, 4);
    for (const pillar of WHAT_WE_PROVIDE_PILLARS) {
      assert.ok(pillar.deliverables.length >= 3);
      assert.ok(pillar.image.startsWith("/products/"));
    }
  });
});

describe("3D vault kinematics math", () => {
  it("keeps door closed and bolts engaged at rest", () => {
    const rest = computeVaultKinematics({
      model: "cash-safe",
      doorOpen: false,
      exploded: false,
    });
    assert.equal(rest.doorAngleRad, 0);
    assert.equal(rest.boltOffset, 0);
    assert.equal(rest.shellExplodeZ, 0);
  });

  it("retracts bolts, rotates handle, and opens vault door + folding grill when unlocked", () => {
    const openVault = computeVaultKinematics({
      model: "vault-door",
      doorOpen: true,
      exploded: true,
    });
    assert.ok(openVault.doorAngleRad < -1.5);
    assert.ok(openVault.grillAngleRad > 1.0);
    assert.ok(openVault.boltOffset < 0);
    assert.ok(openVault.handleSpinRad > 0);
    assert.ok(openVault.doorExplodeZ > 0);
    assert.ok(openVault.shellExplodeZ < 0);
  });
});
