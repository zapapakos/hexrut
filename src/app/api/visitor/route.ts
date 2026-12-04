import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { ensureDatabase } from "@/lib/db";

export const runtime = "nodejs";

type CloudflareGeo = {
  country?: string | null;
  city?: string | null;
  region?: string | null;
  regionCode?: string | null;
};

function deviceFromAgent(agent: string) {
  if (/ipad|tablet/i.test(agent)) return "Tablet";
  if (/mobile|android|iphone/i.test(agent)) return "Mobile";
  if (/bot|crawler|spider/i.test(agent)) return "Bot";
  return "Desktop";
}

function clean(value: unknown, max = 120): string | null {
  return typeof value === "string" && value.trim()
    ? value.trim().slice(0, max)
    : null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const visitorId = typeof body.visitorId === "string" && /^[a-zA-Z0-9-]{16,80}$/.test(body.visitorId)
      ? body.visitorId
      : randomUUID();
    const pagePath = typeof body.pagePath === "string" && body.pagePath.startsWith("/")
      ? body.pagePath.slice(0, 500)
      : "/";
    if (pagePath.startsWith("/api/")) return NextResponse.json({ ok: true });

    const db = await ensureDatabase();
    if (!db) return NextResponse.json({ ok: false, storage: "not_configured" }, { status: 503 });

    const ip = (
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-real-ip") ||
      (request.headers.get("x-forwarded-for") || "unknown").split(",")[0]
    ).split(",")[0].trim().slice(0, 80);
    const agent = (request.headers.get("user-agent") || "").slice(0, 1000);

    // OpenNext exposes the incoming Worker request's Cloudflare metadata here.
    const cf = getCloudflareContext().cf as CloudflareGeo | undefined;
    const country = clean(cf?.country || request.headers.get("cf-ipcountry") || request.headers.get("x-vercel-ip-country"), 8);
    const city = clean(cf?.city);
    const region = clean(cf?.region);
    const regionCode = clean(cf?.regionCode, 16);
    const referrer = typeof body.referrer === "string" ? body.referrer.slice(0, 1000) : "";

    try {
      await db.query(
        "INSERT INTO hexrut_visitor_logs(visitor_id,ip_address,user_agent,device,country,page_path,referrer,city,region,region_code) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
        [visitorId, ip, agent, deviceFromAgent(agent), country, pagePath, referrer, city, region, regionCode]
      );
    } catch {
      // Temporary compatibility while the 0002 D1 migration is being applied.
      await db.query(
        "INSERT INTO hexrut_visitor_logs(visitor_id,ip_address,user_agent,device,country,page_path,referrer) VALUES($1,$2,$3,$4,$5,$6,$7)",
        [visitorId, ip, agent, deviceFromAgent(agent), country, pagePath, referrer]
      );
    }

    await db.query("DELETE FROM hexrut_visitor_logs WHERE created_at < datetime('now', '-90 days')");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
