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

function validatePublicUrl(value: unknown): string {
  if (typeof value !== "string") throw new Error("Masukkan URL yang hendak diperiksa.");
  const raw = value.trim();
  if (!raw || raw.length > 2048) throw new Error("URL mesti diisi dan tidak melebihi 2,048 aksara.");
  if (/[\u0000-\u001f\u007f]/.test(raw)) throw new Error("URL mengandungi aksara yang tidak dibenarkan.");

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error("Masukkan URL penuh, contohnya https://example.com.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Hanya pautan http:// dan https:// disokong.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("URL yang mengandungi nama pengguna atau kata laluan tidak dibenarkan.");
  }

  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname.startsWith("10.") ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("169.254.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)
  ) {
    throw new Error("Alamat localhost atau rangkaian peribadi tidak boleh diimbas.");
  }

  return parsed.toString();
}

async function readJson(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}

export async function POST(request: NextRequest) {
  const apiKey = getVirusTotalApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { error: "VirusTotal belum dikonfigurasikan. Tambah VIRUSTOTAL_API_KEY pada Secrets server HEXRUT." },
      { status: 503 }
    );
  }

  let body: { url?: unknown; consent?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Permintaan tidak sah." }, { status: 400 });
  }

  if (body.consent !== true) {
    return NextResponse.json({ error: "Persetujuan penghantaran URL diperlukan sebelum imbasan." }, { status: 400 });
  }

  let url: string;
  try {
    url = validatePublicUrl(body.url);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "URL tidak sah." },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const slot = reserveVirusTotalRequest(ip, true);
  if (!slot.ok) return NextResponse.json({ error: slot.reason }, { status: 429 });

  try {
    const form = new URLSearchParams({ url });
    const submitResponse = await fetch("https://www.virustotal.com/api/v3/urls", {
      method: "POST",
      headers: {
        "x-apikey": apiKey,
        accept: "application/json",
        "content-type": "application/x-www-form-urlencoded"
      },
      body: form.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000)
    });
    const submitPayload = await readJson(submitResponse);

    if (!submitResponse.ok) {
      return NextResponse.json(
        { error: virusTotalErrorMessage(submitResponse.status, submitPayload) },
        { status: submitResponse.status === 429 ? 429 : 502 }
      );
    }

    const analysisId = (submitPayload as { data?: { id?: string } } | null)?.data?.id;
    if (typeof analysisId !== "string" || !analysisId) {
      return NextResponse.json({ error: "VirusTotal tidak memulangkan ID analisis." }, { status: 502 });
    }

    // A second API call is attempted immediately so the first screen can show a result.
    // If the minute quota is busy, the user can press Refresh Analysis later.
    const reportSlot = reserveVirusTotalRequest(ip);
    if (!reportSlot.ok) {
      return NextResponse.json({
        url,
        ...normaliseAnalysis(null, analysisId),
        message: "URL berjaya dihantar. Analisis sedang menunggu giliran; tekan Refresh Analysis sebentar lagi."
      });
    }

    const reportResponse = await fetch(
      "https://www.virustotal.com/api/v3/analyses/" + encodeURIComponent(analysisId),
      {
        headers: { "x-apikey": apiKey, accept: "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(15_000)
      }
    );
    const reportPayload = await readJson(reportResponse);

    if (!reportResponse.ok) {
      return NextResponse.json({
        url,
        ...normaliseAnalysis(null, analysisId),
        message: "URL berjaya dihantar, tetapi keputusan belum tersedia. Tekan Refresh Analysis sebentar lagi."
      });
    }

    return NextResponse.json({
      url,
      ...normaliseAnalysis(reportPayload, analysisId)
    });
  } catch {
    return NextResponse.json(
      { error: "Sambungan ke VirusTotal gagal. Cuba semula kemudian." },
      { status: 502 }
    );
  }
}
