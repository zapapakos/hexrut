"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
  Activity, BatteryCharging, BookOpen, BriefcaseBusiness, CalendarDays, Command,
  Cpu, ExternalLink, Folder, Gauge, Github, Globe2, HardDrive, Image as ImageIcon,
  LayoutGrid, LockKeyhole, Mail, Maximize2, MessageSquare, Minus, Monitor, Music2,
  Search, Settings2, ShieldCheck, Square, UserRound, Wifi, X, Grip, Sparkles
} from "lucide-react";
import AppContent from "./AppContent";
import ServerMonitorWidget from "./ServerMonitorWidget";

const apps = [
  { id: "profile", name: "My Profile", desc: "Personal profile and social links", category: "Portfolio", Icon: UserRound, accent: "blue" },
  { id: "projects", name: "My Projects", desc: "Selected work and experiments", category: "Portfolio", Icon: Monitor, accent: "violet" },
  { id: "experience", name: "Experience", desc: "Journey, skills and milestones", category: "Portfolio", Icon: BriefcaseBusiness, accent: "cyan" },
  { id: "contact", name: "Contact", desc: "Get in touch", category: "Portfolio", Icon: Mail, accent: "emerald" },
  { id: "files", name: "File Explorer", desc: "Browse your digital files", category: "Personal", Icon: Folder, accent: "amber" },
  { id: "notes", name: "Notes", desc: "A space for thoughts", category: "Personal", Icon: Command, accent: "orange" },
  { id: "gallery", name: "Gallery", desc: "Photos and collections", category: "Personal", Icon: ImageIcon, accent: "pink" },
  { id: "music", name: "Music Player", desc: "Your listening space", category: "Personal", Icon: Music2, accent: "purple" },
  { id: "calendar", name: "Calendar", desc: "Dates and events", category: "Personal", Icon: CalendarDays, accent: "teal" },
  { id: "guestbook", name: "Guestbook", desc: "Messages from visitors", category: "Community", Icon: MessageSquare, accent: "rose" },
  { id: "visitors", name: "Visitor Logs", desc: "Website visitor activity", category: "Admin", Icon: Globe2, accent: "blue" },
  { id: "monitor", name: "Server Monitor", desc: "Live simulated system dashboard", category: "System", Icon: Gauge, accent: "lime" },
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
      const width = Math.min(760, Math.max(340, window.innerWidth - 48));
      const height = Math.min(560, Math.max(300, window.innerHeight - 170));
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
          <span className="brand-mark"><span>H</span></span>
          <strong>HEXRUT <b>OS</b></strong>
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
          <button className="rail-item" onClick={() => openApp(apps.find(app => app.id === "projects")!)}><BriefcaseBusiness size={17} /><span>Projects</span></button>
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
              <h1>A space to<br /><span>make things happen.</span></h1>
              <p>Welcome to HEXRUT OS. Your personal digital workspace for projects, ideas and everything you create.</p>
              <button className="primary-action" onClick={() => setLauncher(true)}><LayoutGrid size={17} /> Explore applications <span>↗</span></button>
            </div>
            <div className="welcome-visual" aria-hidden="true">
              <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit-core"><span>H</span></div>
              <div className="orbit-tag tag-a"><Activity size={15} /> ACTIVE</div>
              <div className="orbit-tag tag-b"><ShieldCheck size={15} /> SECURE SPACE</div>
              <div className="orbit-tag tag-c"><Cpu size={15} /> SYSTEM READY</div>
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
              <span className="info-icon accent-lime"><Activity size={18} /></span><span><strong>System telemetry</strong><small>Visual simulation · Demo mode</small></span><span className="live-badge">SIMULATED</span>
            </button>
          </div>
        </div>
        <ServerMonitorWidget onOpen={() => openApp(apps.find(app => app.id === "monitor")!)} />
      </section>

      {windows.filter(item => !item.minimized).map(item => {
        const app = apps.find(entry => entry.id === item.id)!;
        return (
          <section key={item.id} className={"os-window " + (item.maximized ? "window-maximized " : "") + (activeId === item.id ? "window-active" : "")}
            style={{ left: item.x, top: item.y, width: item.width, height: item.height, zIndex: item.z }}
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
            <div className="window-content"><AppContent appId={item.id} appName={app.name} /></div>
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
        <div className="footer-caption">HEXRUT OS <span>•</span> PERSONAL DIGITAL ENVIRONMENT <span>•</span> BUILD 03.0 <a href="/privacy">PRIVACY NOTICE</a></div>
      </footer>

      {launcher && <div className="launcher-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setLauncher(false); }}>
        <section className="app-launcher">
          <div className="launcher-header"><div><span className="eyebrow">HEXRUT OS</span><h2>Application Library</h2></div><button className="launcher-close" onClick={() => setLauncher(false)} aria-label="Close launcher"><X size={18} /></button></div>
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
