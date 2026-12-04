# AM Safe & Locker Works — Motion Website

A premium animated marketing + product catalogue website with a full admin dashboard for managing every product, all site content, uploaded images and customer inquiries.

## Stack

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS 3, Framer Motion, Lucide icons
- Local JSON persistence in `data/db.json` (seeded automatically on first run)
- Cookie-session admin auth with scrypt password hashing and HMAC-signed sessions

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

Admin: http://localhost:3000/admin/login

On the **first login attempt**, the server generates a random admin password and writes it to `data/admin-access.txt`. Read that file to sign in, then change the password from **Admin → Change Password**. The file and password hash are gitignored and never exposed to the browser.

## What admin controls

- **Products**: create, edit, delete, duplicate-ready fields (name, slug, category, short/full description, price or "Get Quote", image upload, gallery, features, specifications, badge, featured, active, sort order)
- **Site content**: hero text, about text, tagline, phones, email, address, social links, credentials — reflected on the public site immediately
- **Inquiries**: review and delete quote requests sent from product pages and the contact page
- **Password**: change admin password securely

## Data & uploads

- `data/db.json` — products, categories, inquiries, site settings (auto-created from seed)
- `data/auth.json` — password salt/hash and session signing secret (private, gitignored)
- `public/uploads/` — images uploaded through admin

To reset to seed data, stop the server and delete `data/db.json`.

## Deploying to Vercel

Import the GitHub repository with **Root Directory** set to the repository root (leave it blank if Vercel asks) and the framework detected as **Next.js**. Vercel builds the default `main` branch.

Set these environment variables in the Vercel project (**Settings → Environment Variables**) and redeploy:

| Variable | Why |
| --- | --- |
| `ADMIN_PASSWORD` | The admin login password. Required on Vercel; the app will not write a generated password there. |
| `SESSION_SECRET` | Long random string used to sign session cookies. Keeps sessions valid across deployments. |
| `BLOB_READ_WRITE_TOKEN` | Token from **Storage → Blob → Create Database**. Enables persistent product/content edits and image uploads. Without it the public site still works, but admin writes return a clear setup error. |
| `NEXT_PUBLIC_SITE_URL` | Your production URL, e.g. `https://your-project.vercel.app`, for social metadata. |

Local development needs none of these: it uses `data/*.json` and `public/uploads/` as before.

## Verification

```bash
npm run typecheck
npm run build
npm start
```

Then browse the public pages and admin dashboard, or use Playwright to capture screenshots.
