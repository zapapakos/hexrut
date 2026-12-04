"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  AlertTriangle, CheckCircle2, Clock3, Globe2, LoaderCircle,
  RefreshCw, ScanSearch, ShieldAlert, ShieldCheck, XCircle
} from "lucide-react";

type ScanReport = {
  url?: string;
  analysisId: string;
  status: string;
  date?: number | null;
  stats: {
    malicious: number;
    suspicious: number;
    harmless: number;
    undetected: number;
    timeout: number;
  };
  detections: { engine: string; category: "malicious" | "suspicious"; result: string }[];
  message?: string;
};

export default function VirusTotalScanner() {
  const [url, setUrl] = useState("");
  const [consent, setConsent] = useState(false);
  const [report, setReport] = useState<ScanReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const requestScan = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setReport(null);
    setLoading(true);

    try {
      const response = await fetch("/api/virustotal/url", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url, consent })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Imbasan tidak dapat dimulakan.");
      setReport(data as ScanReport);
      if (data.message) setNotice(data.message);
      if (data.status === "completed") setNotice("Analisis selesai. Semak bilangan detections dan keputusan setiap enjin.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Imbasan tidak dapat dimulakan.");
    } finally {
      setLoading(false);
    }
  };

  const refreshReport = async () => {
    if (!report?.analysisId) return;
    setError("");
    setNotice("");
    setRefreshing(true);
    try {
      const response = await fetch("/api/virustotal/analysis?id=" + encodeURIComponent(report.analysisId), {
        cache: "no-store"
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Keputusan belum dapat diambil.");
      setReport(current => current ? { ...current, ...data } : current);
      if (data.status === "completed") setNotice("Analisis telah selesai dikemas kini.");
      else setNotice("Analisis masih berjalan. Tunggu seketika sebelum refresh lagi.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Keputusan belum dapat diambil.");
    } finally {
      setRefreshing(false);
    }
  };

  const clearScan = () => {
    setUrl("");
    setConsent(false);
    setReport(null);
    setError("");
    setNotice("");
  };

  const completed = report?.status === "completed";
  const malicious = report?.stats.malicious || 0;
  const suspicious = report?.stats.suspicious || 0;
  const totalDetections = malicious + suspicious;
  const verdict = !completed
    ? "ANALYSIS IN PROGRESS"
    : malicious > 0
      ? "MALICIOUS DETECTIONS"
      : suspicious > 0
        ? "SUSPICIOUS ACTIVITY"
        : "NO DETECTIONS REPORTED";

  return (
    <div className="app-page vt-scanner-page">
      <div className="vt-scanner-heading">
        <div>
          <span className="eyebrow"><ScanSearch size={14}/> SECURITY / URL INTELLIGENCE</span>
          <h2>VirusTotal URL Scanner</h2>
          <p>Periksa pautan melalui enjin keselamatan VirusTotal terus dari HEXRUT.</p>
        </div>
        <span className="vt-scanner-online"><i/> API V3</span>
      </div>

      <section className="vt-scan-panel">
        <div className="vt-panel-title">
          <span className="vt-icon"><Globe2 size={18}/></span>
          <div><strong>URL inspection</strong><small>HTTP / HTTPS · Multi-engine analysis</small></div>
        </div>
        <form onSubmit={requestScan} className="vt-scan-form">
          <label htmlFor="vt-url-input">URL TO CHECK</label>
          <div className="vt-input-row">
            <input
              id="vt-url-input"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="https://example.com"
              value={url}
              onChange={event => setUrl(event.target.value)}
              maxLength={2048}
              required
              disabled={loading}
            />
            <button type="submit" className="vt-scan-button" disabled={loading || !consent || !url.trim()}>
              {loading ? <LoaderCircle size={16} className="vt-spinning"/> : <ScanSearch size={16}/>}
              {loading ? "Scanning..." : "Scan URL"}
            </button>
          </div>
          <label className="vt-consent">
            <input type="checkbox" checked={consent} onChange={event => setConsent(event.target.checked)} disabled={loading}/>
            <span>Saya faham URL ini akan dihantar kepada VirusTotal dan boleh dimasukkan ke dalam dataset yang boleh diakses komuniti.</span>
          </label>
          <div className="vt-privacy-note"><AlertTriangle size={15}/><p>Jangan hantar URL peribadi, pautan reset kata laluan, pautan bertoken, URL intranet, atau apa-apa pautan yang mengandungi maklumat sulit. HEXRUT tidak menghantar URL sebelum kotak persetujuan ditanda.</p></div>
        </form>
      </section>

      {error && <div className="vt-message vt-error"><XCircle size={16}/><span>{error}</span></div>}
      {notice && <div className="vt-message vt-notice"><CheckCircle2 size={16}/><span>{notice}</span></div>}

      {report && (
        <section className="vt-report-panel">
          <div className="vt-report-top">
            <div><span className="vt-report-label">SCAN REPORT</span><h3>{verdict}</h3><p title={report.url || url}>{report.url || url}</p></div>
            <span className={"vt-verdict-icon " + (malicious > 0 ? "is-danger" : suspicious > 0 ? "is-warning" : completed ? "is-clear" : "is-pending")}>
              {malicious > 0 ? <ShieldAlert size={22}/> : suspicious > 0 ? <AlertTriangle size={22}/> : completed ? <ShieldCheck size={22}/> : <Clock3 size={22}/>}
            </span>
          </div>

          <div className="vt-stats-grid">
            <div className="is-danger"><small>MALICIOUS</small><strong>{report.stats.malicious}</strong></div>
            <div className="is-warning"><small>SUSPICIOUS</small><strong>{report.stats.suspicious}</strong></div>
            <div className="is-clear"><small>HARMLESS</small><strong>{report.stats.harmless}</strong></div>
            <div><small>UNDETECTED</small><strong>{report.stats.undetected}</strong></div>
          </div>

          {totalDetections > 0 ? (
            <div className="vt-detections">
              <div className="vt-section-title"><strong>Detection details</strong><span>{totalDetections} flagged engine(s)</span></div>
              {report.detections.map((item,index) => (
                <div className="vt-detection-row" key={item.engine + index}>
                  <span className={item.category === "malicious" ? "is-danger" : "is-warning"}>{item.category.toUpperCase()}</span>
                  <strong>{item.engine}</strong>
                  <small>{item.result}</small>
                </div>
              ))}
            </div>
          ) : completed ? (
            <div className="vt-clear-note"><ShieldCheck size={17}/><span>Tiada enjin yang melaporkan detection malicious atau suspicious dalam analisis ini.</span></div>
          ) : (
            <div className="vt-pending-note"><Clock3 size={17}/><span>Analisis sedang diproses. Refresh keputusan selepas beberapa ketika.</span></div>
          )}

          <div className="vt-report-actions">
            {!completed && <button type="button" className="vt-refresh-button" onClick={refreshReport} disabled={refreshing}>
              {refreshing ? <LoaderCircle size={15} className="vt-spinning"/> : <RefreshCw size={15}/>}
              {refreshing ? "Refreshing..." : "Refresh Analysis"}
            </button>}
            <button type="button" className="vt-clear-button" onClick={clearScan}>New scan</button>
            <span>Analysis ID: {report.analysisId}</span>
          </div>
        </section>
      )}

      <div className="vt-scanner-footnotes">
        <div><ShieldCheck size={15}/><span>Keputusan VirusTotal ialah petunjuk reputasi, bukan jaminan keselamatan mutlak.</span></div>
        <div><Clock3 size={15}/><span>Public API: maksimum 4 permintaan seminit dan 500 sehari. HEXRUT mengehadkan penggunaan pada 480 permintaan sehari sebagai buffer.</span></div>
      </div>
    </div>
  );
}
