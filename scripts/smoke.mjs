// Basic end-to-end API smoke check. Run while `npm start` or `npm run dev` is serving on :3000.
const base = process.env.BASE_URL || "http://localhost:3000";
const results = [];

async function check(name, path, init, validate) {
  try {
    const response = await fetch(`${base}${path}`, init);
    const text = await response.text();
    let body;
    try { body = JSON.parse(text); } catch { body = text; }
    const ok = validate ? validate(response, body) : response.ok;
    results.push({ name, ok, status: response.status });
    if (!ok) console.error(`FAIL ${name}: ${response.status} ${text.slice(0, 200)}`);
  } catch (error) {
    results.push({ name, ok: false, status: 0 });
    console.error(`FAIL ${name}: ${error.message}`);
  }
}

await check("public home", "/", undefined, (r, b) => r.ok && typeof b === "string" && b.includes("AM Safe"));
await check("public products", "/api/products", undefined, (r, b) => r.ok && Array.isArray(b.products) && b.products.length > 0);
await check("public categories", "/api/categories", undefined, (r, b) => r.ok && Array.isArray(b.categories) && b.categories.length === 5);
await check("public settings", "/api/settings", undefined, (r, b) => r.ok && typeof b.brandName === "string");
await check("admin products blocked", "/api/admin/products", undefined, (r) => r.status === 401);
await check("admin settings blocked", "/api/admin/settings", undefined, (r) => r.status === 401);
await check("inquiry validation", "/api/inquiries", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "x" }) }, (r) => r.status === 400);

const passed = results.filter((r) => r.ok).length;
console.log(`${passed}/${results.length} checks passed`);
process.exit(passed === results.length ? 0 : 1);
