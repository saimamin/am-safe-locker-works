# Dark + Light Mode Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add best-in-class dark and light modes to the AM Safe motion website, with navy blue + silver as the main palette and golden as the accent.

**Architecture:** CSS custom-property token sets (`:root` for light, `.dark` for dark) in `app/globals.css`; Tailwind class-based dark mode (`darkMode: ["class"]`); semantic Tailwind color aliases mapped to the CSS variables; React theme provider persisting to localStorage and applying the `dark` class on `<html>`.

**Tech Stack:** Next.js 15 App Router, React 19, Tailwind 3.4, Framer Motion, Lucide.

**Spec:** User request — "add dark and light mode best in this amd add navyblue and silver is main and golden best"

## Global Constraints
- Tailwind dark mode strategy: `["class"]`.
- Main palette: navy blue + silver; accent ("best"): golden.
- Keep public site components on semantic tokens after migration; admin shell may remain dark-only.

## Review Focus
- Hydration mismatch: theme class must be applied pre-hydration via inline script (no FOUC), `<html suppressHydrationWarning>`.
- Contrast: golden accent must meet AA contrast on both navy (dark) and silver (light) backgrounds.
- Token opacity modifiers: avoid opacity suffixes on CSS-var-based semantic colors.

## Tasks

### Task 1: Design tokens + Tailwind config
**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Write the failing test**

```bash
npx tsc --noEmit
```
Expected: FAIL only after Task 2/3 introduce new classes if tokens missing (baseline: PASS before changes).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx tsc --noEmit` → baseline PASS (no theme code yet).

- [ ] **Step 3: Implement tokens and config**

In `tailwind.config.ts`:
- Add `darkMode: ["class"]`.
- Add semantic colors:
  - `background: "var(--bg)"`, `foreground: "var(--foreground)"`, `surface: "var(--surface)"`, `muted: "var(--muted)"`, `border: "var(--border)"`, `accent: "var(--accent)"`.
- Add `gold` scale (golden accent): 300 `#f6cd5f`, 400 `#eeb93e`, 500 `#e09f1d`, 600 `#b87c12`, 700 `#8f5f0d`.

In `app/globals.css`:
- Add `:root` token set (light): bg `#f6f5f2`, elevated/surface `#ffffff`, foreground `#08132a`, muted `#45536b`, border `#d9dee9`, accent golden `#b8860b`.
- Add `.dark` token set: bg `#08132a`, surface `#101f3d`, elevated `#16264a`, foreground `#eef3fb`, muted `#9bb1d4`, border `rgba(155,177,212,.18)`, accent golden `#f0b429`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsc --noEmit` → PASS.

- [ ] **Step 5: Commit**

```bash
git add tailwind.config.ts app/globals.css
git commit -m "feat: add dark light theme design tokens with navy silver palette and golden accent"
```

### Task 2: Theme provider + layout wiring + header toggle
**Files:**
- Create: `components/theme-provider.tsx`
- Create: `components/site/theme-toggle.tsx`
- Modify: `app/layout.tsx`
- Modify: `components/site/site-header.tsx`

- [ ] **Step 1: Write the failing test**

Run: `npx tsc --noEmit` → expected FAIL (theme provider/toggle missing) before implementation.

- [ ] **Step 2: Run test to verify it fails**

Expected: FAIL with missing modules.

- [ ] **Step 3: Implement**

- `components/theme-provider.tsx`: client context provider; state `theme: "dark" | "light"`, resolved; effect applies `document.documentElement.classList.toggle("dark", theme === "dark")` and persists `localStorage.getItem("am-safe-theme")`; listens to `prefers-color-scheme` when no stored value; default `dark`.
- `app/layout.tsx`: wrap children in `<ThemeProvider>`; `<html lang="en" suppressHydrationWarning>`; inline script before body to set class from localStorage/`prefers-color-scheme` (no FOUC).
- `components/site/theme-toggle.tsx`: client button using `useTheme`, Sun/Moon lucide icons, `aria-label="Toggle theme"`, `aria-pressed`/`aria-label` bilingual-safe English label.
- `site-header.tsx`: render toggle in actions row.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx tsc --noEmit` → PASS.

- [ ] **Step 5: Commit**

```bash
git add components/theme-provider.tsx components/site/theme-toggle.tsx app/layout.tsx components/site/site-header.tsx
git commit -m "feat: add theme provider and dark light toggle"
```

### Task 3: Migrate public components to semantic tokens
**Files:** (representative; full set: `components/site/*`, `app/page.tsx`, `app/shop`, `app/about`, `app/contact`, `app/products/[slug]`)

- [ ] **Step 1: Write the failing test**

Run: `npm run build` → baseline PASS (before migration).

- [ ] **Step 2: Run test to verify it fails**

Expected: PASS before migration (no theme code yet).

- [ ] **Step 3: Implement**

Replace theme-surface classes with semantic equivalents across public components:
- `bg-navy-950 text-white` dark hero sections → `bg-background text-foreground`.
- `bg-white` cards → `bg-surface`; `bg-navy-50` → `bg-surface` or keep navy-50 for light only via dark: variants... use semantic.
- `text-navy-*` body text on light → `text-foreground` / `text-muted`; on dark use semantic too.
- Accent usages `bg-ember-500`/`text-ember-*` → `bg-accent`/`text-accent` (golden) where accent is meant.
- Borders: `border-navy-100` → `border-border`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm run build` → PASS with no TS errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: migrate public site to semantic dark light theme tokens"
```

### Task 4: Verify
- Run: `npx tsc --noEmit` → PASS
- Run: `npm run build` → PASS
- Run: `node scripts/smoke.mjs` → 7/7
- Browser: open `/`, toggle to light, check console 0 errors, screenshot.

### Task 5: Commit and push
- Commit and push to main as before.
