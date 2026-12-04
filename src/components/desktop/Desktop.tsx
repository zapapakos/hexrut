"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  Activity, ArrowDownUp, BatteryCharging, BookOpen, BriefcaseBusiness, CalendarDays, Command,
  Cpu, Droplets, ExternalLink, Fan, Folder, Gauge, Github, Globe2, HardDrive, Image as ImageIcon,
  LayoutGrid, LockKeyhole, Mail, Maximize2, MemoryStick, MessageSquare, Minus, Monitor, Music2,
  Radio, Search, Settings2, ShieldCheck, Square, Thermometer, UserRound, Wifi, X, Grip, Sparkles
} from "lucide-react";
import AppContent from "./AppContent";
import ServerMonitorWidget from "./ServerMonitorWidget";

const apps = [
  { id: "profile", name: "My Profile", desc: "Personal profile and social links", category: "Portfolio", Icon: UserRound, accent: "blue" },
  { id: "experience", name: "Experience", desc: "Journey, skills and milestones", category: "Portfolio", Icon: BriefcaseBusiness, accent: "cyan" },
  { id: "contact", name: "Contact", desc: "Get in touch", category: "Portfolio", Icon: Mail, accent: "emerald" },
  { id: "files", name: "File Explorer", desc: "Browse your digital files", category: "Personal", Icon: Folder, accent: "amber" },
  { id: "notes", name: "Notes", desc: "A space for thoughts", category: "Personal", Icon: Command, accent: "orange" },
  { id: "gallery", name: "Gallery", desc: "Photos and collections", category: "Personal", Icon: ImageIcon, accent: "pink" },
  { id: "music", name: "Music Player", desc: "Your listening space", category: "Personal", Icon: Music2, accent: "purple" },
  { id: "calendar", name: "Calendar", desc: "Dates and events", category: "Personal", Icon: CalendarDays, accent: "teal" },
  { id: "guestbook", name: "Guestbook", desc: "Messages from visitors", category: "Community", Icon: MessageSquare, accent: "rose" },
  { id: "visitors", name: "Visitor Logs", desc: "Website visitor activity", category: "Admin", Icon: Globe2, accent: "blue" },
  { id: "monitor", name: "Server Monitor", desc: "System performance dashboard", category: "System", Icon: Gauge, accent: "lime" },
  { id: "settings", name: "Settings", desc: "Personalize your desktop", category: "System", Icon: Settings2, accent: "slate" },
  { id: "admin", name: "Admin Login", desc: "Secure administration", category: "Admin", Icon: LockKeyhole, accent: "red" }
] as const;

type App = (typeof apps)[number];
type WindowItem = {
  id: App["id"];
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
  restore?: { x: number; y: number; width: number; height: number };
};
type PointerAction = {
  id: App["id"];
  pointerId: number;
  mode: "drag" | "resize";
  startX: number;
  startY: number;
  x: number;
  y: number;
  width: number;
  height: number;
};

function HomeServerShowcase() {
  const [metrics,setMetrics]=useState({
    cpu:19,ram:40,gpu:90,ssd:61,
    cpuTemp:74,gpuTemp:56,gpuHotspot:90,vram:20.4,
    fanRPM:829,pumpRPM:2418,down:73,up:5,
    history:[34,38,36,42,39,44,40,45,42,37,31,27,22,19,21,18]
  });

  useEffect(()=>{
    const timer=window.setInterval(()=>{
      setMetrics(old=>{
        const cpu=Math.max(6,Math.min(88,old.cpu+Math.round(Math.random()*10-5)));
        return {
          ...old,
          cpu,
          ram:Math.max(30,Math.min(78,old.ram+Math.round(Math.random()*4-2))),
          gpu:Math.max(8,Math.min(96,old.gpu+Math.round(Math.random()*12-6))),
          cpuTemp:Math.max(48,Math.min(86,old.cpuTemp+Math.round(Math.random()*3-1))),
          gpuTemp:Math.max(42,Math.min(78,old.gpuTemp+Math.round(Math.random()*3-1))),
          gpuHotspot:Math.max(54,Math.min(94,old.gpuHotspot+Math.round(Math.random()*4-2))),
          vram:Math.max(7.2,Math.min(31.5,old.vram+(Math.random()-.5)*.45)),
          fanRPM:Math.max(720,Math.min(1850,old.fanRPM+Math.round(Math.random()*40-20))),
          pumpRPM:Math.max(2100,Math.min(2850,old.pumpRPM+Math.round(Math.random()*24-12))),
          down:Math.max(4,Math.min(95,old.down+Math.round(Math.random()*12-6))),
          up:Math.max(2,Math.min(60,old.up+Math.round(Math.random()*6-3))),
          history:[...old.history.slice(-15),cpu]
        };
      });
    },1500);
    return ()=>window.clearInterval(timer);
  },[]);

  const performance=[
    {label:"CPU",value:metrics.cpu,icon:Cpu,tone:"red"},
    {label:"DDR5 RAM",value:metrics.ram,icon:MemoryStick,tone:"gold"},
    {label:"GPU",value:metrics.gpu,icon:Gauge,tone:"cyan"},
    {label:"NVMe SSD",value:metrics.ssd,icon:HardDrive,tone:"red"}
  ];
  const thermal=[
    {label:"CPU package",value:metrics.cpuTemp+"°C",icon:Thermometer},
    {label:"GPU core / hotspot",value:metrics.gpuTemp+"° / "+metrics.gpuHotspot+"°C",icon:Thermometer},
    {label:"GPU VRAM",value:metrics.vram.toFixed(1)+" / 32 GB",icon:MemoryStick},
    {label:"Case / radiator fans",value:metrics.fanRPM.toLocaleString()+" RPM",icon:Fan},
    {label:"AIO pump",value:metrics.pumpRPM.toLocaleString()+" RPM",icon:Droplets},
    {label:"Network down / up",value:metrics.down+"/"+metrics.up+" Mbps",icon:ArrowDownUp},
    {label:"Telemetry engine",value:"ACTIVE",icon:Radio}
  ];

  return <div className="home-server-panels">
    <section className="home-server-card">
      <div className="home-server-heading">
        <span className="home-server-icon"><Activity size={18}/></span>
        <div><small>SYSTEM OVERVIEW</small><h3>Server Monitor</h3></div>
      </div>
      <div className="home-server-rig">
        <span className="home-server-rig-icon"><Cpu size={23}/><i>PC</i></span>
        <div><strong>PC Cap Ayam Sahaja</strong><small>SHOWCASE HARDWARE PROFILE</small></div>
      </div>
      <div className="home-server-status"><i/> SYSTEM ONLINE</div>
      <div className="home-server-section-label">LIVE PERFORMANCE</div>
      <div className="home-server-metrics">
        {performance.map(item=>{
          const Icon=item.icon;
          return <div className="home-server-metric" key={item.label}>
            <div><span><Icon size={13}/>{item.label}</span><strong>{item.value}<small>%</small></strong></div>
            <span className={"home-server-track "+item.tone}><i style={{width:item.value+"%"}}/></span>
          </div>;
        })}
      </div>
      <div className="home-server-chart">
        <div><span>CPU LOAD HISTORY</span><b>LIVE GRAPH</b></div>
        <div className="home-server-bars">{metrics.history.map((v,i)=><i key={i} style={{height:v+"%"}}/>)}</div>
        <small><span>LAST 30 SEC</span><span>NOW</span></small>
      </div>
      <div className="home-server-demo-label">DEMO TELEMETRY · REFRESHING</div>
    </section>

    <section className="home-thermal-card">
      <div className="home-thermal-heading">THERMALS & COOLING</div>
      <div className="home-thermal-list">
        {thermal.map(item=>{
          const Icon=item.icon;
          return <div className="home-thermal-row" key={item.label}>
            <span><Icon size={13}/>{item.label}</span><strong className={item.value==="ACTIVE"?"is-active":""}>{item.value}</strong>
          </div>;
        })}
      </div>
    </section>
  </div>;
}

export default function Desktop() {
  const [now, setNow] = useState<Date | null>(null);
  const [launcher, setLauncher] = useState(false);
  const [query, setQuery] = useState("");
  const [windows, setWindows] = useState<WindowItem[]>([]);
  const [notice, setNotice] = useState("");
  const [activeId, setActiveId] = useState<App["id"] | null>(null);
  const zCounter = useRef(20);
  const pointerAction = useRef<PointerAction | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    const palettes: Record<string, [string,string]> = {
      blue:["#317fcf","#7955c4"], violet:["#7651c4","#a34cc0"],
      cyan:["#168da5","#426dcc"], emerald:["#168568","#3676be"],
      amber:["#ae6a24","#b94f75"], rose:["#b84578","#784fbd"]
    };
    fetch("/api/site-content",{cache:"no-store"}).then(async response=>{
      if(!response.ok)return null;
      return response.json();
    }).then(data=>{
      const accent=data?.settings?.theme?.accent;
      if(typeof accent==="string"&&palettes[accent]){
        document.documentElement.style.setProperty("--user-accent-1",palettes[accent][0]);
        document.documentElement.style.setProperty("--user-accent-2",palettes[accent][1]);
      }
    }).catch(()=>undefined);
  },[]);


  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const action = pointerAction.current;
      if (!action || action.pointerId !== event.pointerId) return;
      const dx = event.clientX - action.startX;
      const dy = event.clientY - action.startY;
      setWindows(current => current.map(item => {
        if (item.id !== action.id) return item;
        if (action.mode === "drag") {
          const maxX = Math.max(0, window.innerWidth - 140);
          const maxY = Math.max(58, window.innerHeight - 110);
          return { ...item, x: Math.max(0, Math.min(maxX, action.x + dx)), y: Math.max(58, Math.min(maxY, action.y + dy)) };
        }
        return {
          ...item,
          width: Math.max(320, Math.min(window.innerWidth - item.x - 8, action.width + dx)),
          height: Math.max(260, Math.min(window.innerHeight - item.y - 92, action.height + dy))
        };
      }));
    };
    const onUp = (event: PointerEvent) => {
      if (pointerAction.current?.pointerId === event.pointerId) pointerAction.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  useEffect(() => {
    const onResize = () => setWindows(current => current.map(item => item.maximized
      ? { ...item, x: 8, y: 68, width: window.innerWidth - 16, height: window.innerHeight - 152 }
      : { ...item, x: Math.min(item.x, Math.max(8, window.innerWidth - 320)), y: Math.min(item.y, Math.max(64, window.innerHeight - 270)) }
    ));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setLauncher(value => !value);
      }
      if (event.key === "Escape") {
        setLauncher(false);
        pointerAction.current = null;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = useMemo(
    () => apps.filter(app => (app.name + " " + app.category).toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  const time = now ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:--";
  const date = now ? now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }) : "Loading";

  const focusWindow = (id: App["id"]) => {
    zCounter.current += 1;
    setActiveId(id);
    setWindows(current => current.map(item => item.id === id ? { ...item, z: zCounter.current, minimized: false } : item));
  };

  const openApp = (app: App) => {
    setLauncher(false);
    setQuery("");
    zCounter.current += 1;
    const z = zCounter.current;
    setActiveId(app.id);
    setWindows(current => {
      const existing = current.find(item => item.id === app.id);
      if (existing) return current.map(item => item.id === app.id ? { ...item, minimized: false, z } : item);
      const width = Math.min(app.id === "monitor" ? 1040 : 760, Math.max(340, window.innerWidth - 48));
      const height = Math.min(app.id === "monitor" ? 650 : 560, Math.max(300, window.innerHeight - 145));
      const offset = (current.length % 7) * 25;
      const x = Math.max(8, Math.min((window.innerWidth - width) / 2 + offset, window.innerWidth - width - 8));
      const y = Math.max(70, Math.min((window.innerHeight - height) / 2 - 18 + offset, window.innerHeight - height - 86));
      return [...current, { id: app.id, x, y, width, height, z, minimized: false, maximized: false }];
    });
  };

  const closeWindow = (id: App["id"]) => {
    setWindows(current => current.filter(item => item.id !== id));
    setActiveId(current => current === id ? null : current);
  };

  const minimizeWindow = (id: App["id"]) => {
    setWindows(current => current.map(item => item.id === id ? { ...item, minimized: true } : item));
    setActiveId(current => current === id ? null : current);
    pointerAction.current = null;
  };

  const toggleMaximize = (id: App["id"]) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setActiveId(id);
    setWindows(current => current.map(item => {
      if (item.id !== id) return item;
      if (item.maximized && item.restore) return { ...item, ...item.restore, restore: undefined, maximized: false, z };
      return {
        ...item,
        restore: { x: item.x, y: item.y, width: item.width, height: item.height },
        x: 8, y: 68, width: window.innerWidth - 16, height: window.innerHeight - 152,
        maximized: true, minimized: false, z
      };
    }));
  };

  const startPointer = (event: ReactPointerEvent<HTMLElement>, item: WindowItem, mode: "drag" | "resize") => {
    if (mode === "drag" && (event.target as HTMLElement).closest("button")) return;
    event.preventDefault();
    event.stopPropagation();
    if (item.maximized) return;
    focusWindow(item.id);
    try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* Global listeners are fallback. */ }
    pointerAction.current = {
      id: item.id, pointerId: event.pointerId, mode,
      startX: event.clientX, startY: event.clientY,
      x: item.x, y: item.y, width: item.width, height: item.height
    };
  };

  return (
    <main className="os-screen">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="ambient-grid" />
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-label="hexrut OS processor icon"><Cpu size={17} strokeWidth={2.35}/></span>
          <strong>hexrut <b>OS</b></strong>
          <i className="brand-divider" />
          <small>Personal Space</small>
        </div>
        <div className="topbar-right">
          <span className="system-pill"><span className="status-dot" /> SYSTEM ONLINE</span>
          <div className="top-clock"><strong>{time}</strong><small>{date}</small></div>
          <button className="top-avatar" onClick={() => openApp(apps.find(app => app.id === "admin")!)} aria-label="Open admin login"><UserRound size={17} /></button>
        </div>
      </header>

      <section className="desktop-workspace">
        <aside className="desktop-rail">
          <div className="rail-label">WORKSPACE</div>
          <button className="rail-item active" onClick={() => setLauncher(true)}><LayoutGrid size={17} /><span>Applications</span><kbd>⌘ K</kbd></button>
          <button className="rail-item" onClick={() => openApp(apps.find(app => app.id === "guestbook")!)}><MessageSquare size={17} /><span>Guestbook</span></button>
          <div className="rail-separator" />
          <div className="rail-label">SYSTEM</div>
          <button className="rail-item" onClick={() => openApp(apps.find(app => app.id === "monitor")!)}><Gauge size={17} /><span>System Monitor</span><span className="rail-live">LIVE</span></button>
          <button className="rail-item" onClick={() => openApp(apps.find(app => app.id === "settings")!)}><Settings2 size={17} /><span>Settings</span></button>
          <div className="rail-spacer" />
          <div className="rail-profile">
            <div className="profile-orb">Z</div><div><strong>HEXRUT USER</strong><small>Personal workspace</small></div>
          </div>
        </aside>

        <div className="desktop-main">
          <div className="welcome-panel">
            <div className="welcome-copy">
              <span className="eyebrow"><Sparkles size={13} /> YOUR DIGITAL ENVIRONMENT</span>
              <h1>Your digital space.<br /><span>Made for what matters.</span></h1>
              <p>Everything you need in one place — your applications, tools and personal workspace, designed around the way you work.</p>
              <button className="primary-action" onClick={() => setLauncher(true)}><LayoutGrid size={17} /> Explore applications <span>↗</span></button>
            </div>
            <div className="welcome-visual home-server-visual">
              <HomeServerShowcase/>
            </div>
          </div>

          <div className="section-heading"><div><span className="eyebrow">QUICK ACCESS</span><h2>Your applications</h2></div><button onClick={() => setLauncher(true)}>View all <span>↗</span></button></div>
          <div className="quick-grid">
            {apps.slice(0, 8).map(app => (
              <button key={app.id} className="quick-card" onClick={() => openApp(app)}>
                <span className={"quick-icon accent-" + app.accent}><app.Icon size={20} /></span>
                <span className="quick-meta"><strong>{app.name}</strong><small>{app.category}</small></span><span className="quick-arrow">↗</span>
              </button>
            ))}
          </div>
          <div className="desktop-bottom-cards">
            <button className="info-card guest-card" onClick={() => openApp(apps.find(app => app.id === "guestbook")!)}>
              <span className="info-icon accent-rose"><MessageSquare size={18} /></span><span><strong>Guestbook</strong><small>Leave a message for this space</small></span><span className="info-arrow">↗</span>
            </button>
            <button className="info-card monitor-card" onClick={() => openApp(apps.find(app => app.id === "monitor")!)}>
              <span className="info-icon accent-lime"><Activity size={18} /></span><span><strong>System telemetry</strong><small>Hardware and performance overview</small></span>
            </button>
          </div>
        </div>
        <ServerMonitorWidget onOpen={() => openApp(apps.find(app => app.id === "monitor")!)} />
      </section>

      {windows.filter(item => !item.minimized || item.id === "music").map(item => {
        const app = apps.find(entry => entry.id === item.id)!;
        return (
          <section key={item.id} className={"os-window " + (item.maximized ? "window-maximized " : "") + (activeId === item.id ? "window-active" : "")}
            style={{ left: item.x, top: item.y, width: item.width, height: item.height, zIndex: item.z, display: item.minimized ? "none" : undefined }}
            onPointerDown={() => focusWindow(item.id)}>
            <header className="window-bar" onPointerDown={event => startPointer(event, item, "drag")}>
              <div className="window-controls">
                <button type="button" className="control-close" title="Close" aria-label={"Close " + app.name} onPointerDown={event => event.stopPropagation()} onClick={() => closeWindow(item.id)}><X /></button>
                <button type="button" className="control-min" title="Minimize to dock" aria-label={"Minimize " + app.name} onPointerDown={event => event.stopPropagation()} onClick={() => minimizeWindow(item.id)}><Minus /></button>
                <button type="button" className="control-max" title={item.maximized ? "Restore" : "Maximize"} aria-label={item.maximized ? "Restore window" : "Maximize window"} onPointerDown={event => event.stopPropagation()} onClick={() => toggleMaximize(item.id)}>{item.maximized ? <Square /> : <Maximize2 />}</button>
              </div>
              <div className="window-heading"><span className={"window-app-icon accent-" + app.accent}><app.Icon size={14} /></span><span>{app.name}</span></div>
              <span className="window-drag-hint"><Grip size={15} /></span>
            </header>
            <div className={"window-content " + (item.id === "monitor" ? "monitor-window-content" : "")}><AppContent appId={item.id} appName={app.name} /></div>
            {!item.maximized && <button type="button" className="resize-handle" aria-label={"Resize " + app.name} onPointerDown={event => startPointer(event, item, "resize")}><Grip size={15} /></button>}
          </section>
        );
      })}

      <footer className="bottom-area">
        <nav className="dock">
          <button className="dock-launcher" onClick={() => setLauncher(value => !value)} aria-label="Open application launcher" title="Applications"><LayoutGrid size={19} /></button>
          <span className="dock-divider" />
          <div className="dock-windows">
            {windows.map(item => {
              const app = apps.find(entry => entry.id === item.id)!;
              const minimized = item.minimized;
              return (
                <button key={item.id} type="button"
                  className={"dock-app " + (minimized ? "is-minimized" : "is-open") + (activeId === item.id && !minimized ? " is-active" : "")}
                  title={minimized ? app.name + " — Minimized. Click to restore." : app.name + " — Open. Click to focus."}
                  aria-label={minimized ? "Restore minimized " + app.name : "Focus " + app.name}
                  aria-pressed={!minimized && activeId === item.id}
                  onClick={() => focusWindow(item.id)}>
                  <span className={"dock-app-icon accent-" + app.accent}><app.Icon size={17} /></span>
                  <span className="dock-app-label">{app.name}</span>
                  <span className={"dock-state " + (minimized ? "state-minimized" : "state-open")}>{minimized ? "MINIMIZED" : "OPEN"}</span>
                </button>
              );
            })}
          </div>
          <span className="dock-divider" />
          <button className="dock-utility" onClick={() => openApp(apps.find(app => app.id === "settings")!)} aria-label="Open Settings" title="Settings"><Settings2 size={18} /></button>
        </nav>
        <div className="footer-caption">hexrut OS <span>•</span> PERSONAL DIGITAL ENVIRONMENT <span>•</span> BUILD 03.0 <a href="/privacy">PRIVACY NOTICE</a></div>
      </footer>

      {launcher && <div className="launcher-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setLauncher(false); }}>
        <section className="app-launcher">
          <div className="launcher-header"><div><span className="eyebrow">hexrut OS</span><h2>Application Library</h2></div><button className="launcher-close" onClick={() => setLauncher(false)} aria-label="Close launcher"><X size={18} /></button></div>
          <div className="launcher-search"><Search size={17} /><input autoFocus placeholder="Search apps and tools..." value={query} onChange={event => setQuery(event.target.value)} /><kbd>ESC</kbd></div>
          {(["Portfolio", "Personal", "Community", "System", "Admin"] as const).map(category => {
            const entries = filtered.filter(app => app.category === category);
            if (!entries.length) return null;
            return <div className="launcher-group" key={category}><div className="launcher-group-title">{category}</div><div className="launcher-grid">
              {entries.map(app => <button key={app.id} className="launcher-app" onClick={() => openApp(app)}><span className={"quick-icon accent-" + app.accent}><app.Icon size={20} /></span><strong>{app.name}</strong><small>{app.desc}</small></button>)}
            </div></div>;
          })}
          {!filtered.length && <p className="launcher-empty">No applications found.</p>}
          <div className="launcher-foot"><span>14 APPLICATIONS</span><span>CTRL + K TO OPEN</span></div>
        </section>
      </div>}
      {notice && <div className="toast"><ShieldCheck size={17} /><span>{notice}</span><button onClick={() => setNotice("")}><X size={15} /></button></div>}
    </main>
  );
}
