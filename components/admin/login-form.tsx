"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { apiRequest } from "./api";
import { InlineNotice, Spinner } from "./ui";

export function LoginForm({
  hint,
  mode = "login",
}: {
  hint?: string;
  mode?: "setup" | "login";
}) {
  const router = useRouter();
  const isSetup = mode === "setup";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (isSetup) {
      if (password.length < 8) {
        setError("Create a password with at least 8 characters.");
        return;
      }
      if (password !== confirm) {
        setError("Passwords do not match.");
        return;
      }
      setBusy(true);
      try {
        await apiRequest<{ ok: true }>(
          "/api/admin/setup",
          { method: "POST", body: JSON.stringify({ password, confirm }) },
          { redirectOnUnauthorized: false },
        );
        router.replace("/admin");
        router.refresh();
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Unable to complete setup. Please try again.");
        setBusy(false);
      }
      return;
    }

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
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-gold-500/20 blur-3xl" aria-hidden />
        <div className="relative">
          <img src="/assets/logo-light.png" alt="AM Safe & Locker Works" className="h-12 w-auto object-contain" />
          <p className="mt-9 font-display text-2xl font-bold leading-tight tracking-tight">
            {isSetup
              ? "Claim your admin console securely."
              : "Control every part of your site from one place."}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
            {isSetup
              ? "Set your initial password once. It is hashed safely on the server and never stored as plain text."
              : "Products, content, inquiries and security — all in a single secure console."}
          </p>
        </div>
        <div className="relative space-y-3 text-sm text-white/70">
          <p className="flex items-center gap-3">
            <ShieldCheck size={17} className="text-gold-400" /> Signed sessions, http-only cookies
          </p>
          <p className="flex items-center gap-3">
            <KeyRound size={17} className="text-gold-400" />{" "}
            {isSetup ? "One-time setup locks automatically" : "Password can be changed any time"}
          </p>
        </div>
      </div>

      <div className="px-6 py-8 sm:px-10 sm:py-10">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-xs font-bold text-navy-700 transition hover:border-gold-500 hover:bg-navy-50 hover:text-navy-950"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Homepage
          </Link>
          <img src="/assets/logo.png" alt="AM Safe & Locker Works" className="h-8 w-auto object-contain md:hidden" />
        </div>
        <p className="eyebrow">{isSetup ? "First-time setup" : "Restricted access"}</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy-950 sm:text-3xl">
          {isSetup ? "Create admin password" : "Administrator login"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-navy-500">
          {isSetup
            ? "Choose the password used to manage products, inquiries, and settings for AM Safe & Locker Works."
            : "Enter your password to manage the AM Safe & Locker Works website."}
        </p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy-600">
              {isSetup ? "New password" : "Password"}
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={visible ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={isSetup ? "new-password" : "current-password"}
                autoFocus
                required
                minLength={isSetup ? 8 : undefined}
                placeholder={isSetup ? "Minimum 8 characters" : "••••••••••••"}
                className="w-full rounded-xl border border-navy-200 bg-white px-4 py-3 pr-12 text-sm font-medium text-navy-950 outline-none transition placeholder:text-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/15"
              />
              <button
                type="button"
                onClick={() => setVisible((current) => !current)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-navy-400 transition hover:text-navy-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-500"
                aria-label={visible ? "Hide password" : "Show password"}
              >
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {isSetup ? (
            <div>
              <label htmlFor="admin-password-confirm" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy-600">
                Confirm password
              </label>
              <input
                id="admin-password-confirm"
                type={visible ? "text" : "password"}
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                autoComplete="new-password"
                required
                minLength={8}
                placeholder="Re-enter your password"
                className="w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm font-medium text-navy-950 outline-none transition placeholder:text-navy-300 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/15"
              />
            </div>
          ) : null}

          {error ? <InlineNotice>{error}</InlineNotice> : null}

          <button type="submit" disabled={busy} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70">
            {busy ? <Spinner /> : null}
            {busy
              ? isSetup
                ? "Saving password…"
                : "Signing in…"
              : isSetup
                ? "Save password & enter dashboard"
                : "Enter dashboard"}
            {!busy ? <ArrowRight size={17} /> : null}
          </button>
        </form>

        <div className="mt-8 rounded-xl border border-navy-100 bg-navy-50/70 px-4 py-3.5">
          <p className="text-xs leading-relaxed text-navy-600">{hint}</p>
        </div>
      </div>
    </motion.div>
  );
}
