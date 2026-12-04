import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { InquiriesManager } from "@/components/admin/inquiries-manager";
import { store } from "@/lib/store";
import { requireAdmin } from "../_lib/guard";

export const metadata: Metadata = { title: "Inquiries", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  await requireAdmin();
  const db = await store.read();
  return (
    <AdminShell>
      <InquiriesManager
        initialInquiries={db.inquiries}
        products={db.products.map(({ id, name, slug }) => ({ id, name, slug }))}
      />
    </AdminShell>
  );
}
