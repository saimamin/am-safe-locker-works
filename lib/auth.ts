import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";

export const SESSION_COOKIE = "amsafe_session";
const SESSION_DAYS = 7;
const AUTH_FILE = path.join(process.cwd(), "data", "auth.json");
const ACCESS_FILE = path.join(process.cwd(), "data", "admin-access.txt");

type AuthConfig = { salt: string; hash: string; secret: string; generatedAt: string };
let configPromise: Promise<AuthConfig> | null = null;

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString("hex");
}

async function loadConfig(): Promise<AuthConfig> {
  try {
    const raw = await fs.readFile(AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as AuthConfig;
    if (parsed.salt && parsed.hash && parsed.secret) return parsed;
  } catch {
    // create below
  }

  const salt = randomBytes(16).toString("hex");
  const secret = randomBytes(32).toString("hex");
  const password = randomBytes(9).toString("base64url");
  const config: AuthConfig = { salt, hash: hashPassword(password, salt), secret, generatedAt: new Date().toISOString() };
  await fs.mkdir(path.dirname(AUTH_FILE), { recursive: true });
  await fs.writeFile(AUTH_FILE, JSON.stringify(config, null, 2), "utf8");
  await fs.writeFile(
    ACCESS_FILE,
    `AM Safe & Locker Works — admin access\n\nPassword: ${password}\n\nChange it any time from Admin → Settings.\nThis file is private. Do not commit or share it.\n`,
    { encoding: "utf8", mode: 0o600 },
  );
  console.log(`[admin] Initial password generated. See ${ACCESS_FILE}`);
  return config;
}

function getConfig(): Promise<AuthConfig> {
  if (!configPromise) configPromise = loadConfig().catch((error) => {
    configPromise = null;
    throw error;
  });
  return configPromise;
}

function sign(value: string, secret: string): string {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export async function verifyPassword(password: string): Promise<boolean> {
  const config = await getConfig();
  const candidate = Buffer.from(hashPassword(password, config.salt), "hex");
  const stored = Buffer.from(config.hash, "hex");
  return candidate.length === stored.length && timingSafeEqual(candidate, stored);
}

export async function setPassword(newPassword: string): Promise<void> {
  const config = await getConfig();
  const updated = { ...config, hash: hashPassword(newPassword, config.salt) };
  await fs.mkdir(path.dirname(AUTH_FILE), { recursive: true });
  await fs.writeFile(AUTH_FILE, JSON.stringify(updated, null, 2), "utf8");
  configPromise = Promise.resolve(updated);
  try {
    await fs.writeFile(ACCESS_FILE, `AM Safe & Locker Works — admin access\n\nPassword was changed by the administrator.\nNew login credentials are the ones you set in Admin → Settings.\n`, "utf8");
  } catch {
    // non-critical
  }
}

export async function createSession(): Promise<string> {
  const config = await getConfig();
  const payload = Buffer.from(JSON.stringify({ iat: Date.now(), exp: Date.now() + SESSION_DAYS * 86400000 })).toString("base64url");
  return `${payload}.${sign(payload, config.secret)}`;
}

export async function verifySession(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const config = await getConfig();
  const expected = sign(payload, config.secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: number };
    return typeof data.exp === "number" && data.exp > Date.now();
  } catch {
    return false;
  }
}

export function parseCookies(header: string | null): Record<string, string> {
  const result: Record<string, string> = {};
  if (!header) return result;
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    result[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return result;
}

export async function isAdminRequest(request: Request): Promise<boolean> {
  return verifySession(parseCookies(request.headers.get("cookie"))[SESSION_COOKIE]);
}

export function sessionCookieOptions(maxAgeSeconds = SESSION_DAYS * 86400) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
