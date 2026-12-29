import { NextResponse } from "next/server";
import {
  createSession,
  isFirstRunSetupRequired,
  isTrustedOrigin,
  sessionCookieOptions,
  SESSION_COOKIE,
  verifyPassword,
} from "@/lib/auth";
import { apiError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  try {
    if (await isFirstRunSetupRequired()) {
      return NextResponse.json(
        { error: "First-time setup required. Please create your admin password first." },
        { status: 409 },
      );
    }
    const { password } = (await request.json()) as { password?: string };
    if (typeof password !== "string" || !(await verifyPassword(password))) {
      return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    }
    const token = await createSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions(undefined, request));
    return response;
  } catch (error) {
    return apiError(error, "Invalid request.");
  }
}
