import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { apiError } from "@/lib/api-error";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    return NextResponse.json({ ok: await store.deleteInquiry(id) });
  } catch (error) {
    return apiError(error, "Could not delete inquiry.");
  }
}
