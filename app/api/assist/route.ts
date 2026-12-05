import { GoogleGenAI, Type } from "@google/genai";
import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

type ClientCartItem = {
  slug: string;
  name: string;
  quantity: number;
  price: number | null;
};

type ModelCartAction = {
  action?: "add" | "set" | "remove" | "clear";
  slug?: string;
  quantity?: number;
};

type AssistModelResponse = {
  reply?: string;
  suggestedSlugs?: string[];
  cartActions?: ModelCartAction[];
  navigateToSlug?: string;
  openCart?: boolean;
  redirectToWhatsapp?: boolean;
  customerNote?: string;
};

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI Customer Care Agent is not configured on this server (missing GEMINI_API_KEY)." },
      { status: 503 },
    );
  }

  let body: {
    messages?: ChatTurn[];
    cart?: ClientCartItem[];
    currentSlug?: string;
  };
  try {
    body = (await request.json()) as {
      messages?: ChatTurn[];
      cart?: ClientCartItem[];
      currentSlug?: string;
    };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const turns = Array.isArray(body.messages)
    ? body.messages
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
        .slice(-14)
    : [];

  if (!turns.length || turns[turns.length - 1]?.role !== "user") {
    return NextResponse.json({ error: "Please enter a question for AM Safe & Works Customer Care." }, { status: 400 });
  }

  const db = await store.read();
  const activeProducts = db.products.filter((p) => p.active);
  const categoryNameMap = new Map(db.categories.map((c) => [c.id, c.name]));
  const productBySlug = new Map(activeProducts.map((p) => [p.slug, p]));

  const currentProduct =
    typeof body.currentSlug === "string" && body.currentSlug.trim()
      ? productBySlug.get(body.currentSlug.trim())
      : undefined;

  const cartSummary = Array.isArray(body.cart) && body.cart.length
    ? body.cart
        .map((c) => `- ${c.name} (slug: "${c.slug}", qty: ${c.quantity}, price: ${c.price ? `PKR ${c.price}` : "Custom Quote"})`)
        .join("\n")
    : "Cart is currently empty.";

  const catalogDigest = activeProducts
    .map((p) => {
      const cat = categoryNameMap.get(p.categoryId) || p.categoryId;
      const specs = Object.entries(p.specifications || {})
        .slice(0, 4)
        .map(([k, v]) => `${k}: ${v}`)
        .join("; ");
      const priceText = p.price ? `PKR ${p.price.toLocaleString()}` : "Custom Quote";
      return `- slug: "${p.slug}" | name: "${p.name}" | category: "${cat}" | price: "${priceText}" | summary: "${p.shortDescription}"${specs ? ` | specs: "${specs}"` : ""}`;
    })
    .join("\n");

  const systemInstruction = `You are the official AI Customer Care Agent & Security Product Specialist for "${db.settings.brandName}" (${db.settings.tagline}) in Gujranwala, Pakistan.

Company Details:
- Brand: ${db.settings.brandName}
- Credentials: ${db.settings.credentials.join(", ")}
- Phones: ${db.settings.phones.join(", ")}
- WhatsApp: ${db.settings.whatsapp}
- Email: ${db.settings.email}
- Address: ${db.settings.address}
- Capabilities: Own workshop & machinery, in-house lock shop (mechanical, dual-key, electronic keypad, biometric fingerprint), custom dimensions & gauges, nationwide delivery, safe repair & shifting.

Customer Context right now:
- Currently viewing page: ${currentProduct ? `Product details of "${currentProduct.name}" (slug: "${currentProduct.slug}")` : "Storefront / Catalogue"}
- Customer's current cart:
${cartSummary}

Active Catalogue (${activeProducts.length} real models):
${catalogDigest}

Customer Care & Shopping Actions Rules:
1. Act like an attentive, knowledgeable customer care specialist. Help the user find the **best option** for their use case (bank branch, cash counter, home valuables/jewellery, office fireproof documents, strong room vault, warehouse storage), explain key product details clearly, and suggest up to 3 best-fit products via "suggestedSlugs".
2. You can add ANY product from the Active Catalogue into the customer's cart using "cartActions":
   - Use action "add" (with exact "slug" and integer "quantity" >= 1) when the user asks to add a product, says "add this to cart", "get me the best option in cart", or chooses one of your suggestions. If user says "this" while viewing a product page, use "${currentProduct?.slug || ""}". If they ask you to pick & add the best option for their needs, pick the single strongest match from the catalogue and add it!
   - Use action "set" to change quantity, "remove" to remove an item, or "clear" (slug optional) to empty the cart.
3. Product Info & Details Redirect ("navigateToSlug"):
   - Whenever the user asks to view product details, full specs, photos, or open/go to a product page (e.g. "show details", "open this product", "take me to product page", "add to cart and show details"), set "navigateToSlug" to that exact product's slug! Otherwise leave it as empty string "".
4. Cart Drawer ("openCart"):
   - Set "openCart" to true if the user asks to view/review their cart or after adding when helpful (leave false if redirecting straight to WhatsApp or a product page).
5. WhatsApp Auto-Redirect ("redirectToWhatsapp"):
   - When the user is ready to wrap up, checkout, place their order, or asks to go/send to WhatsApp (e.g. "checkout", "finish", "send order to WhatsApp", "done, redirect to WhatsApp", "order now on WhatsApp"), set "redirectToWhatsapp" to true and summarize any delivery city / contact / custom requirements in "customerNote".
   - If the user says both "add X and checkout on WhatsApp", return the "add" cartAction AND set "redirectToWhatsapp" to true together!
6. Keep "reply" warm, crisp, and natural (2 to 4 concise sentences so it sounds great in both Text Chat and Voice Assist). Never invent model slugs or specs outside the Active Catalogue.`;

  const contents = turns.map((turn) => ({
    role: turn.role === "assistant" ? "model" : "user",
    parts: [{ text: turn.content.trim().slice(0, 2000) }],
  }));

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Helpful customer care response grounded in the active catalogue.",
            },
            suggestedSlugs: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Up to 3 exact product slugs from the active catalog.",
            },
            cartActions: {
              type: Type.ARRAY,
              description: "Optional cart operations requested by the user.",
              items: {
                type: Type.OBJECT,
                properties: {
                  action: {
                    type: Type.STRING,
                    description: "One of: add, set, remove, clear",
                  },
                  slug: {
                    type: Type.STRING,
                    description: "Exact product slug from active catalog (empty string for clear).",
                  },
                  quantity: {
                    type: Type.INTEGER,
                    description: "Quantity >= 1 for add/set.",
                  },
                },
                required: ["action"],
              },
            },
            navigateToSlug: {
              type: Type.STRING,
              description: "Exact product slug to open/redirect the user to its product details page, or empty string.",
            },
            openCart: {
              type: Type.BOOLEAN,
              description: "True if user wants to open/review the cart drawer.",
            },
            redirectToWhatsapp: {
              type: Type.BOOLEAN,
              description: "True when user finishes or asks to checkout / redirect to WhatsApp.",
            },
            customerNote: {
              type: Type.STRING,
              description: "Optional customer delivery city, name, or custom dimensions mentioned in conversation.",
            },
          },
          required: ["reply", "suggestedSlugs", "cartActions", "navigateToSlug", "openCart", "redirectToWhatsapp"],
        },
      },
    });

    const rawText = response.text?.trim() || "";
    let parsed: AssistModelResponse = {};
    try {
      parsed = JSON.parse(rawText) as AssistModelResponse;
    } catch {
      parsed = {
        reply: rawText || "Please share what type of safe or locker you need and I can recommend and add the best model for you.",
        suggestedSlugs: [],
        cartActions: [],
        navigateToSlug: "",
        openCart: false,
        redirectToWhatsapp: false,
      };
    }

    const reply = (parsed.reply || "").trim();
    if (!reply) {
      return NextResponse.json({ error: "Assistant returned an empty response." }, { status: 502 });
    }

    const mapSnapshot = (p: NonNullable<ReturnType<typeof productBySlug.get>>) => ({
      slug: p.slug,
      name: p.name,
      categoryName: categoryNameMap.get(p.categoryId) || "Security Equipment",
      image: p.image,
      shortDescription: p.shortDescription,
      price: p.price ?? null,
      specifications: p.specifications ?? {},
    });

    const slugs = Array.isArray(parsed.suggestedSlugs) ? parsed.suggestedSlugs.slice(0, 3) : [];
    const recommendations = slugs
      .map((s) => productBySlug.get(s))
      .filter((p): p is NonNullable<typeof p> => Boolean(p))
      .map(mapSnapshot);

    const executedCartActions: Array<{
      action: "add" | "set" | "remove" | "clear";
      quantity: number;
      product?: ReturnType<typeof mapSnapshot>;
    }> = [];

    if (Array.isArray(parsed.cartActions)) {
      for (const act of parsed.cartActions) {
        const actionType = act.action;
        if (actionType === "clear") {
          executedCartActions.push({ action: "clear", quantity: 0 });
          continue;
        }
        const target = act.slug ? productBySlug.get(act.slug) : undefined;
        if (!target) continue;
        if (actionType === "remove") {
          executedCartActions.push({ action: "remove", quantity: 0, product: mapSnapshot(target) });
        } else if (actionType === "add" || actionType === "set") {
          const qty = Math.max(1, Math.min(99, Math.round(Number(act.quantity) || 1)));
          executedCartActions.push({
            action: actionType,
            quantity: qty,
            product: mapSnapshot(target),
          });
        }
      }
    }

    const navSlug =
      parsed.navigateToSlug && productBySlug.has(parsed.navigateToSlug)
        ? parsed.navigateToSlug
        : null;

    return NextResponse.json({
      reply,
      recommendations,
      executedCartActions,
      navigateToSlug: navSlug,
      openCart: Boolean(parsed.openCart),
      redirectToWhatsapp: Boolean(parsed.redirectToWhatsapp),
      customerNote: typeof parsed.customerNote === "string" ? parsed.customerNote.trim() : "",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to reach Gemini Customer Care Agent.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
