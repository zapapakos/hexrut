import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "hexrut_admin_session";
const SESSION_SECONDS = 8 * 60 * 60;

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function getAdminConfig() {
  const username = process.env.HEXRUT_ADMIN_USERNAME;
  const passwordHash = process.env.HEXRUT_ADMIN_PASSWORD_HASH;
  const secret = process.env.HEXRUT_SESSION_SECRET;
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
