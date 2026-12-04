import { NextResponse } from "next/server";
import { createSession, sessionCookieOptions, SESSION_COOKIE, verifyPassword } from "@/lib/auth";
import { apiError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { password } = (await request.json()) as { password?: string };
    if (typeof password !== "string" || !(await verifyPassword(password))) {
      return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    }
    const token = await createSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return response;
  } catch (error) {
    return apiError(error, "Invalid request.");
  }
}
