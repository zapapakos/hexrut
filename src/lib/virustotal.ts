type VtRateState = {
  minuteStartedAt: number;
  minuteCount: number;
  dayStartedAt: number;
  dayCount: number;
  scansByIp: Map<string, { startedAt: number; count: number }>;
};

const globalForVt = globalThis as typeof globalThis & {
  __hexrutVtRateState?: VtRateState;
};

const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * 60 * 1000;
const IP_SCAN_WINDOW_MS = 15 * 60 * 1000;
const MAX_CALLS_PER_MINUTE = 4;
const INTERNAL_DAILY_LIMIT = 480; // Keep a buffer below VirusTotal's 500-call public quota.
const MAX_SCANS_PER_IP_WINDOW = 5;

function getState(): VtRateState {
  if (!globalForVt.__hexrutVtRateState) {
    const now = Date.now();
    globalForVt.__hexrutVtRateState = {
      minuteStartedAt: now,
      minuteCount: 0,
      dayStartedAt: now,
      dayCount: 0,
      scansByIp: new Map()
    };
  }
  return globalForVt.__hexrutVtRateState;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (
    request.headers.get("cf-connecting-ip")?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    forwarded ||
    "unknown"
  ).slice(0, 80);
}

export function reserveVirusTotalRequest(
  ip: string,
  isNewScan = false
): { ok: true } | { ok: false; reason: string } {
  const state = getState();
  const now = Date.now();

  if (now - state.minuteStartedAt >= MINUTE_MS) {
    state.minuteStartedAt = now;
    state.minuteCount = 0;
  }
  if (now - state.dayStartedAt >= DAY_MS) {
    state.dayStartedAt = now;
    state.dayCount = 0;
  }

  if (state.minuteCount >= MAX_CALLS_PER_MINUTE) {
    return { ok: false, reason: "Had API HEXRUT untuk minit ini telah dicapai. Cuba semula sebentar lagi." };
  }
  if (state.dayCount >= INTERNAL_DAILY_LIMIT) {
    return { ok: false, reason: "Had penggunaan harian HEXRUT telah dicapai. Cuba semula esok." };
  }

  if (isNewScan) {
    const current = state.scansByIp.get(ip);
    if (current && now - current.startedAt < IP_SCAN_WINDOW_MS && current.count >= MAX_SCANS_PER_IP_WINDOW) {
      return { ok: false, reason: "Terlalu banyak imbasan daripada rangkaian ini. Cuba semula dalam 15 minit." };
    }
    const entry =
      current && now - current.startedAt < IP_SCAN_WINDOW_MS
        ? current
        : { startedAt: now, count: 0 };
    entry.count += 1;
    state.scansByIp.set(ip, entry);

    if (state.scansByIp.size > 2048) {
      for (const [key, value] of state.scansByIp) {
        if (now - value.startedAt >= IP_SCAN_WINDOW_MS) state.scansByIp.delete(key);
      }
    }
  }

  state.minuteCount += 1;
  state.dayCount += 1;
  return { ok: true };
}

export function getVirusTotalApiKey(): string | null {
  const key = process.env.VIRUSTOTAL_API_KEY?.trim();
  return key ? key : null;
}

export function normaliseAnalysis(payload: unknown, fallbackId = "") {
  const root = payload as {
    data?: {
      id?: string;
      attributes?: {
        status?: string;
        stats?: Record<string, unknown>;
        results?: Record<string, { category?: string; result?: string; method?: string }>;
        date?: number;
      };
    };
  } | null;

  const attributes = root?.data?.attributes;
  const rawStats = attributes?.stats || {};
  const count = (key: string) => {
    const value = Number(rawStats[key] ?? 0);
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  };

  const detections = Object.entries(attributes?.results || {})
    .filter(([, result]) => result?.category === "malicious" || result?.category === "suspicious")
    .map(([engine, result]) => ({
      engine: engine.slice(0, 100),
      category: result.category === "malicious" ? "malicious" : "suspicious",
      result: (result.result || result.method || "Detection reported").slice(0, 180)
    }))
    .slice(0, 20);

  return {
    analysisId: root?.data?.id || fallbackId,
    status: attributes?.status || "queued",
    date: typeof attributes?.date === "number" ? attributes.date : null,
    stats: {
      malicious: count("malicious"),
      suspicious: count("suspicious"),
      harmless: count("harmless"),
      undetected: count("undetected"),
      timeout: count("timeout")
    },
    detections
  };
}

export function virusTotalErrorMessage(status: number, payload: unknown): string {
  if (status === 401) return "API Key VirusTotal tidak sah. Semak VIRUSTOTAL_API_KEY pada server.";
  if (status === 403) return "VirusTotal menolak permintaan ini. Semak kebenaran akaun dan jenis API key.";
  if (status === 429) return "Had permintaan VirusTotal telah dicapai. Tunggu sebelum mencuba lagi.";
  if (status === 400) return "VirusTotal tidak dapat menerima URL ini. Semak format pautan.";
  const message = (payload as { error?: { message?: string } } | null)?.error?.message;
  return typeof message === "string" ? message.slice(0, 220) : "VirusTotal tidak dapat memproses permintaan sekarang.";
}
