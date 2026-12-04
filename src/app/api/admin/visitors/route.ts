import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
import { ensureDatabase } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!verifyAdminSession(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    await db.query("DELETE FROM hexrut_visitor_logs WHERE created_at < datetime('now', '-90 days')");

    let rows;
    try {
      const result = await db.query(
        "SELECT id,visitor_id,ip_address,device,country,city,region,region_code,page_path,user_agent,referrer,created_at FROM hexrut_visitor_logs ORDER BY created_at DESC LIMIT 150"
      );
      rows = result.rows;
    } catch {
      // Older D1 schemas remain readable until migration 0002 is applied.
      const result = await db.query(
        "SELECT id,visitor_id,ip_address,device,country,page_path,user_agent,referrer,created_at FROM hexrut_visitor_logs ORDER BY created_at DESC LIMIT 150"
      );
      rows = result.rows.map((row) => ({ ...row, city: null, region: null, region_code: null }));
    }

    return NextResponse.json({ entries: rows, retentionDays: 90 });
  } catch {
    return NextResponse.json({ error: "Visitor log D1 database unavailable." }, { status: 503 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!verifyAdminSession(request.cookies.get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    const result = await db.query("DELETE FROM hexrut_visitor_logs");
    return NextResponse.json({ ok: true, deleted: result.rowCount });
  } catch {
    return NextResponse.json({ error: "Unable to clear visitor logs." }, { status: 503 });
  }
}
