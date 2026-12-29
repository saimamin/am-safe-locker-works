"use client";

export class AdminApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AdminApiError";
    this.status = status;
  }
}

/**
 * Small fetch wrapper for all admin API calls. Sends JSON by default,
 * preserves FormData uploads, surfaces API error messages and sends
 * expired sessions back to the login screen.
 */
export async function apiRequest<T>(
  url: string,
  init: RequestInit = {},
  options: { redirectOnUnauthorized?: boolean } = {},
): Promise<T> {
  const { redirectOnUnauthorized = true } = options;
  const headers = new Headers(init.headers);
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  if (init.body && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (!headers.has("X-Requested-With")) {
    headers.set("X-Requested-With", "XMLHttpRequest");
  }

  const response = await fetch(url, { ...init, headers, cache: "no-store" });
  const text = await response.text();
  let payload: unknown = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const message =
      (payload as { error?: string; message?: string } | null)?.error ||
      (payload as { error?: string; message?: string } | null)?.message ||
      (response.status === 401 ? "Your session has expired." : `Request failed (${response.status}).`);
    if (response.status === 401 && redirectOnUnauthorized && typeof window !== "undefined") {
      window.location.assign("/admin/login");
    }
    throw new AdminApiError(message, response.status);
  }

  return payload as T;
}

export function jsonBody(value: unknown): string {
  return JSON.stringify(value);
}
