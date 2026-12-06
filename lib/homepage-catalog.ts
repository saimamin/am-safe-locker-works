import type { Category, Product } from "./types";

/**
 * Legacy seed category IDs created before the real-photo catalog was imported.
 * Consolidating them onto their matching photographed ranges eliminates duplicate
 * SVG placeholder cards on the homepage while preserving total model counts.
 */
export const LEGACY_CATEGORY_MAP: Record<string, string> = {
  "bank-lockers": "bank-range",
  "cash-safes": "floor-drop-safe",
  "fireproof-safes": "steel-locker-fire-proof",
  "strong-room-doors": "doors",
  "steel-furniture": "office-range",
};

const FALLBACK_CATEGORY_IMAGE: Record<string, string> = {
  "bank-range": "/products/10-FOR-WEB-02.jpg",
  "steel-locker-fire-proof": "/products/30-FOR-WEB-01.jpg",
  "electronic-lockers": "/products/27-FOR-WEB-01.jpg",
  doors: "/products/am-safe-heavy-duty-strong-room-door-with-folding-grill-1.jpg",
  "floor-drop-safe": "/products/35-FOR-WEB.jpg",
  "jewellery-lockers": "/products/am-safe-jewellery-safe-1.jpg",
  "office-range": "/products/am-safe-fireproof-file-cabinet-for-office-2.jpg",
  "safe-locks": "/products/am-safe-biometric-fingerprint-lock-system.jpg",
  "steel-shelf-rack": "/products/19-FOR-WEB-01.jpg",
};

export interface ConsolidatedCategory {
  category: Category;
  count: number;
}

export interface ProvidePillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  deliverables: string[];
  image: string;
  href: string;
  ctaLabel: string;
}

export const WHAT_WE_PROVIDE_PILLARS: ProvidePillar[] = [
  {
    id: "banking-vaults",
    code: "01 · Banking & Treasury",
    title: "Bank Lockers & Strong Room Doors",
    subtitle:
      "Turnkey vault room hardware fabricated for commercial banks, microfinance branches, and treasuries.",
    deliverables: [
      "48 to 100+ compartment Safe Deposit Locker banks",
      "Heavy Strong Room Vault Doors with folding steel grills",
      "Dual-custodian key control & emergency fire-exit doors",
    ],
    image: "/products/10-FOR-WEB-02.jpg",
    href: "/shop?category=bank-range",
    ctaLabel: "Bank Vault Equipment",
  },
  {
    id: "safes-protection",
    code: "02 · Cash & Valuables",
    title: "Cash, Fireproof & Biometric Safes",
    subtitle:
      "Multi-wall steel safes engineered against forced entry, intense heat, and unauthorized cash handling.",
    deliverables: [
      "Single & double-door cash safes with heavy locking bolts",
      "Fingerprint biometric + digital keypad smart safes",
      "Insulated fireproof document safes, floor-drop & gun safes",
    ],
    image: "/products/22-FOR-WEB-03.jpg",
    href: "/shop?category=electronic-lockers",
    ctaLabel: "Explore Safes",
  },
  {
    id: "commercial-racking",
    code: "03 · Retail, Office & Industry",
    title: "Jewellery Vaults, Cabinets & Steel Racks",
    subtitle:
      "Purpose-built steel security furniture and heavy storage racking for showrooms, offices, and warehouses.",
    deliverables: [
      "Armoured multi-door jewellery safes & showroom counters",
      "Fireproof 2/3/4-drawer file cabinets & staff lockers",
      "Boltless pallet shelving, mobile compactors & retail racks",
    ],
    image: "/products/am-safe-jewellery-safe-1.jpg",
    href: "/shop?category=jewellery-lockers",
    ctaLabel: "Commercial & Racks",
  },
  {
    id: "locks-services",
    code: "04 · Workshop & Field Support",
    title: "In-House Lock Shop & Vault Shifting",
    subtitle:
      "Direct Gujranwala factory engineering, lock retrofits, emergency repair, and nationwide heavy shifting.",
    deliverables: [
      "Biometric, digital keypad & 3-wheel dial lock fitting",
      "Custom steel gauge, dimensions & powder-coat builds",
      "Nationwide delivery, safe repair & heavy vault shifting",
    ],
    image: "/products/am-safe-biometric-fingerprint-lock-system.jpg",
    href: "/services",
    ctaLabel: "Workshop Services",
  },
];

export type ShowcaseModelId = "cash-safe" | "bank-locker" | "vault-door";

export interface VaultKinematicsState {
  model: ShowcaseModelId;
  doorOpen: boolean;
  exploded: boolean;
}

export interface VaultKinematicsTargets {
  doorAngleRad: number;
  grillAngleRad: number;
  handleSpinRad: number;
  boltOffset: number;
  drawerSlideZ: number;
  shellExplodeZ: number;
  doorExplodeZ: number;
  hardwareExplodeX: number;
}

export function isLegacySeedCategory(categoryId: string): boolean {
  return Object.prototype.hasOwnProperty.call(LEGACY_CATEGORY_MAP, categoryId);
}

export function resolveCanonicalCategoryId(categoryId: string): string {
  return LEGACY_CATEGORY_MAP[categoryId] ?? categoryId;
}

export function consolidateHomepageCategories(
  categories: Category[],
  products: Product[],
): ConsolidatedCategory[] {
  const activeProducts = products.filter((p) => p.active);
  const countByCanonicalId = new Map<string, number>();

  for (const product of activeProducts) {
    const targetId = resolveCanonicalCategoryId(product.categoryId);
    countByCanonicalId.set(targetId, (countByCanonicalId.get(targetId) ?? 0) + 1);
  }

  const canonicalCategories = categories.filter((c) => !isLegacySeedCategory(c.id));
  const seen = new Set<string>();
  const result: ConsolidatedCategory[] = [];

  for (const cat of canonicalCategories) {
    if (seen.has(cat.id)) continue;
    seen.add(cat.id);

    const resolvedImage =
      cat.image && !cat.image.endsWith(".svg")
        ? cat.image
        : FALLBACK_CATEGORY_IMAGE[cat.id] ?? "/products/30-FOR-WEB-01.jpg";

    result.push({
      category: {
        ...cat,
        image: resolvedImage,
      },
      count: countByCanonicalId.get(cat.id) ?? 0,
    });
  }

  return result;
}

export function selectHomepageFeaturedProducts(
  products: Product[],
  categories: Category[],
): { products: Product[]; categories: Category[] } {
  const activeProducts = products.filter((p) => p.active);
  const consolidatedCats = consolidateHomepageCategories(categories, activeProducts).map(
    (item) => item.category,
  );
  const catById = new Map(consolidatedCats.map((c) => [c.id, c]));

  // Prefer real-photo featured products first so SVG seed stubs never crowd out photography.
  const featuredReal = activeProducts.filter(
    (p) => p.featured && !p.image.endsWith(".svg"),
  );

  const normalizedFeatured = featuredReal.map((p) => {
    const canonicalCatId = resolveCanonicalCategoryId(p.categoryId);
    return catById.has(canonicalCatId) ? { ...p, categoryId: canonicalCatId } : p;
  });

  if (normalizedFeatured.length >= 6) {
    return {
      products: normalizedFeatured.slice(0, 12),
      categories: consolidatedCats,
    };
  }

  const pickedIds = new Set(normalizedFeatured.map((p) => p.id));
  const fallbackReal = activeProducts
    .filter((p) => !pickedIds.has(p.id) && !p.image.endsWith(".svg"))
    .slice(0, 8 - normalizedFeatured.length)
    .map((p) => {
      const canonicalCatId = resolveCanonicalCategoryId(p.categoryId);
      return catById.has(canonicalCatId) ? { ...p, categoryId: canonicalCatId } : p;
    });

  return {
    products: [...normalizedFeatured, ...fallbackReal],
    categories: consolidatedCats,
  };
}

export function computeVaultKinematics(
  state: VaultKinematicsState,
): VaultKinematicsTargets {
  const open = state.doorOpen;
  const exp = state.exploded;

  const doorMaxDeg =
    state.model === "vault-door" ? 96 : state.model === "bank-locker" ? 102 : 108;

  return {
    doorAngleRad: open ? -(doorMaxDeg * Math.PI) / 180 : 0,
    grillAngleRad: open && state.model === "vault-door" ? (78 * Math.PI) / 180 : 0,
    handleSpinRad: open ? Math.PI * 0.65 : 0,
    boltOffset: open ? -0.14 : 0,
    drawerSlideZ: open ? 0.34 : 0,
    shellExplodeZ: exp ? -0.45 : 0,
    doorExplodeZ: exp ? 0.52 : 0,
    hardwareExplodeX: exp ? 0.32 : 0,
  };
}
