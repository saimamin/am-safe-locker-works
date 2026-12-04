import { NextResponse } from "next/server";
import { isAdminRequest, setPassword, verifyPassword } from "@/lib/auth";
import { apiError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await isAdminRequest(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { current, next } = (await request.json()) as { current?: string; next?: string };
    if (typeof next !== "string" || next.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
    }
    if (typeof current !== "string" || !(await verifyPassword(current))) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 401 });
    }
    await setPassword(next);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiError(error, "Could not change password.");
  }
}
