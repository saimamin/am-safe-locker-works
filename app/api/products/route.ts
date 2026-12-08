import { NextResponse } from "next/server";
import { matchesCategoryFilter } from "@/lib/homepage-catalog";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.toLowerCase();
  const featured = searchParams.get("featured") === "true";
  const q = searchParams.get("q")?.toLowerCase().trim();
  const all = await store.listProducts();
  const products = all
    .filter((p) => p.active)
    .filter((p) => !category || matchesCategoryFilter(p.categoryId, category) || p.slug === category)
    .filter((p) => !featured || p.featured)
    .filter(
      (p) =>
        !q ||
        `${p.name} ${p.shortDescription} ${p.description} ${p.modelNumber ?? ""}`
          .toLowerCase()
          .includes(q),
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);
  return NextResponse.json({ products });
}
