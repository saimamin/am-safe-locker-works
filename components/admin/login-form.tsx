"use client";

import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { apiRequest } from "./api";
import { InlineNotice, Spinner } from "./ui";

export function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!password) {
      setError("Enter the admin password to continue.");
      return;
    }
    setBusy(true);
    try {
      await apiRequest<{ ok: true }>(
        "/api/admin/login",
        { method: "POST", body: JSON.stringify({ password }) },
        { redirectOnUnauthorized: false },
      );
      router.replace("/admin");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to sign in. Please try again.");
      setPassword("");
      setBusy(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="grid w-full max-w-4xl overflow-hidden rounded-[28px] border border-navy-100 bg-white shadow-lift md:grid-cols-[0.9fr_1.1fr]"
    >
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-[#050b18] p-9 text-white md:flex">
        <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-ember-500/20 blur-3xl" aria-hidden />
        <div className="relative">
          <div className="inline-flex items-center gap-3 rounded-2xl bg-white p-2.5">
            <img src="/assets/logo.svg" alt="AM Safe & Locker Works" className="h-9 w-28 object-contain" />
          </div>
          <p className="mt-9 font-display text-2xl font-bold leading-tight tracking-tight">Control every part of your site from one place.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
            Products, content, inquiries and security — all in a single secure console.
          </p>
        </div>
        <div className="relative space-y-3 text-sm text-white/70">
          <p className="flex items-center gap-3"><ShieldCheck size={17} className="text-ember-400" /> Signed sessions, http-only cookies</p>
          <p className="flex items-center gap-3"><KeyRound size={17} className="text-ember-400" /> Password can be changed any time</p>
        </div>
      </div>

      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <div className="mb-8 flex items-center gap-2.5 md:hidden">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <img src="/assets/logo.svg" alt="AM Safe & Locker Works" className="h-8 w-24 object-contain" />
          </div>
        </div>
        <p className="eyebrow">Restricted access</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">Administrator login</h1>
        <p className="mt-2 text-sm leading-relaxed text-navy-500">Enter your password to manage the AM Safe website.</p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy-600">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={visible ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                autoFocus
                required
                placeholder="••••••••••••"
                className="w-full rounded-xl border border-navy-200 bg-white px-4 py-3 pr-12 text-sm font-medium text-navy-950 outline-none transition placeholder:text-navy-300 focus:border-ember-500 focus:ring-2 focus:ring-ember-500/15"
              />
              <button
                type="button"
                onClick={() => setVisible((current) => !current)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-navy-400 transition hover:text-navy-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ember-500"
                aria-label={visible ? "Hide password" : "Show password"}
              >
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error ? <InlineNotice>{error}</InlineNotice> : null}

          <button type="submit" disabled={busy} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
            {busy ? <Spinner /> : null}
            {busy ? "Signing in…" : "Enter dashboard"}
            {!busy ? <ArrowRight size={17} /> : null}
          </button>
        </form>

        <div className="mt-8 rounded-xl border border-navy-100 bg-navy-50/70 px-4 py-3.5">
          <p className="text-xs leading-relaxed text-navy-600">
            <strong className="font-bold text-navy-800">First-time access:</strong> the initial password is generated locally on the server and stored in{" "}
            <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px] text-navy-800">data/admin-access.txt</code> on the first login attempt. It is never read or displayed in the browser. Change it from Admin → Change Password.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
