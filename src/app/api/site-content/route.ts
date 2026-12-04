import { NextResponse } from "next/server";
import { ensureDatabase } from "@/lib/db";

export const runtime = "nodejs";

function parseStoredJson(value: unknown) {
  if (typeof value !== "string") return value;
  try { return JSON.parse(value) as unknown; } catch { return value; }
}

export async function GET() {
  try {
    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ error: "Cloudflare D1 binding DB belum ditetapkan." }, { status: 503 });
    const result = await db.query<{ content_key: string; content_value: unknown }>(
      "SELECT content_key,content_value FROM hexrut_site_content"
    );
    const settings: Record<string, unknown> = {};
    for (const row of result.rows) {
      if (row.content_key !== "projects") settings[row.content_key] = parseStoredJson(row.content_value);
    }
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ error: "Site content D1 database is unavailable." }, { status: 503 });
  }
}
