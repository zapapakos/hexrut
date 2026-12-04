import { NextRequest, NextResponse } from "next/server";
import { ensureDatabase } from "@/lib/db";
export const runtime = "nodejs";

export async function GET() {
  try {
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Guestbook storage is not configured." }, { status: 503 });
    const result = await db.query("SELECT id, name, message, created_at FROM hexrut_guestbook WHERE status='approved' ORDER BY created_at DESC LIMIT 30");
    return NextResponse.json({ entries: result.rows });
  } catch {
    return NextResponse.json({ error: "Guestbook database is unavailable." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });
    const name = typeof body.name === "string" ? body.name.trim().slice(0,60) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0,500) : "";
    if (name.length < 2 || message.length < 3) return NextResponse.json({ error: "Nama atau mesej terlalu pendek." }, { status: 400 });
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Guestbook belum disambungkan. Tetapkan DATABASE_URL dahulu." }, { status: 503 });
    await db.query("INSERT INTO hexrut_guestbook(name,message,status) VALUES($1,$2,'pending')",[name,message]);
    return NextResponse.json({ ok: true, status: "pending" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Tidak dapat menyimpan mesej." }, { status: 503 });
  }
}
