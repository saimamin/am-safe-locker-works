import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { storage, StorageUnavailableError, onVercel, usingBlob } from "./storage";

export const SESSION_COOKIE = "amsafe_session";
const SESSION_DAYS = 7;
const AUTH_KEY = "data/auth.json";

type AuthConfig = { salt: string; hash: string; secret: string; generatedAt: string };

let cachedConfig: AuthConfig | null = null;
let setupLock: Promise<unknown> = Promise.resolve();
let ephemeralSecret: string | null = null;

export class AdminAlreadyConfiguredError extends Error {
  constructor(message = "Admin password has already been configured.") {
    super(message);
    this.name = "AdminAlreadyConfiguredError";
  }
}

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString("hex");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function envPassword(): string | undefined {
  const value = process.env.ADMIN_PASSWORD;
  return value && value.trim().length > 0 ? value : undefined;
}

async function readSavedConfig(): Promise<AuthConfig | null> {
  if (cachedConfig) return cachedConfig;
  const raw = await storage.readText(AUTH_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<AuthConfig>;
    if (
      typeof parsed.salt === "string" &&
      parsed.salt.length > 0 &&
      typeof parsed.hash === "string" &&
      parsed.hash.length > 0 &&
      typeof parsed.secret === "string" &&
      parsed.secret.length > 0
    ) {
      cachedConfig = {
        salt: parsed.salt,
        hash: parsed.hash,
        secret: parsed.secret,
        generatedAt: typeof parsed.generatedAt === "string" ? parsed.generatedAt : new Date().toISOString(),
      };
      return cachedConfig;
    }
  } catch {
    return null;
  }
  return null;
}

async function secret(): Promise<string> {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length > 0) {
    return process.env.SESSION_SECRET;
  }
  const fromEnv = envPassword();
  if (fromEnv) return createHash("sha256").update(fromEnv).digest("hex");
  const saved = await readSavedConfig();
  if (saved) return saved.secret;
  if (!ephemeralSecret) ephemeralSecret = randomBytes(32).toString("hex");
  return ephemeralSecret;
}

function sign(value: string, secretValue: string): string {
  return createHmac("sha256", secretValue).update(value).digest("base64url");
}

export async function isFirstRunSetupRequired(): Promise<boolean> {
  if (envPassword()) return false;
  const saved = await readSavedConfig();
  return saved === null;
}

export function isEnvPasswordConfigured(): boolean {
  return Boolean(envPassword());
}

export async function claimInitialPassword(newPassword: string): Promise<void> {
  if (newPassword.length < 8) {
    throw new Error("Admin password must be at least 8 characters long.");
  }

  const run = setupLock.then(async () => {
    if (envPassword()) {
      throw new AdminAlreadyConfiguredError(
        "ADMIN_PASSWORD is already configured via environment variables.",
      );
    }
    if (onVercel && !usingBlob) {
      throw new StorageUnavailableError(
        "Set ADMIN_PASSWORD in your hosting environment settings (or add BLOB_READ_WRITE_TOKEN) to complete setup.",
      );
    }
    // Re-read from storage inside lock to guard against concurrent claims.
    cachedConfig = null;
    const existing = await readSavedConfig();
    if (existing) {
      throw new AdminAlreadyConfiguredError("Admin password has already been set up. Please sign in.");
    }

    const salt = randomBytes(16).toString("hex");
    const signingSecret = randomBytes(32).toString("hex");
    const config: AuthConfig = {
      salt,
      hash: hashPassword(newPassword, salt),
      secret: signingSecret,
      generatedAt: new Date().toISOString(),
    };
    await storage.writeText(AUTH_KEY, JSON.stringify(config, null, 2));
    cachedConfig = config;
  });

  setupLock = run.catch(() => undefined);
  return run;
}

export async function verifyPassword(password: string): Promise<boolean> {
  const fromEnv = envPassword();
  if (fromEnv) return safeEqual(password, fromEnv);
  const config = await readSavedConfig();
  if (!config) return false;
  return safeEqual(hashPassword(password, config.salt), config.hash);
}

export async function setPassword(newPassword: string): Promise<void> {
  if (envPassword()) {
    throw new Error(
      "The admin password is set by the ADMIN_PASSWORD environment variable. Change it in your hosting settings.",
    );
  }
  if (onVercel && !usingBlob) {
    throw new StorageUnavailableError("Password changes require BLOB_READ_WRITE_TOKEN on Vercel.");
  }
  const config = await readSavedConfig();
  if (!config) {
    throw new Error("Admin password has not been set up yet.");
  }
  const updated: AuthConfig = {
    ...config,
    salt: randomBytes(16).toString("hex"),
    hash: "",
    generatedAt: new Date().toISOString(),
  };
  updated.hash = hashPassword(newPassword, updated.salt);
  await storage.writeText(AUTH_KEY, JSON.stringify(updated, null, 2));
  cachedConfig = updated;
}

export async function createSession(): Promise<string> {
  const payload = Buffer.from(
    JSON.stringify({ iat: Date.now(), exp: Date.now() + SESSION_DAYS * 86400000 }),
  ).toString("base64url");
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

export function isTrustedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const expectedHost = (
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      ""
    )
      .split(",")[0]
      .trim()
      .toLowerCase();
    if (!expectedHost) return false;
    return originHost === expectedHost;
  } catch {
    return false;
  }
}

export async function isAdminRequest(request: Request): Promise<boolean> {
  return verifySession(parseCookies(request.headers.get("cookie"))[SESSION_COOKIE]);
}

function isHttpsRequest(request?: Request): boolean {
  if (!request) return process.env.NODE_ENV === "production";
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim().toLowerCase() === "https";
  return request.url.startsWith("https:");
}

export function sessionCookieOptions(maxAgeSeconds = SESSION_DAYS * 86400, request?: Request) {
  const secure = isHttpsRequest(request);
  return {
    httpOnly: true,
    sameSite: secure ? ("none" as const) : ("lax" as const),
    secure,
    ...(secure ? { partitioned: true } : {}),
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
