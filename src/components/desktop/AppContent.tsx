"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Activity, ArrowDownUp, CalendarDays, Check, ChevronRight, Cpu, ExternalLink,
  Github, HardDrive, Mail, MessageSquare, Plus, Radio, ShieldCheck,
  Thermometer, Wifi, X, CircuitBoard, Fan, Gauge, MemoryStick, Monitor, Droplets, Zap,
  Code2, Gamepad2, Heart, Smartphone, Target, Wrench, UserRound
} from "lucide-react";

type AppId = "profile" | "experience" | "contact" | "files" | "notes" | "gallery" | "music" | "calendar" | "guestbook" | "visitors" | "monitor" | "settings" | "admin";
type SiteSettings = {
 profile?: {displayName?:string;alias?:string;fakeName?:string;headline?:string;bio?:string;email?:string;links?:{label:string;url:string}[]};
 media?: {title?:string;url?:string;type?:string}[];
 theme?: {accent?:string;background?:string;glass?:boolean};
};

function PanelTitle({eyebrow,title,description}:{eyebrow:string;title:string;description:string}) {
  return <div className="app-panel-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>;
}

function ServerMonitor() {
  const cpuRef=useRef(23);
  const [metrics,setMetrics] = useState({cpu:23,ram:48,ssd:61,gpu:17,temp:42,cpuTemp:63,gpuTemp:54,gpuHotspot:66,vram:18.4,fanRPM:1380,pumpRPM:2460,download:38,upload:12,requests:1248,latency:28,uptimeSeconds:17342});
  const [series,setSeries] = useState<number[]>([22,29,24,38,31,28,41,34,23,29,23]);
  useEffect(()=>{
    const id=window.setInterval(()=>{
      const cpu=Math.max(4,Math.min(88,cpuRef.current+Math.round(Math.random()*16-8)));
      cpuRef.current=cpu;
      setSeries(oldSeries=>[...oldSeries.slice(-20),cpu]);
      setMetrics(old=>{
        return {
          cpu,ram:Math.max(32,Math.min(78,old.ram+Math.round(Math.random()*4-2))),
          ssd:old.ssd,gpu:Math.max(3,Math.min(75,old.gpu+Math.round(Math.random()*14-7))),
          temp:Math.max(35,Math.min(67,old.temp+Math.round(Math.random()*4-2))),
          cpuTemp:Math.max(48,Math.min(84,old.cpuTemp+Math.round(Math.random()*4-2))),
          gpuTemp:Math.max(42,Math.min(78,old.gpuTemp+Math.round(Math.random()*4-2))),
          gpuHotspot:Math.max(54,Math.min(92,old.gpuHotspot+Math.round(Math.random()*5-2))),
          vram:Math.max(7.2,Math.min(29.5,old.vram+Math.random()*1.2-.6)),
          fanRPM:Math.max(720,Math.min(1850,old.fanRPM+Math.round(Math.random()*70-35))),
          pumpRPM:Math.max(2100,Math.min(2850,old.pumpRPM+Math.round(Math.random()*28-14))),
          uptimeSeconds:old.uptimeSeconds+1,
          download:Math.max(4,Math.min(95,old.download+Math.round(Math.random()*18-9))),
          upload:Math.max(2,Math.min(60,old.upload+Math.round(Math.random()*10-5))),
          requests:old.requests+Math.floor(Math.random()*8),
          latency:Math.max(12,Math.min(75,old.latency+Math.round(Math.random()*10-5)))
        };
      });
    },1400);
    return ()=>window.clearInterval(id);
  },[]);
  const uptimeHours=Math.floor(metrics.uptimeSeconds/3600);
  const uptimeMinutes=Math.floor((metrics.uptimeSeconds%3600)/60);
  const uptimeFormatted=String(uptimeHours).padStart(2,"0")+":"+String(uptimeMinutes).padStart(2,"0")+":"+String(metrics.uptimeSeconds%60).padStart(2,"0");
  const hardware=[
    {label:"PROCESSOR",value:"AMD Ryzen 9 9950X3D2",detail:"16 cores · 32 threads",icon:Cpu},
    {label:"GRAPHICS",value:"MSI GeForce RTX 5090",detail:"32GB GDDR7 · Lightning Z class",icon:Gauge},
    {label:"MOTHERBOARD",value:"ASRock X870E Taichi",detail:"AM5 · PCIe 5.0 · Wi-Fi 7",icon:CircuitBoard},
    {label:"MEMORY",value:"G.Skill Trident Z5 RGB",detail:"64GB DDR5 · Dual channel",icon:MemoryStick},
    {label:"STORAGE",value:"5TB · 3 Drives",detail:"1TB Samsung 990 PRO (Gen4) · 2TB WD_BLACK SN8100 + 2TB Crucial T705 (Gen5)",icon:HardDrive},
    {label:"COOLING",value:"360mm liquid cooling",detail:"AIO radiator · Pump monitored",icon:Droplets},
    {label:"POWER SUPPLY",value:"Seasonic PRIME TX-1600",detail:"1600W · Titanium-class efficiency",icon:Zap},
    {label:"DISPLAY",value:"ROG Swift OLED 27-inch",detail:"High-refresh QHD showcase panel",icon:Monitor}
  ];
  const cards=[
    {label:"CPU load",value:metrics.cpu,unit:"%",icon:Cpu,color:"blue"},
    {label:"Memory",value:metrics.ram,unit:"%",icon:Activity,color:"violet"},
    {label:"Storage",value:metrics.ssd,unit:"%",icon:HardDrive,color:"amber"},
    {label:"GPU load",value:metrics.gpu,unit:"%",icon:Radio,color:"cyan"}
  ];
  return <div className="monitor-page">
    <div className="monitor-banner"><div><h3>System telemetry</h3><p>Hardware performance overview and environment readings</p></div><div className="monitor-banner-icon"><Activity size={28}/></div></div>
    <section className="monitor-hardware-card">
      <div className="monitor-hardware-heading"><div><span>HARDWARE PROFILE</span><h3>hexrut RIG</h3></div><b>SHOWCASE BUILD</b></div>
      <div className="monitor-hardware-grid">{hardware.map(part=>{const Icon=part.icon;return <div className="monitor-hardware-item" key={part.label}><span><Icon size={16}/></span><div><small>{part.label}</small><strong>{part.value}</strong><em>{part.detail}</em></div></div>;})}</div>
    </section>
    <div className="metric-grid">{cards.map(c=>{const Icon=c.icon;return <div className="metric-card" key={c.label}><div className="metric-top"><span>{c.label}</span><Icon size={16}/></div><div className="metric-value">{c.value}<small>{c.unit}</small></div><div className="metric-track"><span style={{width:c.value+"%"}}/></div></div>;})}</div>
    <div className="monitor-lower">
      <div className="monitor-chart-card"><div className="card-heading"><div><strong>CPU activity</strong><small>Activity trend</small></div><span className="live-pill">TREND</span></div><div className="bar-chart">{series.map((v,i)=><span key={i} style={{height:v+"%"}}/>)}</div><div className="chart-axis"><span>OLDER</span><span>NOW</span></div></div>
      <div className="monitor-side-card"><strong>Environment readings</strong><div className="reading-row"><span><Thermometer size={15}/> CPU package</span><b>{metrics.cpuTemp}°C</b></div><div className="reading-row"><span><Thermometer size={15}/> GPU core / hotspot</span><b>{metrics.gpuTemp}° / {metrics.gpuHotspot}°C</b></div><div className="reading-row"><span><MemoryStick size={15}/> GPU VRAM</span><b>{metrics.vram.toFixed(1)} / 32 GB</b></div><div className="reading-row"><span><Fan size={15}/> Case / radiator fans</span><b>{metrics.fanRPM.toLocaleString()} RPM</b></div><div className="reading-row"><span><Droplets size={15}/> AIO pump</span><b>{metrics.pumpRPM.toLocaleString()} RPM</b></div><div className="reading-row"><span><ArrowDownUp size={15}/> Network down/up</span><b>{metrics.download}/{metrics.upload} Mbps</b></div><div className="reading-row"><span><Activity size={15}/> Requests</span><b>{metrics.requests.toLocaleString()}</b></div><div className="reading-row"><span><Radio size={15}/> Response time</span><b>{metrics.latency} ms</b></div><div className="reading-row"><span><Activity size={15}/> Uptime</span><b>{uptimeFormatted}</b></div></div>
    </div></div>;
}

function Guestbook() {
  const [name,setName]=useState("");
  const [message,setMessage]=useState("");
  const [entries,setEntries]=useState<{id:number;name:string;message:string;created_at:string}[]>([]);
  const [sent,setSent]=useState(false);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  useEffect(()=>{
    let cancelled=false;
    fetch("/api/guestbook",{cache:"no-store"}).then(async response=>{
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Guestbook storage is not ready.");
      if(!cancelled)setEntries(data.entries||[]);
    }).catch(e=>{if(!cancelled)setError(e instanceof Error?e.message:"Guestbook is not available.");});
    return ()=>{cancelled=true;};
  },[]);
  const submit=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();setError("");setSent(false);setLoading(true);
    try{
      const response=await fetch("/api/guestbook",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name,message})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Unable to submit message.");
      setName("");setMessage("");setSent(true);
    }catch(e){setError(e instanceof Error?e.message:"Unable to submit message.");}
    finally{setLoading(false);}
  };
  return <div className="app-page"><PanelTitle eyebrow="COMMUNITY / GUESTBOOK" title="Leave a mark." description="A small note from you makes this digital space more personal."/>
    <div className="guestbook-layout"><form className="guest-form" onSubmit={submit}><div className="form-heading"><MessageSquare size={18}/><strong>Write a message</strong></div><label>Your name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="How should we call you?" maxLength={60} minLength={2} required/><label>Message</label><textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Leave a friendly message..." rows={4} maxLength={500} minLength={3} required/><div className="form-bottom"><small>{message.length}/500 characters</small><button className="app-primary" type="submit" disabled={loading}><Plus size={15}/>{loading?"Submitting...":"Submit message"}</button></div>{sent&&<p className="inline-success"><Check size={14}/> Submitted. Your message is awaiting Admin approval.</p>}{error&&<p className="inline-error"><X size={14}/>{error}</p>}</form>
    <div className="guest-entries"><div className="card-heading"><div><strong>Approved messages</strong><small>{entries.length} public messages</small></div><span className="pending-pill">MODERATED</span></div>{entries.length?entries.map(e=><div className="guest-entry" key={e.id}><div className="guest-avatar">{e.name.slice(0,1).toUpperCase()}</div><div><strong>{e.name}</strong><small>{new Date(e.created_at).toLocaleDateString()}</small><p>{e.message}</p></div></div>):<div className="empty-state"><MessageSquare size={26}/><strong>No public messages yet</strong><span>Approved Guestbook entries will appear here.</span></div>}
    </div></div>
    <p className="content-note">All submissions are stored as pending and remain private until an administrator approves them. <a href="/privacy">Read the privacy notice.</a></p>
  </div>;
}
function VisitorLogs(){
  return <div className="app-page"><PanelTitle eyebrow="ADMIN / VISITORS" title="Visitor activity" description="A private view of incoming website sessions and page activity."/>
    <div className="visitor-summary"><div><small>SESSIONS TODAY</small><strong>—</strong><span>Waiting for database</span></div><div><small>UNIQUE VISITORS</small><strong>—</strong><span>Waiting for database</span></div><div><small>COUNTRIES</small><strong>—</strong><span>Waiting for database</span></div></div>
    <div className="visitor-table"><div className="visitor-table-head"><strong>Recent visitor records</strong><span className="setup-pill">DATABASE NOT CONFIGURED</span></div><div className="empty-state"><ShieldCheck size={27}/><strong>No real visitor data is being recorded yet</strong><span>IP logging remains disabled. Configure persistent storage and review the privacy notice before enabling it.</span></div></div>
    <p className="content-note">Privacy controls planned: clear purpose notice, limited retention, admin-only access and deletion controls. No browser fingerprinting.</p>
  </div>;
}

export default function AppContent({appId,appName}:{appId:AppId;appName:string}) {
  const [note,setNote]=useState("Capture ideas, workshop notes and things to build next...");
  const [playing,setPlaying]=useState(false);
  const [siteSettings,setSiteSettings]=useState<SiteSettings|null>(null);
  useEffect(()=>{
    let cancelled=false;
    fetch("/api/site-content",{cache:"no-store"}).then(async response=>{
      if(!response.ok)return null;
      return response.json();
    }).then(data=>{if(!cancelled&&data?.settings)setSiteSettings(data.settings as SiteSettings);}).catch(()=>undefined);
    return ()=>{cancelled=true;};
  },[]);
  if(appId==="monitor") return <ServerMonitor/>;
  if(appId==="guestbook") return <Guestbook/>;
  if(appId==="visitors") return <VisitorLogs/>;
  if(appId==="admin") return <div className="app-page admin-launch"><span className="admin-lock"><ShieldCheck size={30}/></span><PanelTitle eyebrow="SECURITY / ADMINISTRATION" title="Control centre access" description="Sign in to manage your hexrut OS workspace, guestbook moderation and private visitor records."/><a className="app-primary" href="/admin/login">Open secure admin login <ExternalLink size={15}/></a><small>Admin authentication is configured separately from the public desktop.</small></div>;
  if(appId==="profile") {
    const alias=siteSettings?.profile?.alias?.trim()||"hexrut";
    const fakeName=siteSettings?.profile?.fakeName?.trim()||"msms sgafrdjjalh bbj mhds rjslt";
    const bio=siteSettings?.profile?.bio?.trim()||"I enjoy exploring technology and building practical digital tools — from mobile apps and desktop utilities to motorcycle and gaming-related systems. I like clean interfaces, useful features and solutions that make everyday tasks easier.";
    const focus=[
      {title:"App Development",detail:"Android · Kotlin · Jetpack Compose",icon:Smartphone,tone:"cyan"},
      {title:"Desktop & Web",detail:"Next.js · TypeScript · UI tools",icon:Code2,tone:"gold"},
      {title:"System Utilities",detail:"Diagnostics · Data · Automation",icon:Wrench,tone:"red"},
      {title:"Gaming Tools",detail:"Game overlays · Detection utilities",icon:Gamepad2,tone:"violet"}
    ];
    const interests=["App Development","PC Hardware","Motorcycle Technology","Gaming Utilities","System Tools","Interface Design"];
    return <div className="app-page profile-page">
      <PanelTitle eyebrow="IDENTITY / PROFILE" title="My Profile." description="A little about the person behind hexrut OS."/>
      <section className="profile-identity-card">
        <div className="profile-avatar-wrap">
          <div className="profile-avatar"><Cpu size={39}/><span>HX</span></div>
          <i className="profile-avatar-status"/>
        </div>
        <div className="profile-identity-main">
          <div className="profile-name-label"><span>PROFILE IDENTITY</span><b>PERSONAL SPACE</b></div>
          <div className="profile-alias-row"><h3>{alias}</h3><span>ALIAS / NICKNAME</span></div>
          <div className="profile-fake-name">
            <small>Name</small>
            <span className="profile-obfuscated-name" aria-label="Private name obscured">{fakeName}</span>
          </div>
          <span className="profile-privacy"><ShieldCheck size={13}/> Name kept blurred for privacy</span>
        </div>
        <aside className="profile-identity-meta">
          <div><span>WORKSPACE</span><strong>hexrut OS</strong></div>
          <div><span>IDENTITY</span><strong>Alias only</strong></div>
          <div><span>STATUS</span><strong className="profile-active"><i/> ACTIVE</strong></div>
        </aside>
      </section>

      <div className="profile-content-grid">
        <section className="profile-panel profile-about">
          <div className="profile-panel-heading"><span className="profile-panel-icon red"><UserRound size={18}/></span><div><small>INTRODUCTION</small><h3>About Me</h3></div></div>
          <p>{bio}</p>
          <div className="profile-about-tags"><span>Tech Enthusiast</span><span>Creative Builder</span><span>Problem Solver</span></div>
        </section>

        <section className="profile-panel profile-focus">
          <div className="profile-panel-heading"><span className="profile-panel-icon gold"><Target size={18}/></span><div><small>WHAT I EXPLORE</small><h3>Core Focus</h3></div></div>
          <div className="profile-focus-grid">
            {focus.map(item=>{const Icon=item.icon;return <div className={"profile-focus-item "+item.tone} key={item.title}><Icon size={21}/><div><strong>{item.title}</strong><small>{item.detail}</small></div></div>;})}
          </div>
        </section>

        <section className="profile-panel profile-interests">
          <div className="profile-panel-heading"><span className="profile-panel-icon cyan"><Heart size={18}/></span><div><small>PERSONAL INTERESTS</small><h3>Things I Like</h3></div></div>
          <div className="profile-interest-list">{interests.map((item,i)=><span key={item}><i>{String(i+1).padStart(2,"0")}</i>{item}</span>)}</div>
        </section>
      </div>
      <div className="profile-footnote"><ShieldCheck size={13}/> Public alias: <strong>{alias}</strong><span>Private name is intentionally blurred.</span></div>
    </div>;
  }
  if(appId==="experience") {
    const journey=[
      {year:"2012 – 2014",title:"Digital Beginnings & Gaming",category:"GAMING",icon:Gamepad2,tone:"red",description:"Began exploring computers through games, game settings and online communities. Curiosity grew around how games work, how systems behave and how to troubleshoot common issues.",tags:["Gaming","PC Setup","Troubleshooting"]},
      {year:"2015 – 2017",title:"First Steps into Coding",category:"CODING",icon:Code2,tone:"gold",description:"Started exploring programming logic, simple scripts and small experiments. Learned through practice — testing ideas, fixing errors and understanding how digital tools are put together.",tags:["Programming Logic","Scripting","Problem Solving"]},
      {year:"2018 – 2020",title:"Game Systems & Custom Tools",category:"GAMING / TOOLS",icon:Wrench,tone:"cyan",description:"Spent time exploring game configuration, utilities and customisation. Focused on understanding the technology behind the experience and using tools responsibly within game rules.",tags:["Game Utilities","Configuration","Technical Research"]},
      {year:"2021 – 2023",title:"Application & Android Projects",category:"CODING",icon:Smartphone,tone:"gold",description:"Moved into building practical applications and interfaces. Explored Android Studio, Kotlin and Jetpack Compose, including app layouts, calculation logic, editable databases and workshop tools.",tags:["Android Studio","Kotlin","Jetpack Compose","UI Design"]},
      {year:"2024 – PRESENT",title:"Web Systems & Ethical Hacking",category:"CODING / SECURITY",icon:ShieldCheck,tone:"red",description:"Expanding into web development, desktop-style environments, overlays, OCR concepts and data tools. Continuing to learn cybersecurity and ethical hacking through legal test labs, defensive security fundamentals and systems where permission is granted.",tags:["Next.js","TypeScript","Desktop UI","OCR & Detection","Cybersecurity","Ethical Hacking"]}
    ];
    const tracks=[
      {title:"Coding",detail:"Apps · Web · Desktop tools",icon:Code2,tone:"gold"},
      {title:"Gaming",detail:"Game systems · Utilities · Optimisation",icon:Gamepad2,tone:"cyan"},
      {title:"Ethical Hacking",detail:"Security learning · Legal test labs",icon:ShieldCheck,tone:"red"}
    ];
    return <div className="app-page experience-page">
      <PanelTitle eyebrow="JOURNEY / EXPERIENCE" title="My Journey." description="A self-driven journey through coding, gaming and ethical security exploration — from 2012 to today."/>
      <section className="experience-intro">
        <div className="experience-start"><small>STARTED IN</small><strong>2012</strong><span>Still learning. Still building.</span></div>
        <div className="experience-intro-copy"><span>PERSONAL LEARNING JOURNEY</span><h3>Curiosity turns into things you can build.</h3><p>From gaming and computer exploration to coding projects, useful tools and responsible security learning.</p></div>
      </section>
      <div className="experience-track-grid">
        {tracks.map(track=>{const Icon=track.icon;return <div className={"experience-track "+track.tone} key={track.title}><span><Icon size={20}/></span><div><strong>{track.title}</strong><small>{track.detail}</small></div></div>;})}
      </div>
      <section className="experience-timeline">
        <div className="experience-timeline-heading"><div><span>2012 — NOW</span><h3>Milestones</h3></div><b>5 CHAPTERS</b></div>
        <div className="experience-timeline-list">
          {journey.map((item,index)=>{const Icon=item.icon;return <article className={"experience-entry "+item.tone} key={item.year}>
            <div className="experience-marker"><Icon size={17}/></div>
            <div className="experience-entry-body">
              <div className="experience-entry-meta"><span>{item.year}</span><b>{item.category}</b></div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <div className="experience-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            </div>
            <small className="experience-step">{String(index+1).padStart(2,"0")}</small>
          </article>;})}
        </div>
      </section>
      <p className="experience-note"><ShieldCheck size={14}/> Ethical hacking means learning and testing only in systems you own or have clear permission to assess.</p>
    </div>;
  }
  if(appId==="contact") return <div className="app-page"><PanelTitle eyebrow="CONTACT / CONNECT" title="Let's connect." description="Choose a channel to start a conversation."/><div className="contact-option"><span><Mail size={19}/></span><div><strong>Email</strong><small>Add your public contact email in Admin settings.</small></div><ExternalLink size={16}/></div><div className="contact-option"><span><Github size={19}/></span><div><strong>GitHub</strong><small aria-label="GitHub address left blank">&nbsp;</small></div></div></div>;
  if(appId==="notes") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / NOTES" title="A space for thoughts." description="A quick scratchpad for ideas and reminders."/><textarea className="notes-editor" value={note} onChange={e=>setNote(e.target.value)} /><p className="content-note">Notes are currently held in this open window only.</p></div>;
  if(appId==="music") return <div className="app-page media-center"><div className="album-placeholder"><Activity size={42}/></div><PanelTitle eyebrow="PERSONAL / MUSIC" title="Your listening space." description="A calm place for your favourite tracks."/><button className="app-primary" onClick={()=>setPlaying(v=>!v)}>{playing?"Pause preview":"Play visual preview"}</button><small>{playing?"Visual playback state only. No audio is streamed.":"No track selected."}</small></div>;
  if(appId==="calendar") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / CALENDAR" title="Your calendar." description="Keep track of dates and milestones."/><div className="calendar-preview"><CalendarDays size={30}/><strong>{new Date().toLocaleDateString(undefined,{month:"long",year:"numeric"})}</strong><div className="calendar-days">{["M","T","W","T","F","S","S"].map((d,i)=><b key={i}>{d}</b>)}{Array.from({length:35},(_,i)=><span className={i+1===new Date().getDate()?"today":""} key={i}>{(i+1)<=31?(i+1):""}</span>)}</div></div></div>;
  if(appId==="files") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / FILES" title="File Explorer." description="Your personal content library."/><div className="empty-state"><HardDrive size={30}/><strong>No files have been added</strong><span>Cloud file storage is not configured yet.</span></div></div>;
  if(appId==="gallery") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / GALLERY" title="Gallery." description="Images and media published from your Admin workspace."/><div className="gallery-grid">{siteSettings?.media?.filter(item=>item.url).map((item,i)=><a className="gallery-tile" href={item.url} target="_blank" rel="noreferrer" key={item.url+"-"+i}><img src={item.url} alt={item.title||"Gallery image"}/><strong>{item.title||"Media item"}</strong></a>)}</div>{!siteSettings?.media?.length&&<div className="empty-state"><HardDrive size={30}/><strong>No media has been added</strong><span>Add media URLs to the media list in Admin → Profile / Theme.</span></div>}</div>;
  return <div className="app-page"><PanelTitle eyebrow="SYSTEM" title={appName} description="Workspace settings and preferences."/><div className="settings-row"><span><Wifi size={17}/> Desktop environment</span><b className="status-good">ONLINE</b></div><div className="settings-row"><span><ShieldCheck size={17}/> Security status</span><b>ADMIN SETUP REQUIRED</b></div></div>;
}
