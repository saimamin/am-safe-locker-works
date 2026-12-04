import { NextResponse } from "next/server";
import { StorageUnavailableError } from "./storage";

export function apiError(error: unknown, fallback = "Request failed."): NextResponse {
  if (error instanceof StorageUnavailableError) {
    return NextResponse.json({ error: error.message, code: "STORAGE_UNAVAILABLE" }, { status: 503 });
  }
  if (error instanceof Error && error.message) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ error: fallback }, { status: 400 });
}
