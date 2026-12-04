import type { Product } from "./types";

// A product's reference number is the admin-set reference number when present,
// otherwise it falls back to the manufacturer model number.
export function productReferenceNumber(product: Pick<Product, "referenceNumber" | "modelNumber">): string {
  const own = (product.referenceNumber || "").trim();
  if (own) return own;
  const model = (product.modelNumber || "").trim();
  if (model) return model;
  return "";
}
