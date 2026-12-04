"use client";

import { ImagePlus, Link2, Trash2, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { apiRequest } from "./api";
import { useToast } from "./toast";
import { Field, Spinner, inputClass } from "./ui";

const allowed = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const maxBytes = 5 * 1024 * 1024;

export function validateImage(file: File): string | null {
  if (!allowed.includes(file.type) && !/\.(jpe?g|png|webp|svg)$/i.test(file.name)) {
    return "Only JPG, PNG, WEBP or SVG images are allowed.";
  }
  if (file.size > maxBytes) return "Images must be 5 MB or smaller.";
  return null;
}

export async function uploadImage(file: File): Promise<string> {
  const invalid = validateImage(file);
  if (invalid) throw new Error(invalid);
  const form = new FormData();
  form.append("file", file);
  const result = await apiRequest<{ url: string }>("/api/admin/upload", { method: "POST", body: form });
  if (!result?.url) throw new Error("Upload did not return an image URL.");
  return result.url;
}

export function ImageUploader({
  value,
  onChange,
  label = "Image",
  hint = "Upload a JPG, PNG, WEBP or SVG up to 5 MB, or paste an image path below.",
  id,
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  hint?: string;
  id?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const [uploading, setUploading] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      onChange(url);
      setFailed(false);
      toast.success("Image uploaded successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Field label={label} htmlFor={id} hint={hint}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl border border-navy-200 bg-navy-50 sm:w-40">
          {value && !failed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Selected product" className="h-full w-full object-cover" onError={() => setFailed(true)} />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-navy-400">
              <ImagePlus size={22} />
              <span className="text-[11px] font-semibold">No image</span>
            </div>
          )}
          {value ? (
            <button
              type="button"
              onClick={() => { onChange(""); setFailed(false); }}
              className="absolute right-1.5 top-1.5 rounded-lg bg-navy-950/75 p-1.5 text-white transition hover:bg-red-600"
              aria-label="Remove image"
            >
              <Trash2 size={14} />
            </button>
          ) : null}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <input
            id={id}
            type="text"
            value={value}
            onChange={(event) => { onChange(event.target.value); setFailed(false); }}
            placeholder="/uploads/your-image.webp"
            className={inputClass}
          />
          <div className="flex flex-wrap gap-2">
            <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" onChange={handleFile} className="hidden" aria-hidden tabIndex={-1} />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-3.5 py-2 text-xs font-bold text-navy-700 transition hover:border-ember-500 hover:text-ember-600 disabled:opacity-60"
            >
              {uploading ? <Spinner /> : <UploadCloud size={15} />}
              {uploading ? "Uploading…" : "Upload file"}
            </button>
            <span className="inline-flex items-center gap-1.5 self-center text-[11px] font-semibold text-navy-400"><Link2 size={13} /> Paste a path or URL</span>
          </div>
        </div>
      </div>
    </Field>
  );
}
