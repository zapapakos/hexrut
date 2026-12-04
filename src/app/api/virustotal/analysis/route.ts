import { NextRequest, NextResponse } from "next/server";
import {
  getClientIp,
  getVirusTotalApiKey,
  normaliseAnalysis,
  reserveVirusTotalRequest,
  virusTotalErrorMessage
} from "@/lib/virustotal";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const apiKey = getVirusTotalApiKey();
  if (!apiKey) {
    return NextResponse.json({ error: "VIRUSTOTAL_API_KEY belum dikonfigurasikan pada server." }, { status: 503 });
  }

  const analysisId = new URL(request.url).searchParams.get("id")?.trim() || "";
  if (!/^[A-Za-z0-9_-]{6,220}$/.test(analysisId)) {
    return NextResponse.json({ error: "ID analisis tidak sah." }, { status: 400 });
  }

  const slot = reserveVirusTotalRequest(getClientIp(request));
  if (!slot.ok) return NextResponse.json({ error: slot.reason }, { status: 429 });

  try {
    const response = await fetch(
      "https://www.virustotal.com/api/v3/analyses/" + encodeURIComponent(analysisId),
      {
        headers: { "x-apikey": apiKey, accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(15_000)
      }
    );
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        { error: virusTotalErrorMessage(response.status, payload) },
        { status: response.status === 429 ? 429 : 502 }
      );
    }

    return NextResponse.json(normaliseAnalysis(payload, analysisId));
  } catch {
    return NextResponse.json({ error: "Tidak dapat mengambil keputusan analisis. Cuba semula." }, { status: 502 });
  }
}
