import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { apiError } from "@/lib/api-error";
import { store } from "@/lib/store";
import type { ProductInput } from "@/lib/types";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Ctx) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    const patch = (await request.json()) as Partial<ProductInput>;
    if (patch.slug && typeof patch.slug !== "string") return NextResponse.json({ error: "Invalid slug." }, { status: 400 });
    const product = await store.updateProduct(id, patch);
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json({ product });
  } catch (error) {
    return apiError(error, "Could not update product.");
  }
}

export async function DELETE(request: Request, { params }: Ctx) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    const removed = await store.deleteProduct(id);
    if (!removed) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error, "Could not delete product.");
  }
}
