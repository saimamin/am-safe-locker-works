import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { consolidateHomepageCategories } from "@/lib/homepage-catalog";

export const dynamic = "force-dynamic";

interface ChatLink {
  label: string;
  href: string;
}

interface ChatProductCard {
  id: string;
  name: string;
  slug: string;
  image: string;
  categoryName: string;
  modelNumber?: string;
  price: number | null;
  shortDescription: string;
}

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "what", "which", "how", "can", "you", "your",
  "are", "have", "has", "do", "does", "need", "want", "looking", "about",
  "tell", "show", "give", "please", "from", "this", "that", "there", "here",
  "near", "any", "all", "into", "our", "hey", "hello", "hi", "assalam",
  "walaikum", "salam", "bhai", "sir", "help", "info", "information",
]);

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

export async function POST(request: NextRequest) {
  let body: { message?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const raw = typeof body.message === "string" ? body.message.trim() : "";
  if (!raw || raw.length > 500) {
    return NextResponse.json(
      { error: "Please enter a short question (1 to 500 characters)." },
      { status: 400 }
    );
  }

  const q = normalizeText(raw);
  const tokens = q.split(" ").filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const { settings, categories: rawCategories, products } = await store.read();

  const categories = consolidateHomepageCategories(rawCategories, products).map((entry) => entry.category);
  const brand = settings.brandName || "AM Safe & Locker Works";
  const phone = settings.phones[0] || settings.whatsapp || "+92 307 1724246";
  const email = settings.email || "amsafelockerworks@gmail.com";
  const address = settings.address || "Gujranwala, Pakistan";

  // Greeting
  if (/^(hi|hello|hey|salam|assalam|aoa|good morning|good afternoon|good evening)\b/.test(q) && tokens.length <= 1) {
    return NextResponse.json({
      reply: `Hello! Welcome to ${brand}. I can help you explore bank lockers, strong room doors, fireproof safes, jewellery vaults, office cabinets, steel racks, custom sizes, or workshop contact details. What are you looking for today?`,
      links: [
        { label: "Browse All Products", href: "/shop" },
        { label: "Contact Workshop", href: "/contact" },
      ],
    });
  }

  // Contact / address / hours / delivery / whatsapp
  if (/(contact|phone|call|number|whatsapp|email|address|location|where|gujranwala|visit|workshop|hours|open|time|timing)/.test(q)) {
    return NextResponse.json({
      reply: `You can reach ${brand} directly at our workshop in ${address}.\n• Phone / WhatsApp: ${phone}\n• Email: ${email}\nSend us your size or security requirement and our team will respond with specifications and a factory-direct quote.`,
      links: [
        { label: "Open Contact Page", href: "/contact" },
        { label: "About Workshop", href: "/about" },
      ],
    });
  }

  // Pricing / quote / custom manufacturing
  if (/(price|cost|rate|quote|quotation|how much|custom|size|dimension|gauge|order|buy|bulk|delivery|install|installation|shipping|warranty|repair|service)/.test(q) && !/(locker|safe|door|cabinet|rack|jewel|gun|biometric|lock)/.test(q)) {
    return NextResponse.json({
      reply: `Because ${brand} manufactures factory-direct in ${address}, pricing depends on dimensions, steel plate gauge, fire insulation, and lock type (dual-key, mechanical combination, digital, or biometric). Share your model or custom dimensions on WhatsApp (${phone}) or the contact form for a quick quote and delivery schedule.`,
      links: [
        { label: "Request a Quote", href: "/contact" },
        { label: "Explore Full Range", href: "/shop" },
      ],
    });
  }

  // Match categories first
  const catKeywords: { slug: string; terms: string[]; note: string }[] = [
    {
      slug: "bank-range",
      terms: ["bank", "deposit", "locker", "bankers", "branch"],
      note: "heavy-duty bank safe deposit locker units built with precision dual-control locks and reinforced steel frames",
    },
    {
      slug: "doors",
      terms: ["door", "strong room", "vault door", "grill", "folding", "panic", "exit", "emergency"],
      note: "reinforced strong room vault doors, folding grill gates, and commercial emergency fire exit doors",
    },
    {
      slug: "steel-locker-fire-proof",
      terms: ["fireproof", "fire proof", "fire", "cash safe", "almirah", "burglary", "heat", "smoke"],
      note: "insulated fireproof cash safes, double-door almirahs, and heavy-duty burglary safes",
    },
    {
      slug: "jewellery-lockers",
      terms: ["jewel", "jewellery", "jewelry", "gold", "showroom", "ornament"],
      note: "high-security jewellery safes and dual-door showroom vaults engineered for gold and valuables",
    },
    {
      slug: "electronic-lockers",
      terms: ["electronic", "digital", "keypad", "pin", "biometric", "fingerprint", "smart", "hotel"],
      note: "digital keypad, biometric fingerprint, and electronic security lockers for homes, offices, and hotels",
    },
    {
      slug: "floor-drop-safe",
      terms: ["drop", "floor", "gun", "weapon", "firearm", "rifle", "cash box", "depository"],
      note: "floor safes, depository drop safes, cash boxes, and heavy-duty gun vaults",
    },
    {
      slug: "office-range",
      terms: ["office", "file", "filing", "cabinet", "drawer", "staff", "record", "document"],
      note: "steel filing cabinets, auto-push lock drawers, fire-resistant document cabinets, and staff lockers",
    },
    {
      slug: "safe-locks",
      terms: ["lock", "locks", "combination", "dual key", "mechanical", "key"],
      note: "in-house dual-key, mechanical combination, electronic keypad, and biometric fingerprint safe locks",
    },
    {
      slug: "steel-shelf-rack",
      terms: ["rack", "racks", "shelf", "shelves", "shelving", "angle", "gondola", "mobile", "storage", "warehouse", "supermarket"],
      note: "angle steel racks, 4-shelf storage units, mobile compactus shelving, and retail gondola display racks",
    },
  ];

  const catNameById = new Map<string, string>(rawCategories.map((c) => [c.id, c.name]));
  const toCard = (p: (typeof products)[number]): ChatProductCard => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    image: p.image || "/products/studio-fireproof-safe.jpg",
    categoryName: catNameById.get(p.categoryId) || "Security Equipment",
    modelNumber: p.modelNumber || undefined,
    price: p.price ?? null,
    shortDescription: p.shortDescription || "",
  });

  // Score products directly
  const activeProducts = products.filter((p) => p.active !== false);
  const scoredProducts = activeProducts
    .map((p) => {
      const hay = normalizeText(`${p.name} ${p.shortDescription || ""} ${p.description || ""} ${p.slug}`);
      let score = 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) {
          score += normalizeText(p.name).includes(tok) ? 3 : 1;
        }
      }
      return { product: p, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const matchedCatInfo = catKeywords.find((info) =>
    info.terms.some((term) => q.includes(term))
  );
  const matchedCategory = matchedCatInfo
    ? categories.find((c) => c.slug === matchedCatInfo.slug)
    : undefined;

  if (matchedCategory || scoredProducts.length > 0) {
    const links: ChatLink[] = [];
    let reply = "";

    const matchedIds = new Set<string>(scoredProducts.map((s) => s.product.id));
    const displayProducts = scoredProducts.map((s) => s.product);

    if (matchedCategory && displayProducts.length < 3) {
      const catMatches = activeProducts.filter(
        (p) =>
          !matchedIds.has(p.id) &&
          (p.categoryId === matchedCategory.id ||
            p.categoryId === `ref-${matchedCategory.slug}` ||
            p.categoryId === matchedCategory.slug)
      );
      for (const p of catMatches) {
        if (displayProducts.length >= 3) break;
        matchedIds.add(p.id);
        displayProducts.push(p);
      }
    }

    if (matchedCategory && matchedCatInfo) {
      reply = `We manufacture ${matchedCatInfo.note}. Here are matching models with photos and quick specs:`;
      links.push({
        label: `View all ${matchedCategory.name}`,
        href: `/shop?category=${encodeURIComponent(matchedCategory.slug)}`,
      });
    } else {
      reply = `Here are the closest matching units from our catalog:`;
      links.push({
        label: "Browse Full Catalog",
        href: "/shop",
      });
    }

    reply += `\n\nNeed a custom size or factory quote? Tap Add to Cart on any unit to message us on WhatsApp (${phone}).`;
    return NextResponse.json({
      reply,
      links,
      products: displayProducts.slice(0, 3).map(toCard),
    });
  }

  // Helpful fallback listing main ranges
  const summaryCats = categories.slice(0, 6).map((c) => c.name).join(", ");
  return NextResponse.json({
    reply: `I didn't find an exact model match for "${raw}", though we build ${summaryCats}, and more — including custom dimensions and lock setups.\n\nTry asking about bank lockers, fireproof safes, strong room doors, jewellery vaults, or reach our workshop on ${phone}.`,
    links: [
      { label: "Browse Full Catalog", href: "/shop" },
      { label: "Contact Workshop", href: "/contact" },
    ],
  });
}
