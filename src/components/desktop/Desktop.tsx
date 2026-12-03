"use client";
import {useEffect,useMemo,useState} from "react";
import {Activity,BatteryFull,CalendarDays,Command,Folder,Image,LayoutGrid,Mail,Monitor,Music2,Search,Settings2,ShieldCheck,UserRound,Wifi,X} from "lucide-react";
const apps=[
{id:"profile",name:"My Profile",desc:"About me and social links",category:"Portfolio",Icon:UserRound},
{id:"projects",name:"My Projects",desc:"Selected work and experiments",category:"Portfolio",Icon:Monitor},
{id:"experience",name:"Experience",desc:"Journey and milestones",category:"Portfolio",Icon:Activity},
{id:"contact",name:"Contact",desc:"Get in touch",category:"Portfolio",Icon:Mail},
{id:"files",name:"File Explorer",desc:"Browse your digital files",category:"Personal",Icon:Folder},
{id:"notes",name:"Notes",desc:"A space for thoughts",category:"Personal",Icon:Command},
{id:"gallery",name:"Gallery",desc:"Photos and collections",category:"Personal",Icon:Image},
{id:"music",name:"Music Player",desc:"Your listening space",category:"Personal",Icon:Music2},
{id:"calendar",name:"Calendar",desc:"Dates and events",category:"Personal",Icon:CalendarDays},
{id:"settings",name:"Settings",desc:"Personalize your desktop",category:"System",Icon:Settings2}
];
export default function Desktop(){
 const [now,setNow]=useState<Date|null>(null),[launcher,setLauncher]=useState(false),[query,setQuery]=useState(""),[active,setActive]=useState<(typeof apps)[number]|null>(null),[notice,setNotice]=useState("");
 useEffect(()=>{setNow(new Date());const id=window.setInterval(()=>setNow(new Date()),1000);return()=>window.clearInterval(id)},[]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setLauncher(v=>!v)}if(e.key==="Escape"){setLauncher(false);setActive(null)}};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[]);
 const filtered=useMemo(()=>apps.filter(a=>(a.name+" "+a.category).toLowerCase().includes(query.toLowerCase())),[query]);
 const time=now?now.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"--:--",date=now?now.toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"}):"Loading";
 const open=(a:(typeof apps)[number])=>{setActive(a);setLauncher(false);setQuery("")};
 return <main className="os-screen"><div className="glow glow-a"/><div className="glow glow-b"/><div className="grid-bg"/>
 <header className="topbar"><div className="brand"><b className="mark">H</b><strong>HEXRUT <span>OS</span></strong><i/><small>Personal Space</small></div><div className="status"><Wifi/><BatteryFull/><i/><div><b>{time}</b><small>{date}</small></div><button onClick={()=>setNotice("Public profile preview is coming in the Portfolio phase.")}><UserRound/></button></div></header>
 <section className="workspace"><div className="welcome"><label><em/> YOUR DIGITAL ENVIRONMENT</label><h1>A space to<br/><span>make things happen.</span></h1><p>Welcome to HEXRUT OS. Explore projects, ideas<br className="desktop-break"/> and the things that make this space yours.</p><button className="explore" onClick={()=>setLauncher(true)}><LayoutGrid/> Explore applications <b>↗</b></button></div>
 <div className="shortcuts">{apps.slice(0,6).map(a=><button key={a.id} onClick={()=>open(a)}><span className={"app-icon "+a.id}><a.Icon/></span><small>{a.name}</small></button>)}</div>
 <aside className="system-note"><label><em/> SYSTEM NOTE</label><p>Your digital space is ready.<br/>More experiences are on the way.</p><small>HEXRUT OS　•　BUILD 01</small></aside></section>
 <footer className="bottom"><nav className="dock"><button className="launcher-button" onClick={()=>setLauncher(v=>!v)} aria-label="App Library"><LayoutGrid/></button><i/>{apps.slice(0,5).map(a=><button key={a.id} title={a.name} onClick={()=>open(a)} className={active?.id===a.id?"selected":""}><a.Icon/></button>)}<i/><button onClick={()=>open(apps[9])} aria-label="Settings"><Settings2/></button></nav><small>DESIGNED AS A DIGITAL SPACE　•　HEXRUT</small></footer>
 {launcher&&<div className="scrim" onMouseDown={e=>{if(e.target===e.currentTarget)setLauncher(false)}}><section className="library"><div className="library-head"><div><label>APPLICATIONS</label><h2>App Library</h2></div><button className="close" onClick={()=>setLauncher(false)}><X/></button></div><div className="search"><Search/><input autoFocus placeholder="Search applications..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>ESC</kbd></div><div className="app-grid">{filtered.map(a=><button key={a.id} onClick={()=>open(a)}><span className={"app-icon "+a.id}><a.Icon/></span><b>{a.name}</b><small>{a.category}</small></button>)}{!filtered.length&&<p className="empty">No applications found.</p>}</div><div className="library-foot"><b>HEXRUT OS</b><span>Press Ctrl + K to toggle</span></div></section></div>}
 {active&&<div className="scrim" onMouseDown={e=>{if(e.target===e.currentTarget)setActive(null)}}><section className="app-window"><header><div className="traffic"><button onClick={()=>setActive(null)}/><i/><i/></div><span>{active.name}</span><i/></header><div className="app-body"><span className={"app-icon hero "+active.id}><active.Icon/></span><label>{active.category.toUpperCase()} APPLICATION</label><h2>{active.name}</h2><p>{active.desc}</p><div className="coming"><em/> This application is part of the HEXRUT OS roadmap.</div><button className="back" onClick={()=>setActive(null)}>Back to desktop</button></div></section></div>}
 {notice&&<div className="toast"><ShieldCheck/><span>{notice}</span><button onClick={()=>setNotice("")}><X/></button></div>}</main>
}