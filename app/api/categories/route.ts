import { NextResponse } from "next/server";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = await store.read();
  return NextResponse.json({ categories: db.categories });
}
