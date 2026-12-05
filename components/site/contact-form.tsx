"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const emptyForm: FormState = { name: "", phone: "", email: "", message: "" };

const fieldClass =
  "w-full rounded-xl border border-steel-300 bg-white px-4 py-3.5 text-sm text-navy-950 outline-none transition placeholder:text-steel-400 focus:border-brass-500 focus:ring-2 focus:ring-brass-400/25 dark:border-navy-700 dark:bg-navy-950 dark:text-steel-100 dark:placeholder:text-steel-400";
const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-navy-950/75 dark:text-steel-300";

export function ContactForm({
  productId,
  productName,
  heading,
  subheading,
}: {
  productId?: string;
  productName?: string;
  heading?: string;
  subheading?: string;
}) {
  const uid = useId();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const update = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, productId: productId || "" }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error || "We could not send your inquiry. Please try again.");
      setStatus("success");
      setForm(emptyForm);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card-surface flex min-h-[420px] flex-col items-center justify-center p-10 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brass-400 text-navy-950 shadow-glow">
          <Check className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-navy-950 dark:text-steel-50">
          Inquiry received
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-steel-700 dark:text-steel-300">
          Thank you. Our team will contact you to discuss your requirements and share a quote.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-outline-dark mt-7"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface p-6 sm:p-9">
      {heading || subheading ? (
        <div className="mb-7">
          {heading ? (
            <h3 className="font-display text-2xl font-bold text-navy-950 dark:text-steel-50">{heading}</h3>
          ) : null}
          {subheading ? (
            <p className="mt-2 text-sm leading-relaxed text-steel-700 dark:text-steel-300">{subheading}</p>
          ) : null}
        </div>
      ) : null}

      {productName ? (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-brass-400/50 bg-brass-300/20 px-4 py-3 dark:bg-brass-500/10">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-brass-700 dark:text-brass-300">
            Product inquiry
          </span>
          <span className="text-right text-sm font-bold text-navy-950 dark:text-steel-50">
            {productName}
          </span>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>Your name *</label>
          <input
            id={`${uid}-name`}
            required
            maxLength={120}
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            className={fieldClass}
            placeholder="Full name"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelClass}>Phone *</label>
          <input
            id={`${uid}-phone`}
            required
            maxLength={60}
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            className={fieldClass}
            placeholder="0300-0000000"
            autoComplete="tel"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-email`} className={labelClass}>Email (optional)</label>
          <input
            id={`${uid}-email`}
            type="email"
            maxLength={160}
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            className={fieldClass}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={labelClass}>Message *</label>
          <textarea
            id={`${uid}-message`}
            required
            rows={5}
            maxLength={4000}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
            className={`${fieldClass} resize-y`}
            placeholder={
              productName
                ? `Tell us the quantity and size you need for the ${productName}.`
                : "Tell us what you need — product, quantity, size and delivery location."
            }
          />
        </div>
      </div>

      {status === "error" ? (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-navy mt-7 w-full disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4 text-brass-400 dark:text-navy-950" aria-hidden="true" />
            {productId ? "Request a Quote" : "Send Inquiry"}
            <ArrowUpRight className="h-4 w-4 text-brass-400 dark:text-navy-950" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-4 text-center text-xs text-steel-600 dark:text-steel-400">
        No obligation — we will confirm details and pricing with you directly.
      </p>
    </form>
  );
}
