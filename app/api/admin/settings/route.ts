import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { apiError } from "@/lib/api-error";
import { store } from "@/lib/store";
import type { SiteSettings } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json((await store.read()).settings);
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const patch = (await request.json()) as Partial<SiteSettings>;
    const allowed: (keyof SiteSettings)[] = [
      "brandName", "tagline", "heroEyebrow", "heroTitle", "heroAccent", "heroDescription",
      "aboutTitle", "aboutBody", "phones", "email", "address", "facebook", "whatsapp", "credentials",
    ];
    const clean: Partial<SiteSettings> = {};
    for (const key of allowed) if (key in patch) (clean as Record<string, unknown>)[key] = patch[key];
    return NextResponse.json(await store.updateSettings(clean));
  } catch (error) {
    return apiError(error, "Could not save settings.");
  }
}
