import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { PasswordForm } from "@/components/admin/password-form";
import { requireAdmin } from "../_lib/guard";

export const metadata: Metadata = { title: "Change Password", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPasswordPage() {
  await requireAdmin();
  return (
    <AdminShell>
      <PasswordForm />
    </AdminShell>
  );
}
