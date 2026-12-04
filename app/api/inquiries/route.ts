import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; phone?: string; email?: string; message?: string; productId?: string };
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();
    if (!name || !phone || !message) {
      return NextResponse.json({ error: "Name, phone and message are required." }, { status: 400 });
    }
    if (name.length > 120 || phone.length > 60 || message.length > 4000) {
      return NextResponse.json({ error: "One or more fields are too long." }, { status: 400 });
    }
    const inquiry = await store.createInquiry({
      name,
      phone,
      email: String(body.email || "").trim().slice(0, 160),
      message,
      productId: String(body.productId || "").slice(0, 80),
    });
    return NextResponse.json({ ok: true, inquiry });
  } catch (error) {
    return apiError(error, "Invalid request.");
  }
}
