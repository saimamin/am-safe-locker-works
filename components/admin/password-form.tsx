"use client";

import { Eye, EyeOff, KeyRound, LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { apiRequest } from "./api";
import { useToast } from "./toast";
import { Field, InlineNotice, PageHeader, Spinner, inputClass } from "./ui";

function PasswordInput({ id, label, value, onChange, autoComplete }: { id: string; label: string; value: string; onChange: (value: string) => void; autoComplete: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <Field label={label} htmlFor={id}>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          className={`${inputClass} pr-12`}
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-navy-400 transition hover:text-navy-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember-500"
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </Field>
  );
}

export function PasswordForm() {
  const router = useRouter();
  const toast = useToast();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setDone(false);
    if (!current) return setError("Enter your current password.");
    if (next.length < 8) return setError("The new password must be at least 8 characters long.");
    if (next !== confirm) return setError("The new passwords do not match.");
    setBusy(true);
    try {
      await apiRequest<{ ok: true }>(
        "/api/admin/password",
        { method: "POST", body: JSON.stringify({ current, next }) },
        { redirectOnUnauthorized: false },
      );
      setCurrent("");
      setNext("");
      setConfirm("");
      setDone(true);
      toast.success("Password changed. Use it the next time you sign in.");
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not change password.";
      setError(message);
      toast.error(message);
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    try {
      await apiRequest<{ ok: true }>("/api/admin/logout", { method: "POST" });
      toast.success("Signed out successfully.");
      router.replace("/admin/login");
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not sign out.");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Account security"
        title="Change password"
        description="Update the password used to sign in to this admin console."
      />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <form onSubmit={submit} className="card-surface rounded-2xl p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember-500/10 text-ember-600"><KeyRound size={19} /></div>
            <div>
              <h2 className="font-display text-base font-bold text-navy-950">Set a new password</h2>
              <p className="mt-0.5 text-xs text-navy-500">Use at least 8 characters. A longer passphrase is stronger.</p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {error ? <InlineNotice>{error}</InlineNotice> : null}
            {done ? <InlineNotice tone="success">Your password has been updated successfully.</InlineNotice> : null}
            <PasswordInput id="current-password" label="Current password" value={current} onChange={setCurrent} autoComplete="current-password" />
            <PasswordInput id="new-password" label="New password" value={next} onChange={setNext} autoComplete="new-password" />
            <PasswordInput id="confirm-password" label="Confirm new password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
            <p className="text-xs leading-relaxed text-navy-500">
              {next ? `New password length: ${next.length} character${next.length === 1 ? "" : "s"} (minimum 8).` : "Your new password must be at least 8 characters long."}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-ember-500 px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:bg-ember-600 disabled:opacity-60">
              {busy ? <Spinner /> : <KeyRound size={15} />} {busy ? "Updating…" : "Update password"}
            </button>
            <button type="button" onClick={() => { setCurrent(""); setNext(""); setConfirm(""); setError(""); setDone(false); }} className="rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:bg-navy-50">Clear fields</button>
          </div>
        </form>

        <aside className="card-surface h-fit rounded-2xl p-5 sm:p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white"><ShieldCheck size={19} /></div>
          <h2 className="mt-4 font-display text-base font-bold text-navy-950">Security notes</h2>
          <ul className="mt-3 space-y-3 text-xs leading-relaxed text-navy-600">
            <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" />Sessions are signed and stored in an http-only cookie.</li>
            <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" />Changing your password does not require you to sign in again immediately.</li>
            <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" />Use a password you do not share with other accounts.</li>
          </ul>
          <button type="button" onClick={logout} className="mt-6 inline-flex items-center gap-2 rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-bold text-navy-700 transition hover:border-red-300 hover:text-red-600">
            <LogOut size={15} /> Sign out now
          </button>
        </aside>
      </div>
    </>
  );
}
