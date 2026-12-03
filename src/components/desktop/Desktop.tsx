"use client";
import { useEffect, useMemo, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Activity, BatteryFull, CalendarDays, Command, Folder, Image, LayoutGrid, Mail, Monitor, Music2, Search, Settings2, ShieldCheck, UserRound, Wifi, X, Minus, Square, Maximize2, Grip } from "lucide-react";

const apps = [
  { id: "profile", name: "My Profile", desc: "About me and social links", category: "Portfolio", Icon: UserRound },
  { id: "projects", name: "My Projects", desc: "Selected work and experiments", category: "Portfolio", Icon: Monitor },
  { id: "experience", name: "Experience", desc: "Journey and milestones", category: "Portfolio", Icon: Activity },
  { id: "contact", name: "Contact", desc: "Get in touch", category: "Portfolio", Icon: Mail },
  { id: "files", name: "File Explorer", desc: "Browse your digital files", category: "Personal", Icon: Folder },
  { id: "notes", name: "Notes", desc: "A space for thoughts", category: "Personal", Icon: Command },
  { id: "gallery", name: "Gallery", desc: "Photos and collections", category: "Personal", Icon: Image },
  { id: "music", name: "Music Player", desc: "Your listening space", category: "Personal", Icon: Music2 },
  { id: "calendar", name: "Calendar", desc: "Dates and events", category: "Personal", Icon: CalendarDays },
  { id: "settings", name: "Settings", desc: "Personalize your desktop", category: "System", Icon: Settings2 }
];
type App = (typeof apps)[number];
type WindowItem = { id: string; x: number; y: number; width: number; height: number; z: number; minimized: boolean; maximized: boolean; restore?: { x: number; y: number; width: number; height: number } };
type PointerAction = { id: string; pointerX: number; pointerY: number; x: number; y: number; width: number; height: number; mode: "drag" | "resize" };

export default function Desktop() {
  const [now, setNow] = useState<Date | null>(null);
  const [launcher, setLauncher] = useState(false);
  const [query, setQuery] = useState("");
  const [windows, setWindows] = useState<WindowItem[]>([]);
  const [topZ, setTopZ] = useState(20);
  const [pointerAction, setPointerAction] = useState<PointerAction | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); setLauncher(value => !value);
      }
      if (event.key === "Escape") { setLauncher(false); setPointerAction(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!pointerAction) return;
    const move = (event: PointerEvent) => {
      const dx = event.clientX - pointerAction.pointerX;
      const dy = event.clientY - pointerAction.pointerY;
      setWindows(current => current.map(item => {
        if (item.id !== pointerAction.id) return item;
        if (pointerAction.mode === "drag") {
          const maxX = Math.max(8, window.innerWidth - 160);
          const maxY = Math.max(58, window.innerHeight - 90);
          return { ...item, x: Math.min(maxX, Math.max(0, pointerAction.x + dx)), y: Math.min(maxY, Math.max(58, pointerAction.y + dy)) };
        }
        return { ...item, width: Math.max(300, Math.min(window.innerWidth - 24, pointerAction.width + dx)), height: Math.max(230, Math.min(window.innerHeight - 90, pointerAction.height + dy)) };
      }));
    };
    const stop = () => setPointerAction(null);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", stop); window.removeEventListener("pointercancel", stop); };
  }, [pointerAction]);

  const filtered = useMemo(() => apps.filter(app => (app.name + " " + app.category).toLowerCase().includes(query.toLowerCase())), [query]);
  const time = now ? now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:--";
  const date = now ? now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }) : "Loading";

  const focusWindow = (id: string) => {
    const z = topZ + 1; setTopZ(z);
    setWindows(current => current.map(item => item.id === id ? { ...item, z, minimized: false } : item));
  };
  const openApp = (app: App) => {
    setLauncher(false); setQuery("");
    const existing = windows.find(item => item.id === app.id);
    if (existing) { focusWindow(app.id); return; }
    const width = Math.min(680, Math.max(330, window.innerWidth - 48));
    const height = Math.min(500, Math.max(300, window.innerHeight - 150));
    const z = topZ + 1; setTopZ(z);
    setWindows(current => [...current, { id: app.id, x: Math.max(18, (window.innerWidth - width) / 2), y: Math.max(72, (window.innerHeight - height) / 2 - 20), width, height, z, minimized: false, maximized: false }]);
  };
  const closeWindow = (id: string) => setWindows(current => current.filter(item => item.id !== id));
  const minimizeWindow = (id: string) => setWindows(current => current.map(item => item.id === id ? { ...item, minimized: true } : item));
  const toggleMaximize = (id: string) => {
    const z = topZ + 1; setTopZ(z);
    setWindows(current => current.map(item => {
      if (item.id !== id) return item;
      if (item.maximized && item.restore) return { ...item, ...item.restore, maximized: false, restore: undefined, z };
      return { ...item, restore: { x: item.x, y: item.y, width: item.width, height: item.height }, x: 12, y: 68, width: window.innerWidth - 24, height: window.innerHeight - 148, maximized: true, z };
    }));
  };
  const beginPointer = (event: ReactPointerEvent, item: WindowItem, mode: "drag" | "resize") => {
    if (item.maximized) return;
    if (mode === "drag" && (event.target as HTMLElement).closest("button")) return;
    event.preventDefault(); focusWindow(item.id);
    setPointerAction({ id: item.id, pointerX: event.clientX, pointerY: event.clientY, x: item.x, y: item.y, width: item.width, height: item.height, mode });
  };

  return <main className="os-screen"><div className="glow glow-a"/><div className="glow glow-b"/><div className="grid-bg"/>
    <header className="topbar"><div className="brand"><b className="mark">H</b><strong>HEXRUT <span>OS</span></strong><i/><small>Personal Space</small></div><div className="status"><Wifi/><BatteryFull/><i/><div><b>{time}</b><small>{date}</small></div><button onClick={() => setNotice("Public profile preview is coming in the Portfolio phase.")} aria-label="Profile"><UserRound/></button></div></header>
    <section className="workspace"><div className="welcome"><label><em/> YOUR DIGITAL ENVIRONMENT</label><h1>A space to<br/><span>make things happen.</span></h1><p>Welcome to HEXRUT OS. Explore projects, ideas<br className="desktop-break"/> and the things that make this space yours.</p><button className="explore" onClick={() => setLauncher(true)}><LayoutGrid/> Explore applications <b>↗</b></button></div>
      <div className="shortcuts">{apps.slice(0, 6).map(app => <button key={app.id} onClick={() => openApp(app)}><span className={"app-icon " + app.id}><app.Icon/></span><small>{app.name}</small></button>)}</div>
      <aside className="system-note"><label><em/> SYSTEM NOTE</label><p>Your digital space is ready.<br/>More experiences are on the way.</p><small>HEXRUT OS　•　BUILD 02</small></aside>
    </section>

    {windows.filter(item => !item.minimized).map(item => {
      const app = apps.find(entry => entry.id === item.id)!;
      return <section key={item.id} className={`os-window ${item.maximized ? "window-maximized" : ""}`} style={{ left: item.x, top: item.y, width: item.width, height: item.height, zIndex: item.z }} onPointerDown={() => focusWindow(item.id)}>
        <header className="window-bar" onPointerDown={event => beginPointer(event, item, "drag")}>
          <div className="window-controls"><button className="control-close" title="Close" onClick={() => closeWindow(item.id)}><X/></button><button className="control-min" title="Minimize" onClick={() => minimizeWindow(item.id)}><Minus/></button><button className="control-max" title={item.maximized ? "Restore" : "Maximize"} onClick={() => toggleMaximize(item.id)}>{item.maximized ? <Square/> : <Maximize2/>}</button></div>
          <div className="window-heading"><span className={"window-app-icon " + app.id}><app.Icon/></span><span>{app.name}</span></div>
          <span className="window-drag-hint"><Grip size={14}/></span>
        </header>
        <div className="window-content"><div className={"app-icon hero " + app.id}><app.Icon/></div><label>{app.category.toUpperCase()} APPLICATION</label><h2>{app.name}</h2><p>{app.desc}</p><div className="coming"><em/> This application is part of the HEXRUT OS roadmap.</div><span className="window-build">HEXRUT OS · BUILD 02</span></div>
        {!item.maximized && <button className="resize-handle" aria-label="Resize window" onPointerDown={event => beginPointer(event, item, "resize")}><Grip size={15}/></button>}
      </section>;
    })}

    <footer className="bottom"><nav className="dock"><button className="launcher-button" onClick={() => setLauncher(value => !value)} aria-label="App Library"><LayoutGrid/></button><i/>{apps.slice(0, 5).map(app => { const opened = windows.some(item => item.id === app.id); const minimized = windows.some(item => item.id === app.id && item.minimized); return <button key={app.id} title={app.name} onClick={() => openApp(app)} className={opened ? "selected" : ""}><app.Icon/>{opened && <b className={minimized ? "dock-dot dock-dot-muted" : "dock-dot"}/>}</button>; })}<i/><button onClick={() => openApp(apps[9])} aria-label="Settings" title="Settings" className={windows.some(item => item.id === "settings") ? "selected" : ""}><Settings2/>{windows.some(item => item.id === "settings") && <b className="dock-dot"/>}</button></nav><small>DESIGNED AS A DIGITAL SPACE　•　HEXRUT</small></footer>

    {launcher && <div className="scrim" onMouseDown={event => { if (event.target === event.currentTarget) setLauncher(false); }}><section className="library"><div className="library-head"><div><label>APPLICATIONS</label><h2>App Library</h2></div><button className="close" onClick={() => setLauncher(false)}><X/></button></div><div className="search"><Search/><input autoFocus placeholder="Search applications..." value={query} onChange={event => setQuery(event.target.value)}/><kbd>ESC</kbd></div><div className="app-grid">{filtered.map(app => <button key={app.id} onClick={() => openApp(app)}><span className={"app-icon " + app.id}><app.Icon/></span><b>{app.name}</b><small>{app.category}</small></button>)}{!filtered.length && <p className="empty">No applications found.</p>}</div><div className="library-foot"><b>HEXRUT OS</b><span>Press Ctrl + K to toggle</span></div></section></div>}
    {notice && <div className="toast"><ShieldCheck/><span>{notice}</span><button onClick={() => setNotice("")}><X/></button></div>}
  </main>;
}
