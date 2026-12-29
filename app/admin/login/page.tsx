import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import {
  isEnvPasswordConfigured,
  isFirstRunSetupRequired,
  SESSION_COOKIE,
  verifySession,
} from "@/lib/auth";

export const metadata: Metadata = { title: "Admin Login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const jar = await cookies();
  if (await verifySession(jar.get(SESSION_COOKIE)?.value)) redirect("/admin");

  const envConfigured = isEnvPasswordConfigured();
  const needsSetup = await isFirstRunSetupRequired();

  const hint = envConfigured
    ? "Access is protected by the ADMIN_PASSWORD environment variable in your hosting settings. Credentials are never sent to or stored in the browser."
    : needsSetup
      ? "First-time setup: choose a strong admin password (at least 8 characters). This one-time setup screen locks automatically once saved. Setting ADMIN_PASSWORD in your environment variables always overrides this password."
      : process.env.VERCEL
        ? "Sign in with your configured admin password. Setting ADMIN_PASSWORD in Vercel project settings always overrides the saved password."
        : "Sign in with your admin password. You can update it anytime from Admin → Change Password, or override it by setting ADMIN_PASSWORD in your environment settings.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-50 via-paper to-navy-100 px-4 py-10">
      <LoginForm hint={hint} mode={needsSetup ? "setup" : "login"} />
    </div>
  );
}
