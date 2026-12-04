"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import FileExplorer from "./FileExplorer";
import JourneyPanel from "./JourneyPanel";
import {
  Activity, BatteryFull, CalendarDays, Command, Folder, Image as ImageIcon,
  LayoutGrid, Mail, Monitor, Music2, Search, Settings2, ShieldCheck,
  UserRound, Wifi, X, Minus, Square, Maximize2, Grip
} from "lucide-react";

const apps = [
  { id: "profile", name: "My Profile", desc: "About me and social links", category: "Portfolio", Icon: UserRound },
  { id: "projects", name: "My Projects", desc: "Selected work and experiments", category: "Portfolio", Icon: Monitor },
  { id: "experience", name: "Experience", desc: "Journey and milestones", category: "Portfolio", Icon: Activity },
  { id: "contact", name: "Contact", desc: "Get in touch", category: "Portfolio", Icon: Mail },
  { id: "files", name: "File Explorer", desc: "Browse your digital files", category: "Personal", Icon: Folder },
  { id: "notes", name: "Notes", desc: "A space for thoughts", category: "Personal", Icon: Command },
  { id: "gallery", name: "Gallery", desc: "Photos and collections", category: "Personal", Icon: ImageIcon },
  { id: "music", name: "Music Player", desc: "Your listening space", category: "Personal", Icon: Music2 },
  { id: "calendar", name: "Calendar", desc: "Dates and events", category: "Personal", Icon: CalendarDays },
  { id: "settings", name: "Settings", desc: "Personalize your desktop", category: "System", Icon: Settings2 }
] as const;

type App = (typeof apps)[number];
type WindowItem = {
  id: string;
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
  id: string;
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
  const zCounter = useRef(20);
  const pointerAction = useRef<PointerAction | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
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

  // Global pointer handlers keep dragging/resizing active even when the pointer
  // leaves the title bar or resize handle.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const action = pointerAction.current;
      if (!action) return;
      const dx = event.clientX - action.startX;
      const dy = event.clientY - action.startY;

      setWindows(current => current.map(item => {
        if (item.id !== action.id) return item;
        if (action.mode === "drag") {
          const maxX = Math.max(0, window.innerWidth - 120);
          const maxY = Math.max(58, window.innerHeight - 90);
          return {
            ...item,
            x: Math.max(0, Math.min(maxX, action.x + dx)),
            y: Math.max(58, Math.min(maxY, action.y + dy))
          };
        }
        return {
          ...item,
          width: Math.max(300, Math.min(window.innerWidth - item.x - 8, action.width + dx)),
          height: Math.max(230, Math.min(window.innerHeight - item.y - 80, action.height + dy))
        };
      }));
    };
    const onUp = () => { pointerAction.current = null; };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const filtered = useMemo(
    () => apps.filter(app => (app.name + " " + app.category).toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const time = now ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:--";
  const date = now ? now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }) : "Loading";

  const focusWindow = (id: string) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setWindows(current => current.map(item =>
      item.id === id ? { ...item, z, minimized: false } : item
    ));
  };

  const openApp = (app: App) => {
    setLauncher(false);
    setQuery("");
    zCounter.current += 1;
    const z = zCounter.current;

    setWindows(current => {
      const existing = current.find(item => item.id === app.id);
      if (existing) {
        return current.map(item =>
          item.id === app.id ? { ...item, minimized: false, z } : item
        );
      }

      const width = Math.min(app.id === "files" ? 1080 : app.id === "experience" ? 900 : 760, Math.max(320, window.innerWidth - 48));
      const height = Math.min(app.id === "files" ? 720 : app.id === "experience" ? 700 : 560, Math.max(280, window.innerHeight - 140));
      const offset = (current.length % 6) * 28;
      const x = Math.max(8, Math.min((window.innerWidth - width) / 2 + offset, window.innerWidth - width - 8));
      const y = Math.max(64, Math.min((window.innerHeight - height) / 2 - 18 + offset, window.innerHeight - height - 76));

      return [...current, {
        id: app.id, x, y, width, height, z,
        minimized: false, maximized: false
      }];
    });
  };

  const closeWindow = (id: string) => {
    setWindows(current => current.filter(item => item.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows(current => current.map(item =>
      item.id === id ? { ...item, minimized: true } : item
    ));
  };

  const toggleMaximize = (id: string) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setWindows(current => current.map(item => {
      if (item.id !== id) return item;
      if (item.maximized && item.restore) {
        return { ...item, ...item.restore, restore: undefined, maximized: false, z };
      }
      return {
        ...item,
        restore: { x: item.x, y: item.y, width: item.width, height: item.height },
        x: 8,
        y: 64,
        width: window.innerWidth - 16,
        height: window.innerHeight - 132,
        maximized: true,
        minimized: false,
        z
      };
    }));
  };

  const startPointer = (
    event: ReactPointerEvent<HTMLElement>,
    item: WindowItem,
    mode: "drag" | "resize"
  ) => {
    event.preventDefault();
    event.stopPropagation();
    if (item.maximized) return;
    focusWindow(item.id);
    pointerAction.current = {
      id: item.id,
      mode,
      startX: event.clientX,
      startY: event.clientY,
      x: item.x,
      y: item.y,
      width: item.width,
      height: item.height
    };
  };

  return (
    <main className="os-screen">
      <div className="glow glow-a" /><div className="glow glow-b" /><div className="grid-bg" />
      <header className="topbar">
        <div className="brand"><b className="mark">H</b><strong>HEXRUT <span>OS</span></strong><i /><small>Personal Space</small></div>
        <div className="status"><Wifi /><BatteryFull /><i /><div><b>{time}</b><small>{date}</small></div><button onClick={() => setNotice("Public profile preview is coming in the Portfolio phase.")} aria-label="Profile"><UserRound /></button></div>
      </header>

      <section className="workspace">
        <div className="welcome">
          <label><em /> YOUR DIGITAL ENVIRONMENT</label>
          <h1>A space to<br /><span>make things happen.</span></h1>
          <p>Welcome to HEXRUT OS. Explore projects, ideas<br className="desktop-break" /> and the things that make this space yours.</p>
          <button className="explore" onClick={() => setLauncher(true)}><LayoutGrid /> Explore applications <b>↗</b></button>
        </div>
        <div className="shortcuts">
          {apps.slice(0, 6).map(app => <button key={app.id} onClick={() => openApp(app)}>
            <span className={"app-icon " + app.id}><app.Icon /></span><small>{app.name}</small>
          </button>)}
        </div>
        <aside className="system-note"><label><em /> SYSTEM NOTE</label><p>Your digital space is ready.<br />More experiences are on the way.</p><small>HEXRUT OS　•　BUILD 02.1</small></aside>
      </section>

      {windows.filter(item => !item.minimized).map(item => {
        const app = apps.find(entry => entry.id === item.id)!;
        return (
          <section
            key={item.id}
            className={`os-window ${item.maximized ? "window-maximized" : ""}`}
            style={{ left: item.x, top: item.y, width: item.width, height: item.height, zIndex: item.z }}
            onPointerDown={() => focusWindow(item.id)}
          >
            <header className="window-bar" onPointerDown={event => startPointer(event, item, "drag")}>
              <div className="window-controls">
                <button className="control-close" title="Close" aria-label={`Close ${app.name}`} onPointerDown={event => event.stopPropagation()} onClick={() => closeWindow(item.id)}><X /></button>
                <button className="control-min" title="Minimize" aria-label={`Minimize ${app.name}`} onPointerDown={event => event.stopPropagation()} onClick={() => minimizeWindow(item.id)}><Minus /></button>
                <button className="control-max" title={item.maximized ? "Restore" : "Maximize"} aria-label={item.maximized ? "Restore" : "Maximize"} onPointerDown={event => event.stopPropagation()} onClick={() => toggleMaximize(item.id)}>{item.maximized ? <Square /> : <Maximize2 />}</button>
              </div>
              <div className="window-heading"><span className={"window-app-icon " + app.id}><app.Icon /></span><span>{app.name}</span></div>
              <span className="window-drag-hint"><Grip size={14} /></span>
            </header>
            {item.id === "files" ? (
              <div className="window-content app-content"><FileExplorer /></div>
            ) : item.id === "experience" ? (
              <div className="window-content app-content"><JourneyPanel /></div>
            ) : (
              <div className="window-content">
                <div className={"app-icon hero " + app.id}><app.Icon /></div>
                <label>{app.category.toUpperCase()} APPLICATION</label>
                <h2>{app.name}</h2><p>{app.desc}</p>
                <div className="coming"><em /> This application is part of the HEXRUT OS roadmap.</div>
                <span className="window-build">HEXRUT OS · BUILD 02.1</span>
              </div>
            )}
            {!item.maximized && <button className="resize-handle" aria-label={`Resize ${app.name}`} onPointerDown={event => startPointer(event, item, "resize")}><Grip size={15} /></button>}
          </section>
        );
      })}

      <footer className="bottom">
        <nav className="dock">
          <button className="launcher-button" onClick={() => setLauncher(value => !value)} aria-label="App Library"><LayoutGrid /></button>
          <i />
          {windows.map(item => {
            const app = apps.find(entry => entry.id === item.id)!;
            const minimized = item.minimized;
            return <button key={item.id} title={`${app.name}${minimized ? " — minimized" : ""}`} aria-label={`Restore ${app.name}`} onClick={() => focusWindow(item.id)} className={!minimized ? "selected" : ""}>
              <app.Icon />{!minimized && <b className="dock-dot" />}
              {minimized && <b className="dock-dot dock-dot-muted" />}
            </button>;
          })}
          <i />
          <button onClick={() => openApp(apps.find(app => app.id === "settings")!)} aria-label="Open Settings" title="Settings"><Settings2 /></button>
        </nav>
        <small>DESIGNED AS A DIGITAL SPACE　•　HEXRUT</small>
      </footer>

      {launcher && <div className="scrim" onMouseDown={event => { if (event.target === event.currentTarget) setLauncher(false); }}>
        <section className="library">
          <div className="library-head"><div><label>APPLICATIONS</label><h2>App Library</h2></div><button className="close" onClick={() => setLauncher(false)}><X /></button></div>
          <div className="search"><Search /><input autoFocus placeholder="Search applications..." value={query} onChange={event => setQuery(event.target.value)} /><kbd>ESC</kbd></div>
          <div className="app-grid">{filtered.map(app => <button key={app.id} onClick={() => openApp(app)}><span className={"app-icon " + app.id}><app.Icon /></span><b>{app.name}</b><small>{app.category}</small></button>)}{!filtered.length && <p className="empty">No applications found.</p>}</div>
          <div className="library-foot"><b>HEXRUT OS</b><span>Press Ctrl + K to toggle</span></div>
        </section>
      </div>}
      {notice && <div className="toast"><ShieldCheck /><span>{notice}</span><button onClick={() => setNotice("")}><X /></button></div>}
    </main>
  );
}
