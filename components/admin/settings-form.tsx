"use client";

import { Eye, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { SiteSettings } from "@/lib/types";
import { apiRequest } from "./api";
import { useToast } from "./toast";
import { Badge, Field, InlineNotice, PageHeader, Spinner, inputClass } from "./ui";

function ListEditor({
  values,
  onChange,
  label,
  hint,
  placeholder,
  addLabel,
  type = "text",
}: {
  values: string[];
  onChange: (next: string[]) => void;
  label: string;
  hint: string;
  placeholder: string;
  addLabel: string;
  type?: string;
}) {
  return (
    <div>
      <p className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy-600">{label}</p>
      <p className="mb-3 text-xs text-navy-500">{hint}</p>
      <div className="space-y-2">
        {values.map((value, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type={type}
              aria-label={`${label} ${index + 1}`}
              className={inputClass}
              value={value}
              placeholder={placeholder}
              onChange={(event) => onChange(values.map((item, i) => (i === index ? event.target.value : item)))}
            />
            <button
              type="button"
              onClick={() => onChange(values.filter((_, i) => i !== index))}
              className="rounded-xl border border-navy-200 p-2.5 text-navy-400 transition hover:border-red-300 hover:text-red-600"
              aria-label={`Remove ${label} ${index + 1}`}
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...values, ""])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-navy-200 px-3 py-2 text-xs font-bold text-navy-600 transition hover:border-ember-500 hover:text-ember-600"
        >
          <Plus size={14} /> {addLabel}
        </button>
      </div>
    </div>
  );
}

export function SettingsForm({ initialSettings }: { initialSettings: SiteSettings }) {
  const toast = useToast();
  const [values, setValues] = useState<SiteSettings>(initialSettings);
  const [saved, setSaved] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const dirty = useMemo(() => JSON.stringify(values) !== JSON.stringify(saved), [values, saved]);
  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => setValues((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!values.brandName.trim()) {
      setError("Brand name is required.");
      return;
    }
    if (!values.phones.some((phone) => phone.trim())) {
      setError("Add at least one phone number.");
      return;
    }
    setSaving(true);
    try {
      const result = await apiRequest<Partial<SiteSettings> & { settings?: SiteSettings }>("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify({
          ...values,
          phones: values.phones.map((phone) => phone.trim()).filter(Boolean),
          credentials: values.credentials.map((item) => item.trim()).filter(Boolean),
        }),
      });
      const updated: SiteSettings = { ...values, ...(result.settings || result) };
      setValues(updated);
      setSaved(updated);
      toast.success("Site content saved. Changes are live now.");
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not save site content.";
      setError(message);
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Settings & content"
        title="Site content"
        description="Edit the words, contact details and credentials shown across the public website."
        actions={
          <>
            {dirty ? <Badge tone="ember">Unsaved changes</Badge> : null}
            <button
              type="button"
              onClick={() => { setValues(saved); setError(""); }}
              disabled={!dirty || saving}
              className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:bg-navy-50 disabled:opacity-50"
            >
              <RotateCcw size={15} /> Reset
            </button>
            <button
              type="submit"
              form="admin-settings-form"
              disabled={!dirty || saving}
              className="inline-flex items-center gap-2 rounded-xl bg-ember-500 px-4 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-ember-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? <Spinner /> : <Save size={15} />} {saving ? "Saving…" : "Save changes"}
            </button>
          </>
        }
      />

      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-steel-300 bg-steel-100 px-5 py-4 text-sm text-navy-950">
        <Eye size={18} className="mt-0.5 shrink-0 text-steel-700" />
        <p><strong className="font-bold">Live preview:</strong> saved changes appear on the public site immediately. Open the website in another tab to review the result.</p>
      </div>

      <form id="admin-settings-form" onSubmit={submit} className="grid gap-5 xl:grid-cols-2">
        {error ? <div className="xl:col-span-2"><InlineNotice>{error}</InlineNotice></div> : null}

        <section className="card-surface rounded-2xl p-5 sm:p-6 xl:col-span-2">
          <h2 className="font-display text-base font-bold text-navy-950">Brand &amp; hero</h2>
          <p className="mt-1 text-xs text-navy-500">The first thing visitors see on the homepage.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Brand name" htmlFor="brand-name" required><input id="brand-name" className={inputClass} value={values.brandName} onChange={(event) => set("brandName", event.target.value)} /></Field>
            <Field label="Tagline" htmlFor="brand-tagline"><input id="brand-tagline" className={inputClass} value={values.tagline} onChange={(event) => set("tagline", event.target.value)} /></Field>
            <Field label="Hero eyebrow" htmlFor="hero-eyebrow" hint="Small line above the hero title."><input id="hero-eyebrow" className={inputClass} value={values.heroEyebrow} onChange={(event) => set("heroEyebrow", event.target.value)} /></Field>
            <Field label="Hero accent" htmlFor="hero-accent" hint="Highlighted part of the hero headline."><input id="hero-accent" className={inputClass} value={values.heroAccent} onChange={(event) => set("heroAccent", event.target.value)} /></Field>
            <Field label="Hero title" htmlFor="hero-title"><input id="hero-title" className={inputClass} value={values.heroTitle} onChange={(event) => set("heroTitle", event.target.value)} /></Field>
            <Field label="Hero description" htmlFor="hero-description" className="sm:col-span-2"><textarea id="hero-description" rows={4} className={`${inputClass} resize-y`} value={values.heroDescription} onChange={(event) => set("heroDescription", event.target.value)} /></Field>
          </div>
        </section>

        <section className="card-surface rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-navy-950">About section</h2>
          <p className="mt-1 text-xs text-navy-500">Your company story on the homepage and about area.</p>
          <div className="mt-5 space-y-4">
            <Field label="About title" htmlFor="about-title"><input id="about-title" className={inputClass} value={values.aboutTitle} onChange={(event) => set("aboutTitle", event.target.value)} /></Field>
            <Field label="About body" htmlFor="about-body"><textarea id="about-body" rows={8} className={`${inputClass} resize-y`} value={values.aboutBody} onChange={(event) => set("aboutBody", event.target.value)} /></Field>
          </div>
        </section>

        <section className="card-surface rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-navy-950">Contact details</h2>
          <p className="mt-1 text-xs text-navy-500">Used in the header, contact section and footer.</p>
          <div className="mt-5 space-y-5">
            <ListEditor
              values={values.phones}
              onChange={(next) => set("phones", next)}
              label="Phone numbers"
              hint="Add as many numbers as you need — they appear in order."
              placeholder="0300-1234567"
              addLabel="Add phone number"
              type="tel"
            />
            <Field label="Email" htmlFor="site-email"><input id="site-email" type="email" className={inputClass} value={values.email} onChange={(event) => set("email", event.target.value)} /></Field>
            <Field label="Address" htmlFor="site-address"><textarea id="site-address" rows={3} className={`${inputClass} resize-y`} value={values.address} onChange={(event) => set("address", event.target.value)} /></Field>
          </div>
        </section>

        <section className="card-surface rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-navy-950">Social &amp; links</h2>
          <p className="mt-1 text-xs text-navy-500">Buttons linking visitors to your profiles.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Facebook URL" htmlFor="site-facebook"><input id="site-facebook" type="url" className={inputClass} value={values.facebook} onChange={(event) => set("facebook", event.target.value)} placeholder="https://www.facebook.com/…" /></Field>
            <Field label="WhatsApp URL" htmlFor="site-whatsapp"><input id="site-whatsapp" type="url" className={inputClass} value={values.whatsapp} onChange={(event) => set("whatsapp", event.target.value)} placeholder="https://wa.me/…" /></Field>
          </div>
        </section>

        <section className="card-surface rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-navy-950">Credentials</h2>
          <p className="mt-1 text-xs text-navy-500">Certifications and memberships displayed as trust indicators.</p>
          <div className="mt-5">
            <ListEditor
              values={values.credentials}
              onChange={(next) => set("credentials", next)}
              label="Credential list"
              hint="One credential per row."
              placeholder="ISO 9001:2008 Certified"
              addLabel="Add credential"
            />
          </div>
        </section>
      </form>
    </>
  );
}
