import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { apiError } from "@/lib/api-error";
import { storage } from "@/lib/storage";

export const dynamic = "force-dynamic";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/svg+xml"]);

export async function POST(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "No file provided." }, { status: 400 });
    if (!ALLOWED.has(file.type)) return NextResponse.json({ error: "Only JPG, PNG, WEBP or SVG images are allowed." }, { status: 400 });
    if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Image must be under 5 MB." }, { status: 400 });
    const extension = file.type.split("/")[1].replace("svg+xml", "svg");
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
    const url = await storage.writeBinary(`uploads/${name}`, Buffer.from(await file.arrayBuffer()), file.type);
    return NextResponse.json({ url }, { status: 201 });
  } catch (error) {
    return apiError(error, "Upload failed.");
  }
}
