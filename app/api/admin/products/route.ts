import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { apiError } from "@/lib/api-error";
import { store } from "@/lib/store";
import type { ProductInput } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ products: await store.listProducts() });
}

export async function POST(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const input = (await request.json()) as Partial<ProductInput>;
    if (!input.name?.trim() || !input.slug?.trim() || !input.categoryId) {
      return NextResponse.json({ error: "Name, slug and category are required." }, { status: 400 });
    }
    const db = await store.read();
    if (db.products.some((p) => p.slug === input.slug || p.id === input.slug)) {
      return NextResponse.json({ error: "A product with this slug already exists." }, { status: 400 });
    }
    const product = await store.createProduct({
      name: input.name.trim(),
      slug: input.slug.trim(),
      categoryId: input.categoryId,
      modelNumber: typeof input.modelNumber === "string" ? input.modelNumber : "",
      referenceNumber: typeof input.referenceNumber === "string" ? input.referenceNumber : "",
      shortDescription: input.shortDescription || "",
      description: input.description || "",
      price: typeof input.price === "number" ? input.price : null,
      image: input.image || "/products/studio-fireproof-safe.jpg",
      gallery: Array.isArray(input.gallery) ? input.gallery : [],
      features: Array.isArray(input.features) ? input.features : [],
      specifications: input.specifications && typeof input.specifications === "object" ? input.specifications : {},
      badge: input.badge || "",
      featured: Boolean(input.featured),
      active: input.active !== false,
      sortOrder: Number(input.sortOrder) || 0,
    });
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return apiError(error, "Invalid product data.");
  }
}
