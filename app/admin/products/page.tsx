import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { ProductsManager } from "@/components/admin/products-manager";
import { store } from "@/lib/store";
import { requireAdmin } from "../_lib/guard";

export const metadata: Metadata = { title: "Products", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  await requireAdmin();
  const db = await store.read();
  return (
    <AdminShell>
      <ProductsManager initialProducts={db.products} categories={db.categories} />
    </AdminShell>
  );
}
