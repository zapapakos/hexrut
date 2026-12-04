import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const COOKIE_NAME = "hexrut_admin_session";
const SESSION_SECONDS = 8 * 60 * 60;

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

/**
 * Read a secret at request time.
 * OpenNext exposes Worker bindings through getCloudflareContext().env.
 * Cloudflare also exposes runtime secrets on process.env when
 * nodejs_compat_populate_process_env is enabled.
 */
function runtimeSetting(name: string): string | undefined {
  try {
    const context = getCloudflareContext();
    const boundValue = (context.env as unknown as Record<string, unknown>)[name];
    if (typeof boundValue === "string" && boundValue.length > 0) return boundValue;
  } catch {
    // The Cloudflare context is unavailable during ordinary local Node.js execution.
  }

  try {
    const processValue = (process.env as Record<string, string | undefined>)[name];
    if (typeof processValue === "string" && processValue.length > 0) return processValue;
  } catch {
    // Keep the caller's configuration check explicit and safe.
  }

  return undefined;
}

export function getAdminConfig() {
  const username = runtimeSetting("HEXRUT_ADMIN_USERNAME");
  const passwordHash = runtimeSetting("HEXRUT_ADMIN_PASSWORD_HASH");
  const secret = runtimeSetting("HEXRUT_SESSION_SECRET");
  if (!username || !passwordHash || !secret || secret.length < 32) return null;
  const [salt, hash] = passwordHash.split(":");
  if (!salt || !hash || !/^[a-f0-9]{128}$/i.test(hash)) return null;
  return { username, salt, hash, secret };
}

export function verifyAdminCredentials(username: string, password: string) {
  const config = getAdminConfig();
  if (!config) return false;
  const expectedUser = createHmac("sha256", config.secret).update(config.username).digest("hex");
  const providedUser = createHmac("sha256", config.secret).update(username).digest("hex");
  const actualHash = scryptSync(password, config.salt, 64).toString("hex");
  return safeEqual(expectedUser, providedUser) && safeEqual(config.hash, actualHash);
}

export function createAdminSession(username: string) {
  const config = getAdminConfig();
  if (!config) throw new Error("Admin authentication is not configured.");
  const payload = Buffer.from(JSON.stringify({
    sub: username,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
    nonce: randomBytes(16).toString("hex")
  })).toString("base64url");
  const signature = createHmac("sha256", config.secret).update(payload).digest("base64url");
  return { token: payload + "." + signature, maxAge: SESSION_SECONDS };
}

export function verifyAdminSession(token?: string | null) {
  const config = getAdminConfig();
  if (!config || !token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  const expected = createHmac("sha256", config.secret).update(payload).digest("base64url");
  if (!safeEqual(signature, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {sub?:string;exp?:number};
    if (data.sub !== config.username || typeof data.exp !== "number" || data.exp <= Math.floor(Date.now()/1000)) return null;
    return { username: data.sub, expiresAt: data.exp };
  } catch {
    return null;
  }
}

export const ADMIN_COOKIE = COOKIE_NAME;
export const ADMIN_SESSION_SECONDS = SESSION_SECONDS;
