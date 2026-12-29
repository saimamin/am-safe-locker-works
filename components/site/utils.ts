/** Helpers shared by public-facing components. */

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "https://wa.me/923071724246";
  if (/^https?:\/\//i.test(trimmed) || /^wa\.me\//i.test(trimmed)) return trimmed;
  const digits = trimmed.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? `92${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export function whatsappOrderHref(message: string, phone = "03071724246"): string {
  const digits = phone.replace(/\D/g, "");
  const normalized = digits.startsWith("0")
    ? `92${digits.slice(1)}`
    : digits.startsWith("92")
      ? digits
      : "923071724246";
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

