import { promises as fs } from "node:fs";
import path from "node:path";
import { del, list, put } from "@vercel/blob";

const token = process.env.BLOB_READ_WRITE_TOKEN;
export const usingBlob = Boolean(token);
export const onVercel = Boolean(process.env.VERCEL);

export class StorageUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageUnavailableError";
  }
}

function localPath(key: string): string {
  const resolved = path.resolve(process.cwd(), key);
  const root = path.resolve(process.cwd());
  if (!resolved.startsWith(`${root}${path.sep}`)) throw new Error("Invalid storage key");
  return resolved;
}

function isMissing(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && "code" in error && (error as { code?: string }).code === "ENOENT");
}

async function blobRead(key: string): Promise<string | null> {
  const { blobs } = await list({ prefix: key, limit: 100, token });
  const match = blobs.find((blob) => blob.pathname === key);
  if (!match) return null;
  const response = await fetch(match.url, { cache: "no-store" });
  if (!response.ok) return null;
  return response.text();
}

function unavailable(): StorageUnavailableError {
  return new StorageUnavailableError(
    "Admin changes cannot be saved: set BLOB_READ_WRITE_TOKEN in Vercel project settings (Storage → Blob) and redeploy.",
  );
}

export const storage = {
  async readText(key: string): Promise<string | null> {
    if (usingBlob) {
      try {
        return await blobRead(key);
      } catch (error) {
        console.error(`[storage] Blob read failed for ${key}:`, error);
        return null;
      }
    }
    try {
      return await fs.readFile(localPath(key), "utf8");
    } catch (error) {
      if (isMissing(error)) return null;
      throw error;
    }
  },

  async writeText(key: string, content: string): Promise<void> {
    if (usingBlob) {
      await put(key, content, {
        access: "public",
        allowOverwrite: true,
        token,
        contentType: key.endsWith(".json") ? "application/json" : "text/plain",
        cacheControlMaxAge: 0,
      });
      return;
    }
    if (onVercel) throw unavailable();
    const file = localPath(key);
    await fs.mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await fs.writeFile(tmp, content, "utf8");
    await fs.rename(tmp, file);
  },

  async writeBinary(key: string, bytes: Buffer, contentType: string): Promise<string> {
    if (usingBlob) {
      const result = await put(key, bytes, {
        access: "public",
        allowOverwrite: true,
        token,
        contentType,
      });
      return result.url;
    }
    if (onVercel) throw unavailable();
    const file = localPath(key);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, bytes);
    return `/${key}`;
  },

  async remove(key: string): Promise<void> {
    if (usingBlob) {
      await del(key, { token });
      return;
    }
    if (onVercel) throw unavailable();
    try {
      await fs.unlink(localPath(key));
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  },
};
