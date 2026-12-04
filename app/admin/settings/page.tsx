import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { SettingsForm } from "@/components/admin/settings-form";
import { store } from "@/lib/store";
import { requireAdmin } from "../_lib/guard";

export const metadata: Metadata = { title: "Site Content", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const db = await store.read();
  return (
    <AdminShell>
      <SettingsForm initialSettings={db.settings} />
    </AdminShell>
  );
}
