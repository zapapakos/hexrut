"use client";

import { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, ChevronDown,
  CircleHelp, Clock3, Command, Database, Download, Globe2, LayoutDashboard,
  LockKeyhole, Menu, Network, Plus, Radio, Search, Server, Settings2,
  ShieldCheck, ShieldAlert, SlidersHorizontal, Wifi, X
} from "lucide-react";
import "./network-intelligence.css";

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "IP Scanner", icon: Globe2 },
  { label: "Port Scanner", icon: Network },
  { label: "Device Discovery", icon: Server },
  { label: "Security Audit", icon: ShieldCheck },
  { label: "Network Monitor", icon: Activity },
  { label: "Scan History", icon: Clock3 },
];

const devices = [
  { ip: "192.168.1.1", name: "Gateway / Router", type: "Network", status: "Online", ports: "2 known", seen: "Just now" },
  { ip: "192.168.1.12", name: "Office workstation", type: "Computer", status: "Online", ports: "4 known", seen: "1 min ago" },
  { ip: "192.168.1.24", name: "NAS Storage", type: "Storage", status: "Online", ports: "3 known", seen: "2 min ago" },
  { ip: "192.168.1.38", name: "Test device", type: "Unknown", status: "Offline", ports: "—", seen: "18 min ago" },
];

export default function NetworkIntelligencePage() {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [showScope, setShowScope] = useState(false);
  const filtered = useMemo(() => devices.filter((d) => [d.ip, d.name, d.type].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <main className="ni-shell">
      <aside className="ni-sidebar">
        <a className="ni-brand" href="/"><span className="ni-mark">h</span><span>hexrut <i>NETWORK</i></span></a>
        <div className="ni-workspace"><span className="ni-workspace-dot" /> PERSONAL WORKSPACE <ChevronDown size={13}/></div>
        <div className="ni-nav-label">WORKSPACE</div>
        <nav className="ni-nav">
          {nav.map(({ label, icon: Icon }) => (
            <button key={label} className={active === label ? "active" : ""} onClick={() => setActive(label)}>
              <Icon size={17}/><span>{label}</span>{label === "Security Audit" && <b className="ni-nav-count">3</b>}
            </button>
          ))}
        </nav>
        <div className="ni-sidebar-bottom">
          <div className="ni-plan"><div><span className="ni-live-dot"/> LOCAL DEMO</div><p>Scanner engine not connected</p><small>Phase 1 · Interface preview</small></div>
          <button className="ni-nav-setting"><Settings2 size={17}/> Settings</button>
          <div className="ni-user"><span className="ni-avatar">H</span><div><b>hexrut Admin</b><small>Administrator</small></div><ChevronDown size={14}/></div>
        </div>
      </aside>

      <section className="ni-main">
        <header className="ni-topbar">
          <button className="ni-mobile-menu" aria-label="Open menu"><Menu size={19}/></button>
          <div className="ni-breadcrumb">hexrut <span>/</span> Network Intelligence <span>/</span> <b>{active}</b></div>
          <div className="ni-top-actions"><span className="ni-env"><i/> DEMO ENVIRONMENT</span><button aria-label="Help"><CircleHelp size={17}/></button><button aria-label="Notifications"><Bell size={17}/></button><span className="ni-avatar small">H</span></div>
        </header>

        <div className="ni-content">
          <div className="ni-page-heading">
            <div><div className="ni-eyebrow"><span/> NETWORK OPERATIONS</div><h1>{active === "Overview" ? "Network overview" : active}</h1><p>Discover, inspect and monitor your authorised network assets.</p></div>
            <div className="ni-heading-actions"><button className="ni-btn secondary" onClick={() => setShowScope(true)}><SlidersHorizontal size={15}/> Manage scope</button><button className="ni-btn primary" onClick={() => setShowScope(true)}><Plus size={16}/> Add asset</button></div>
          </div>

          <div className="ni-notice"><LockKeyhole size={16}/><div><b>Authorised assets only</b><span>Scans will be restricted to IP addresses and networks registered and approved in your asset scope.</span></div><button onClick={() => setShowScope(true)}>Review scope <ArrowUpRight size={14}/></button></div>

          <div className="ni-stat-grid">
            <article className="ni-stat"><div className="ni-stat-top"><span>REGISTERED ASSETS</span><Globe2 size={17}/></div><strong>128</strong><small><span className="ni-neutral">Demo data</span> · In asset inventory</small><div className="ni-spark"><i style={{height:"28%"}}/><i style={{height:"43%"}}/><i style={{height:"38%"}}/><i style={{height:"58%"}}/><i style={{height:"48%"}}/><i style={{height:"75%"}}/><i style={{height:"66%"}}/><i style={{height:"88%"}}/></div></article>
            <article className="ni-stat"><div className="ni-stat-top"><span>ONLINE DEVICES</span><Wifi size={17}/></div><strong>96</strong><small><span className="ni-positive"><ArrowUpRight size={12}/> 4.2%</span> <span className="ni-muted">vs previous check</span></small><div className="ni-stat-line"><i style={{width:"75%"}}/></div></article>
            <article className="ni-stat"><div className="ni-stat-top"><span>SECURITY FINDINGS</span><ShieldAlert size={17}/></div><strong>03</strong><small><span className="ni-warning">Needs review</span> <span className="ni-muted">· Demo findings</span></small><div className="ni-severity"><i/><i/><i/><i/><i/><i/><i/><i/></div></article>
            <article className="ni-stat"><div className="ni-stat-top"><span>MONITORING UPTIME</span><Activity size={17}/></div><strong>99.8<span className="ni-percent">%</span></strong><small><span className="ni-positive">Healthy</span> <span className="ni-muted">· Sample period</span></small><div className="ni-stat-line"><i style={{width:"99.8%"}}/></div></article>
          </div>

          <div className="ni-section-grid">
            <section className="ni-panel ni-device-panel">
              <div className="ni-panel-head"><div><h2>Asset inventory</h2><p>Recently discovered and registered devices</p></div><button className="ni-text-btn" onClick={() => setActive("Device Discovery")}>View all <ArrowUpRight size={14}/></button></div>
              <div className="ni-table-tools"><div className="ni-search"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search IP, hostname or type..."/></div><button className="ni-icon-btn" aria-label="Filter"><SlidersHorizontal size={15}/></button><button className="ni-icon-btn" aria-label="Download"><Download size={15}/></button></div>
              <div className="ni-table-wrap"><table className="ni-table"><thead><tr><th>IP ADDRESS</th><th>HOSTNAME / ASSET</th><th>TYPE</th><th>STATUS</th><th>LAST SEEN</th></tr></thead><tbody>{filtered.map((d) => <tr key={d.ip}><td className="ni-mono">{d.ip}</td><td><b>{d.name}</b><small>{d.ports} ports recorded</small></td><td>{d.type}</td><td><span className={d.status === "Online" ? "ni-status online" : "ni-status offline"}><i/>{d.status}</span></td><td className="ni-muted">{d.seen}</td></tr>)}</tbody></table>{filtered.length === 0 && <div className="ni-empty">No matching assets in this demo list.</div>}</div>
              <div className="ni-panel-foot"><span>Showing {filtered.length} of 4 sample assets</span><span>Inventory data is illustrative</span></div>
            </section>

            <section className="ni-panel ni-activity-panel">
              <div className="ni-panel-head"><div><h2>Recent activity</h2><p>Latest system events</p></div><button className="ni-icon-btn" aria-label="Activity options"><SlidersHorizontal size={15}/></button></div>
              <div className="ni-activity-list">
                <div className="ni-activity-item"><span className="ni-activity-icon blue"><Radio size={15}/></span><div><b>Discovery completed</b><p>Local demo network · 24 assets observed</p><small>Today, 10:42 AM</small></div></div>
                <div className="ni-activity-item"><span className="ni-activity-icon amber"><AlertTriangle size={15}/></span><div><b>Finding requires review</b><p>Sample device has an outdated service</p><small>Today, 10:18 AM</small></div></div>
                <div className="ni-activity-item"><span className="ni-activity-icon green"><ShieldCheck size={15}/></span><div><b>Scope configuration saved</b><p>Authorised asset list updated</p><small>Yesterday, 4:35 PM</small></div></div>
                <div className="ni-activity-item"><span className="ni-activity-icon violet"><Database size={15}/></span><div><b>Inventory synchronised</b><p>Asset metadata refreshed</p><small>Yesterday, 2:12 PM</small></div></div>
              </div>
              <button className="ni-activity-all" onClick={() => setActive("Scan History")}>View activity history <ArrowUpRight size={14}/></button>
            </section>
          </div>

          <div className="ni-bottom-grid">
            <section className="ni-panel ni-quick-panel"><div className="ni-panel-head"><div><h2>Quick actions</h2><p>Common network operations</p></div></div><div className="ni-quick-actions"><button onClick={() => setShowScope(true)}><span><Plus size={17}/></span><b>Register asset</b><small>Add an IP or subnet to scope</small></button><button onClick={() => setActive("IP Scanner")}><span><Globe2 size={17}/></span><b>IP discovery</b><small>Prepare an authorised scan</small></button><button onClick={() => setActive("Security Audit")}><span><ShieldCheck size={17}/></span><b>Security review</b><small>Review known findings</small></button></div></section>
            <section className="ni-panel ni-health-panel"><div className="ni-panel-head"><div><h2>System health</h2><p>Dashboard service status</p></div><span className="ni-status online"><i/> Operational</span></div><div className="ni-health-row"><span>Web dashboard</span><b>Operational</b></div><div className="ni-health-row"><span>Database connection</span><b className="ni-muted">Not connected</b></div><div className="ni-health-row"><span>Scanner worker</span><b className="ni-muted">Not installed</b></div><div className="ni-health-row"><span>Monitoring agent</span><b className="ni-muted">Not installed</b></div></section>
          </div>
          <footer className="ni-footer"><span>hexrut Network Intelligence <i>·</i> Phase 1 interface preview</span><span>Secure by design <LockKeyhole size={12}/></span></footer>
        </div>
      </section>

      {showScope && <div className="ni-modal-backdrop" onClick={() => setShowScope(false)}><section className="ni-modal" onClick={e => e.stopPropagation()}><div className="ni-modal-head"><div><span className="ni-eyebrow">ASSET MANAGEMENT</span><h2>Authorised scan scope</h2></div><button className="ni-icon-btn" onClick={() => setShowScope(false)} aria-label="Close"><X size={17}/></button></div><div className="ni-modal-note"><LockKeyhole size={17}/><p>Only register IP addresses or private network ranges that you own or have explicit permission to assess. Scanner execution will remain disabled until scope validation and server-side controls are implemented.</p></div><label className="ni-field-label">ASSET NAME</label><input className="ni-field" placeholder="e.g. Home lab network" disabled/><label className="ni-field-label">IP ADDRESS / CIDR RANGE</label><input className="ni-field" placeholder="e.g. 192.168.1.0/24" disabled/><div className="ni-field-hint">Registration form and ownership verification will be implemented in Phase 2.</div><button className="ni-btn primary ni-modal-submit" onClick={() => setShowScope(false)}>Close preview</button></section></div>}
    </main>
  );
}
