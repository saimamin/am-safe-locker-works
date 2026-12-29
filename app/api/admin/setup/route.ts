import { NextResponse } from "next/server";
import {
  AdminAlreadyConfiguredError,
  claimInitialPassword,
  createSession,
  isTrustedOrigin,
  sessionCookieOptions,
  SESSION_COOKIE,
} from "@/lib/auth";
import { apiError } from "@/lib/api-error";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }
  try {
    const body = (await request.json()) as { password?: unknown; confirm?: unknown };
    const password = typeof body.password === "string" ? body.password : "";
    const confirm = typeof body.confirm === "string" ? body.confirm : "";

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Admin password must be at least 8 characters long." },
        { status: 400 },
      );
    }
    if (confirm && password !== confirm) {
      return NextResponse.json({ error: "Passwords do not match." }, { status: 400 });
    }

    await claimInitialPassword(password);
    const token = await createSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions(undefined, request));
    return response;
  } catch (error) {
    if (error instanceof AdminAlreadyConfiguredError) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    return apiError(error, "Could not complete first-time admin setup.");
  }
}
