import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin Login", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const jar = await cookies();
  if (await verifySession(jar.get(SESSION_COOKIE)?.value)) redirect("/admin");

  const hint = process.env.ADMIN_PASSWORD
    ? "Access: the password is set by the ADMIN_PASSWORD environment variable in your hosting settings. The password is never sent to or stored in the browser."
    : process.env.VERCEL
      ? "Set ADMIN_PASSWORD in your Vercel project settings to sign in. For persistent product edits, also add BLOB_READ_WRITE_TOKEN from Vercel Blob storage."
      : "First-time access: the initial password is generated locally on the server and written to data/admin-access.txt on the first login attempt. Change it from Admin → Change Password.";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-50 via-paper to-navy-100 px-4 py-10">
      <LoginForm hint={hint} />
    </div>
  );
}
