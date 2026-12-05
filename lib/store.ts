import { catalogCategories as referenceCategories, catalogProducts as referenceProducts } from "./reference-catalog";
import { storage, StorageUnavailableError } from "./storage";
import type { Category, Database, Inquiry, Product, ProductInput, SiteSettings } from "./types";

const DB_KEY = "data/db.json";
let writeChain: Promise<unknown> = Promise.resolve();

export const defaultCategories: Category[] = [
  {
    id: "bank-lockers",
    name: "Bank Locker Cabinets",
    slug: "bank-locker-cabinets",
    description: "High-security locker cabinets engineered for banks and financial institutions.",
    image: "/assets/product-locker.svg",
  },
  {
    id: "cash-safes",
    name: "Cash Safes",
    slug: "cash-safes",
    description: "Robust cash safes with precision locking mechanisms and durable bodies.",
    image: "/assets/product-safe.svg",
  },
  {
    id: "fireproof-safes",
    name: "Fireproof Safes",
    slug: "fireproof-safes",
    description: "Document and valuables protection against fire, heat and impact.",
    image: "/assets/product-fireproof.svg",
  },
  {
    id: "strong-room-doors",
    name: "Strong Room Doors",
    slug: "strong-room-doors",
    description: "Heavy-duty vault doors and strong room security systems.",
    image: "/assets/product-door.svg",
  },
  {
    id: "steel-furniture",
    name: "Office Steel Furniture",
    slug: "office-steel-furniture",
    description: "Steel almirahs, racks and lockers built for everyday professional use.",
    image: "/assets/product-furniture.svg",
  },
];

export const defaultSettings: SiteSettings = {
  brandName: "AM Safe & Works",
  tagline: "Secure | Reliable | Trusted",
  heroEyebrow: "Gujranwala · Since inception · ISO 9001:2008",
  heroTitle: "Security you can",
  heroAccent: "trust, built to last.",
  heroDescription:
    "Manufacturer of bank security equipment — cash safes, strong room doors, locker cabinets, fireproof safes and office steel furniture. Built in our own workshop in Gujranwala, Pakistan.",
  aboutTitle: "Built for protection. Backed by craftsmanship.",
  aboutBody:
    "AM SAFE & WORKS is a Gujranwala-based manufacturer of high-quality security storage solutions, specializing in bank locker cabinets, locker boxes and cash safes. With our own manufacturing workshop and machinery, we deliver reliable, durable and practical security products designed for banks, businesses and commercial customers.",
  phones: ["0307-1724246", "0348-4969400", "0300-8094209", "0311-1692800"],
  email: "amsafelockerworks@gmail.com",
  address: "45 N/A Township, Hafizabad Road, Opposite Rose Garden Marriage Hall, Near Alam Chowk Bypass, Gujranwala, Pakistan.",
  facebook: "https://www.facebook.com/",
  whatsapp: "https://wa.me/923071724246",
  credentials: ["ISO 9001:2008 Certified", "GCCI Member A-63887", "NTN J858258-0", "In-house lock shop"],
};

function seed(): Database {
  const now = new Date().toISOString();
  const make = (
    id: string,
    name: string,
    categoryId: string,
    price: number | null,
    shortDescription: string,
    description: string,
    features: string[],
    specifications: Record<string, string>,
    badge = "",
    featured = false,
    sortOrder = 0,
  ): Product => ({
    id,
    name,
    slug: id,
    categoryId,
    modelNumber: "",
    shortDescription,
    description,
    price,
    image: "/assets/product-safe.svg",
    gallery: ["/assets/product-safe.svg", "/assets/product-locker.svg", "/assets/product-door.svg"],
    features,
    specifications,
    badge,
    featured,
    active: true,
    sortOrder,
    createdAt: now,
    updatedAt: now,
  });

  return {
    categories: [...defaultCategories, ...referenceCategories],
    settings: defaultSettings,
    inquiries: [],
    products: [
      make(
        "bank-locker-cabinet-100",
        "Bank Locker Cabinet — 100 Lockers",
        "bank-lockers",
        null,
        "Heavy-duty bank locker cabinet with individually keyed compartments.",
        "Engineered for banks and financial institutions, this cabinet delivers dependable long-term protection for customers' valuables. Each locker is fitted with a precision locking mechanism fabricated in our in-house lock shop, and the cabinet body is built from heavy gauge steel with a durable powder-coated finish.",
        ["100 individual lockers", "Dual-control master locking option", "Precision in-house locking mechanism", "Powder-coated anti-corrosion finish", "Custom sizing available"],
        { Capacity: "100 lockers", Material: "Heavy gauge steel", Locking: "Key / dual-control", Finish: "Powder coated", Origin: "Made in Gujranwala" },
        "Bestseller",
        true,
        1,
      ),
      make(
        "bank-locker-cabinet-48",
        "Bank Locker Cabinet — 48 Lockers",
        "bank-lockers",
        null,
        "Compact bank locker cabinet for branches and treasuries.",
        "A compact, high-security locker cabinet designed for branch offices and treasuries where space is at a premium but security cannot be compromised. Built to customer specifications with quality workmanship and reliable locking components.",
        ["48 individual lockers", "Reinforced steel construction", "Smooth door operation", "Custom colour options"],
        { Capacity: "48 lockers", Material: "Steel", Locking: "Key", Finish: "Powder coated" },
        "",
        true,
        2,
      ),
      make(
        "cash-safe-double-door",
        "Double Door Cash Safe",
        "cash-safes",
        null,
        "Large-capacity cash safe with double doors and robust body.",
        "Our double-door cash safe is built for high-volume cash storage in banks, retail and commercial environments. Thick steel construction, precision locks and careful finishing provide a visible difference in quality and security.",
        ["Double door access", "High-volume cash storage", "Precision locking system", "Reinforced body"],
        { Type: "Double door", Use: "Cash storage", Material: "Steel", Locking: "Key / combination" },
        "Popular",
        true,
        3,
      ),
      make(
        "cash-safe-single-door",
        "Single Door Cash Safe",
        "cash-safes",
        null,
        "Compact single door cash safe for daily business use.",
        "A practical, durable cash safe for shops, offices and small businesses. Manufactured in our own workshop with the same attention to detail as our bank-grade equipment.",
        ["Single door", "Compact footprint", "Durable finish", "Reliable key lock"],
        { Type: "Single door", Use: "Cash storage", Material: "Steel" },
        "",
        false,
        4,
      ),
      make(
        "fireproof-document-safe",
        "Fireproof Document Safe",
        "fireproof-safes",
        null,
        "Protect important documents from fire and heat.",
        "Designed to keep deeds, contracts and important records safe, this fireproof safe combines insulated construction with a secure locking mechanism and a practical interior layout.",
        ["Fire-resistant insulation", "Secure key lock", "Adjustable shelves", "Portable size options"],
        { Protection: "Fire resistant", Use: "Documents", Shelves: "Adjustable" },
        "",
        true,
        5,
      ),
      make(
        "strong-room-door",
        "Strong Room Door",
        "strong-room-doors",
        null,
        "Heavy-duty vault door for strong rooms and treasuries.",
        "A high-security strong room door manufactured to customer specifications. Reinforced construction, precision locking and careful finishing make it suitable for banks, treasuries and secure storage facilities.",
        ["Heavy reinforced construction", "Precision locking mechanism", "Custom sizes available", "Professional installation"],
        { Type: "Vault door", Application: "Strong rooms", Material: "Steel", Sizing: "Custom" },
        "Custom",
        true,
        6,
      ),
      make(
        "steel-almirah",
        "Office Steel Almirah",
        "steel-furniture",
        null,
        "Durable steel storage almirah for offices and institutions.",
        "Built for daily professional use, our steel almirahs combine practical storage with rugged construction and a clean, professional appearance.",
        ["Heavy gauge steel", "Adjustable shelving", "Secure locking", "Long-lasting finish"],
        { Type: "Almirah", Material: "Steel", Use: "Office storage" },
        "",
        false,
        7,
      ),
      make(
        "steel-rack",
        "Steel Storage Rack",
        "steel-furniture",
        null,
        "Strong, modular steel racking for workshops and stores.",
        "A modular storage rack designed for workshops, stores and warehouses. Strong steel framing and a practical layout keep inventory organised and accessible.",
        ["Modular design", "Heavy load capacity", "Easy assembly", "Durable coating"],
        { Type: "Rack", Material: "Steel", Use: "Industrial storage" },
        "",
        false,
        8,
      ),
      make(
        "locker-box",
        "Personal Locker Box",
        "bank-lockers",
        null,
        "Individual locker boxes with dependable key locking.",
        "Compact individual locker boxes for banks, offices and commercial clients, manufactured with precision components and a durable finish.",
        ["Individual key lock", "Compact design", "Steel construction", "Custom quantities"],
        { Type: "Locker box", Material: "Steel", Locking: "Key" },
        "",
        false,
        9,
      ),
      make(
        "portable-safe",
        "Portable Home & Office Safe",
        "fireproof-safes",
        null,
        "Compact safe for home and small office valuables.",
        "A compact, practical safe for personal documents, jewellery and small valuables — built with the same manufacturing standards as our bank equipment.",
        ["Portable size", "Key lock", "Solid steel body", "Simple operation"],
        { Type: "Portable safe", Use: "Home & office", Material: "Steel" },
        "New",
        false,
        10,
      ),
      ...referenceProducts,
    ],
  };
}

export async function readDb(): Promise<Database> {
  const raw = await storage.readText(DB_KEY);
  if (!raw) {
    const fresh = seed();
    try {
      await storage.writeText(DB_KEY, JSON.stringify(fresh, null, 2));
    } catch (error) {
      // On Vercel without Blob storage the public site still works from seed data.
      if (!(error instanceof StorageUnavailableError)) throw error;
    }
    return fresh;
  }
  try {
    const db = JSON.parse(raw) as Partial<Database>;
    return {
      products: Array.isArray(db.products) ? db.products : [],
      categories: Array.isArray(db.categories) && db.categories.length ? db.categories : defaultCategories,
      inquiries: Array.isArray(db.inquiries) ? db.inquiries : [],
      settings: { ...defaultSettings, ...(db.settings || {}) },
    };
  } catch {
    const fresh = seed();
    try {
      await writeDb(fresh);
    } catch (error) {
      if (!(error instanceof StorageUnavailableError)) throw error;
    }
    return fresh;
  }
}

async function writeDb(db: Database): Promise<void> {
  await storage.writeText(DB_KEY, JSON.stringify(db, null, 2));
}

function mutate(fn: (db: Database) => void): Promise<Database> {
  const job = writeChain.then(async () => {
    const db = await readDb();
    fn(db);
    await writeDb(db);
    return db;
  });
  writeChain = job.catch(() => undefined);
  return job;
}

export const store = {
  read: readDb,
  listProducts: async (): Promise<Product[]> => (await readDb()).products,
  getProduct: async (id: string): Promise<Product | undefined> => (await readDb()).products.find((p) => p.id === id || p.slug === id),
  createProduct: async (input: ProductInput): Promise<Product> => {
    const now = new Date().toISOString();
    const product: Product = { ...input, id: input.slug || `product-${Date.now()}`, createdAt: now, updatedAt: now };
    await mutate((db) => void db.products.unshift(product));
    return product;
  },
  updateProduct: async (id: string, patch: Partial<ProductInput>): Promise<Product | null> => {
    let updated: Product | null = null;
    await mutate((db) => {
      const index = db.products.findIndex((p) => p.id === id || p.slug === id);
      if (index >= 0) {
        updated = { ...db.products[index], ...patch, updatedAt: new Date().toISOString() };
        db.products[index] = updated;
      }
    });
    return updated;
  },
  deleteProduct: async (id: string): Promise<boolean> => {
    let removed = false;
    await mutate((db) => {
      const before = db.products.length;
      db.products = db.products.filter((p) => p.id !== id && p.slug !== id);
      removed = db.products.length < before;
    });
    return removed;
  },
  createInquiry: async (input: Omit<Inquiry, "id" | "createdAt" | "read">): Promise<Inquiry> => {
    const inquiry: Inquiry = { ...input, id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, createdAt: new Date().toISOString(), read: false };
    await mutate((db) => void db.inquiries.unshift(inquiry));
    return inquiry;
  },
  deleteInquiry: async (id: string): Promise<boolean> => {
    let removed = false;
    await mutate((db) => {
      const before = db.inquiries.length;
      db.inquiries = db.inquiries.filter((i) => i.id !== id);
      removed = db.inquiries.length < before;
    });
    return removed;
  },
  updateSettings: async (patch: Partial<SiteSettings>): Promise<SiteSettings> => {
    let settings: SiteSettings = defaultSettings;
    await mutate((db) => {
      db.settings = { ...db.settings, ...patch };
      settings = db.settings;
    });
    return settings;
  },
};
