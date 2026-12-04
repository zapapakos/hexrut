import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminSession, getAdminConfig, verifyAdminCredentials } from "@/lib/admin-auth";

export const runtime = "nodejs";
const attempts = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export async function POST(request: NextRequest) {
  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ error: "Terlalu banyak percubaan. Cuba lagi selepas 15 minit." }, { status: 429 });
  }
  let body: { username?: unknown; password?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Permintaan tidak sah." }, { status: 400 }); }
  const username = typeof body.username === "string" ? body.username.slice(0, 120) : "";
  const password = typeof body.password === "string" ? body.password.slice(0, 512) : "";
  if (!getAdminConfig()) {
    return NextResponse.json({ error: "Konfigurasi Admin tidak ditemui pada Worker Production. Semak tiga Secrets HEXRUT_ADMIN_USERNAME, HEXRUT_ADMIN_PASSWORD_HASH dan HEXRUT_SESSION_SECRET pada Worker server." }, { status: 503 });
  }
  if (!verifyAdminCredentials(username, password)) {
    const entry = current && current.resetAt > now ? current : { count: 0, resetAt: now + WINDOW_MS };
    entry.count += 1;
    attempts.set(ip, entry);
    return NextResponse.json({ error: "Nama pengguna atau kata laluan tidak tepat." }, { status: 401 });
  }
  attempts.delete(ip);
  const session = createAdminSession(username);
  const response = NextResponse.json({ ok: true, redirect: "/admin" });
  response.cookies.set(ADMIN_COOKIE, session.token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: session.maxAge
  });
  return response;
}
