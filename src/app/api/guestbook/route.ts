import { NextRequest, NextResponse } from "next/server";
import { ensureDatabase } from "@/lib/db";

export const runtime = "nodejs";
const submissions = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 30 * 60 * 1000;
const MAX_SUBMISSIONS = 5;

export async function GET() {
  try {
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    const result = await db.query(
      "SELECT id,name,message,created_at FROM hexrut_guestbook WHERE status='approved' ORDER BY created_at DESC LIMIT 30"
    );
    return NextResponse.json({ entries: result.rows });
  } catch {
    return NextResponse.json({ error: "Guestbook D1 database is unavailable." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const ip = (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    (request.headers.get("x-forwarded-for") || "unknown").split(",")[0]
  ).trim();
  const now = Date.now();
  const current = submissions.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_SUBMISSIONS) {
    return NextResponse.json({ error: "Terlalu banyak kiriman. Cuba semula kemudian." }, { status: 429 });
  }

  try {
    const body = await request.json();
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

    const name = typeof body.name === "string" ? body.name.trim().slice(0, 60) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
    if (name.length < 2 || message.length < 3) {
      return NextResponse.json({ error: "Nama atau mesej terlalu pendek." }, { status: 400 });
    }

    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    await db.query(
      "INSERT INTO hexrut_guestbook(name,message,status) VALUES($1,$2,'pending')",
      [name, message]
    );

    const entry = current && current.resetAt > now ? current : { count: 0, resetAt: now + WINDOW_MS };
    entry.count += 1;
    submissions.set(ip, entry);
    return NextResponse.json({ ok: true, status: "pending" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Tidak dapat menyimpan mesej ke D1." }, { status: 503 });
  }
}
