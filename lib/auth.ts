import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { storage, StorageUnavailableError, onVercel, usingBlob } from "./storage";

export const SESSION_COOKIE = "amsafe_session";
const SESSION_DAYS = 7;
const AUTH_KEY = "data/auth.json";
const ACCESS_KEY = "data/admin-access.txt";

type AuthConfig = { salt: string; hash: string; secret: string; generatedAt: string };
let configPromise: Promise<AuthConfig> | null = null;

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function envPassword(): string | undefined {
  return process.env.ADMIN_PASSWORD;
}

async function loadConfig(): Promise<AuthConfig> {
  const raw = await storage.readText(AUTH_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as AuthConfig;
      if (parsed.salt && parsed.hash && parsed.secret) return parsed;
    } catch {
      // regenerate below
    }
  }

  const salt = randomBytes(16).toString("hex");
  const secret = randomBytes(32).toString("hex");
  const password = randomBytes(9).toString("base64url");
  const config: AuthConfig = { salt, hash: hashPassword(password, salt), secret, generatedAt: new Date().toISOString() };
  await storage.writeText(AUTH_KEY, JSON.stringify(config, null, 2));
  await storage.writeText(
    ACCESS_KEY,
    `AM Safe & Locker Works — admin access\n\nPassword: ${password}\n\nChange it any time from Admin → Settings.\nThis file is private. Do not commit or share it.\n`,
  );
  console.log(`[admin] Initial password generated. See ${ACCESS_KEY}`);
  return config;
}

function getConfig(): Promise<AuthConfig> {
  if (!configPromise) {
    configPromise = loadConfig().catch((error) => {
      configPromise = null;
      throw error;
    });
  }
  return configPromise;
}

async function secret(): Promise<string> {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  const fromEnv = envPassword();
  if (fromEnv) return createHash("sha256").update(fromEnv).digest("hex");
  return (await getConfig()).secret;
}

function sign(value: string, secretValue: string): string {
  return createHmac("sha256", secretValue).update(value).digest("base64url");
}

export async function verifyPassword(password: string): Promise<boolean> {
  const fromEnv = envPassword();
  if (fromEnv) return safeEqual(password, fromEnv);
  const config = await getConfig();
  return safeEqual(hashPassword(password, config.salt), config.hash);
}

export async function setPassword(newPassword: string): Promise<void> {
  if (envPassword()) {
    throw new Error("The admin password is set by the ADMIN_PASSWORD environment variable. Change it in your hosting settings.");
  }
  if (onVercel && !usingBlob) throw new StorageUnavailableError("Password changes require BLOB_READ_WRITE_TOKEN on Vercel.");
  const config = await getConfig();
  const updated = { ...config, hash: hashPassword(newPassword, config.salt) };
  await storage.writeText(AUTH_KEY, JSON.stringify(updated, null, 2));
  configPromise = Promise.resolve(updated);
  try {
    await storage.writeText(ACCESS_KEY, "AM Safe & Locker Works — admin access\n\nPassword was changed by the administrator.\nNew login credentials are the ones you set in Admin → Settings.\n");
  } catch {
    // non-critical
  }
}

export async function createSession(): Promise<string> {
  const payload = Buffer.from(JSON.stringify({ iat: Date.now(), exp: Date.now() + SESSION_DAYS * 86400000 })).toString("base64url");
  return `${payload}.${sign(payload, await secret())}`;
}

export async function verifySession(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  try {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return false;
    const expected = sign(payload, await secret());
    if (!safeEqual(signature, expected)) return false;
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
