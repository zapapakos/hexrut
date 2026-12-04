"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type TelemetryMetrics = {
  cpu: number;
  ram: number;
  gpu: number;
  ssd: number;
  cpuTemp: number;
  gpuTemp: number;
  gpuHotspot: number;
  vram: number;
  fanRPM: number;
  pumpRPM: number;
  download: number;
  upload: number;
  requests: number;
  latency: number;
  uptimeSeconds: number;
  history: number[];
};

const initialTelemetry: TelemetryMetrics = {
  cpu: 34,
  ram: 37,
  gpu: 64,
  ssd: 61,
  cpuTemp: 56,
  gpuTemp: 53,
  gpuHotspot: 76,
  vram: 9.8,
  fanRPM: 798,
  pumpRPM: 2432,
  download: 53,
  upload: 7,
  requests: 1279,
  latency: 26,
  // Demo uptime starts at one 30-day month and continues ticking once per second.
  uptimeSeconds: 30 * 24 * 60 * 60,
  history: [34, 38, 36, 42, 39, 44, 40, 45, 42, 37, 31, 27, 22, 19, 21, 18, 23, 29, 34, 31, 38, 35, 40, 37]
};

const TelemetryContext = createContext<TelemetryMetrics | null>(null);

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const INITIAL_UPTIME_SECONDS = 30 * 24 * 60 * 60;
const UPTIME_STORAGE_KEY = "hexrut-os-uptime-started-at-v1";

export function TelemetryProvider({ children }: { children: ReactNode }) {
  const [metrics, setMetrics] = useState<TelemetryMetrics>(initialTelemetry);

  useEffect(() => {
    // Store the first start time once. A refresh reuses this timestamp instead
    // of resetting uptime back to one month.
    let uptimeStartedAt = Date.now() - INITIAL_UPTIME_SECONDS * 1000;

    try {
      const stored = window.localStorage.getItem(UPTIME_STORAGE_KEY);
      const parsed = stored ? Number(stored) : NaN;

      if (Number.isFinite(parsed) && parsed > 0 && parsed <= Date.now()) {
        uptimeStartedAt = parsed;
      } else {
        window.localStorage.setItem(UPTIME_STORAGE_KEY, String(uptimeStartedAt));
      }
    } catch {
      // If browser storage is unavailable, uptime still increases for this session.
    }

    const getUptimeSeconds = () => Math.max(
      INITIAL_UPTIME_SECONDS,
      Math.floor((Date.now() - uptimeStartedAt) / 1000)
    );

    // Sync immediately after hydration, then derive uptime from the clock on
    // every tick. This also catches up correctly after the tab was suspended.
    setMetrics((old) => ({ ...old, uptimeSeconds: getUptimeSeconds() }));

    const timer = window.setInterval(() => {
      setMetrics((old) => {
        const cpu = clamp(old.cpu + Math.round(Math.random() * 10 - 5), 4, 92);
        const gpu = clamp(old.gpu + Math.round(Math.random() * 12 - 6), 3, 96);

        return {
          cpu,
          ram: clamp(old.ram + Math.round(Math.random() * 4 - 2), 24, 82),
          gpu,
          ssd: old.ssd,
          cpuTemp: clamp(old.cpuTemp + Math.round(Math.random() * 4 - 2), 38, 88),
          gpuTemp: clamp(old.gpuTemp + Math.round(Math.random() * 4 - 2), 35, 82),
          gpuHotspot: clamp(old.gpuHotspot + Math.round(Math.random() * 5 - 2), 45, 96),
          // RTX 5080 has 16 GB of VRAM.
          vram: Number(clamp(old.vram + (Math.random() * 0.5 - 0.25), 4, 15.5).toFixed(1)),
          fanRPM: clamp(old.fanRPM + Math.round(Math.random() * 40 - 20), 720, 1850),
          pumpRPM: clamp(old.pumpRPM + Math.round(Math.random() * 24 - 12), 2100, 2850),
          download: clamp(old.download + Math.round(Math.random() * 12 - 6), 4, 95),
          upload: clamp(old.upload + Math.round(Math.random() * 6 - 3), 2, 60),
          requests: old.requests + Math.floor(Math.random() * 8),
          latency: clamp(old.latency + Math.round(Math.random() * 10 - 5), 12, 75),
          uptimeSeconds: getUptimeSeconds(),
          history: [...old.history.slice(-29), cpu]
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <TelemetryContext.Provider value={metrics}>
      {children}
    </TelemetryContext.Provider>
  );
}

export function useTelemetry(): TelemetryMetrics {
  const value = useContext(TelemetryContext);
  if (!value) {
    throw new Error("useTelemetry must be used inside TelemetryProvider.");
  }
  return value;
}
