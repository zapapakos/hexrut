import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
import { ensureDatabase } from "@/lib/db";

export const runtime = "nodejs";
function isAdmin(request: NextRequest) {
  return !!verifyAdminSession(request.cookies.get(ADMIN_COOKIE)?.value);
}

export async function GET(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    const result = await db.query(
      "SELECT id,name,message,status,created_at FROM hexrut_guestbook WHERE status='pending' ORDER BY created_at ASC LIMIT 100"
    );
    return NextResponse.json({ entries: result.rows });
  } catch {
    return NextResponse.json({ error: "Guestbook D1 database unavailable." }, { status: 503 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await request.json();
    const id = Number(body.id);
    const status = body.status;
    if (!Number.isSafeInteger(id) || id < 1 || !["approved", "rejected"].includes(status)) {
      return NextResponse.json({ error: "Invalid moderation request." }, { status: 400 });
    }
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    const result = await db.query(
      "UPDATE hexrut_guestbook SET status=$1 WHERE id=$2 RETURNING id",
      [status, id]
    );
    return NextResponse.json({ ok: result.rowCount === 1 });
  } catch {
    return NextResponse.json({ error: "Moderation failed." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const id = Number(new URL(request.url).searchParams.get("id"));
    if (!Number.isSafeInteger(id) || id < 1) return NextResponse.json({ error: "Invalid id." }, { status: 400 });
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    await db.query("DELETE FROM hexrut_guestbook WHERE id=$1", [id]);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delete failed." }, { status: 503 });
  }
}
