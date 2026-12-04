"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Activity, ArrowDownUp, CalendarDays, Check, ChevronRight, Cpu, ExternalLink,
  Github, HardDrive, Mail, MessageSquare, Plus, Radio, ShieldCheck, Sparkles,
  Thermometer, Wifi, X
} from "lucide-react";

type AppId = "profile" | "projects" | "experience" | "contact" | "files" | "notes" | "gallery" | "music" | "calendar" | "guestbook" | "visitors" | "monitor" | "settings" | "admin";
type SiteSettings = {
 profile?: {displayName?:string;headline?:string;bio?:string;email?:string;links?:{label:string;url:string}[]};
 projects?: {title?:string;name?:string;description?:string;category?:string;coverUrl?:string;url?:string}[];
 media?: {title?:string;url?:string;type?:string}[];
 theme?: {accent?:string;background?:string;glass?:boolean};
};

function PanelTitle({eyebrow,title,description}:{eyebrow:string;title:string;description:string}) {
  return <div className="app-panel-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>;
}

function ServerMonitor() {
  const cpuRef=useRef(23);
  const [metrics,setMetrics] = useState({cpu:23,ram:48,ssd:61,gpu:17,temp:42,fanRPM:1380,download:38,upload:12,requests:1248,latency:28,uptimeSeconds:17342});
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
          fanRPM:Math.max(900,Math.min(2600,old.fanRPM+Math.round(Math.random()*90-45))),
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
  const cards=[
    {label:"CPU load",value:metrics.cpu,unit:"%",icon:Cpu,color:"blue"},
    {label:"Memory",value:metrics.ram,unit:"%",icon:Activity,color:"violet"},
    {label:"Storage",value:metrics.ssd,unit:"%",icon:HardDrive,color:"amber"},
    {label:"GPU load",value:metrics.gpu,unit:"%",icon:Radio,color:"cyan"}
  ];
  return <div className="monitor-page">
    <div className="monitor-banner"><div><span className="sim-tag"><span/> SIMULATED DATA</span><h3>System telemetry</h3><p>Visual simulation only · Not connected to physical server hardware</p></div><div className="monitor-banner-icon"><Activity size={28}/></div></div>
    <div className="metric-grid">{cards.map(c=>{const Icon=c.icon;return <div className="metric-card" key={c.label}><div className="metric-top"><span>{c.label}</span><Icon size={16}/></div><div className="metric-value">{c.value}<small>{c.unit}</small></div><div className="metric-track"><span style={{width:c.value+"%"}}/></div><small className="metric-foot">LIVE DEMO VALUE</small></div>;})}</div>
    <div className="monitor-lower">
      <div className="monitor-chart-card"><div className="card-heading"><div><strong>CPU activity</strong><small>Rolling simulated sample</small></div><span className="live-pill">LIVE</span></div><div className="bar-chart">{series.map((v,i)=><span key={i} style={{height:v+"%"}}/>)}</div><div className="chart-axis"><span>OLDER</span><span>NOW</span></div></div>
      <div className="monitor-side-card"><strong>Environment readings</strong><div className="reading-row"><span><Thermometer size={15}/> Temperature</span><b>{metrics.temp}°C</b></div><div className="reading-row"><span><Activity size={15}/> Fan speed</span><b>{metrics.fanRPM.toLocaleString()} RPM</b></div><div className="reading-row"><span><ArrowDownUp size={15}/> Network down/up</span><b>{metrics.download}/{metrics.upload} Mbps</b></div><div className="reading-row"><span><Activity size={15}/> Requests</span><b>{metrics.requests.toLocaleString()}</b></div><div className="reading-row"><span><Radio size={15}/> Response time</span><b>{metrics.latency} ms</b></div><div className="reading-row"><span><ShieldCheck size={15}/> DB / API status</span><b className="status-good">SIMULATED</b></div><div className="reading-row"><span><Activity size={15}/> Uptime</span><b>{uptimeFormatted}</b></div></div>
    </div>
    <p className="demo-disclaimer">DEMO MODE — Values change for visual presentation only. No real CPU, RAM, GPU, storage, temperature, fan or network telemetry is collected.</p>
  </div>;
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
    <p className="demo-disclaimer">All submissions are stored as pending and remain private until an administrator approves them. <a href="/privacy">Read the privacy notice.</a></p>
  </div>;
}
function VisitorLogs(){
  return <div className="app-page"><PanelTitle eyebrow="ADMIN / VISITORS" title="Visitor activity" description="A private view of incoming website sessions and page activity."/>
    <div className="visitor-summary"><div><small>SESSIONS TODAY</small><strong>—</strong><span>Waiting for database</span></div><div><small>UNIQUE VISITORS</small><strong>—</strong><span>Waiting for database</span></div><div><small>COUNTRIES</small><strong>—</strong><span>Waiting for database</span></div></div>
    <div className="visitor-table"><div className="visitor-table-head"><strong>Recent visitor records</strong><span className="setup-pill">DATABASE NOT CONFIGURED</span></div><div className="empty-state"><ShieldCheck size={27}/><strong>No real visitor data is being recorded yet</strong><span>IP logging is intentionally not simulated. Configure persistent storage and the privacy notice before enabling it.</span></div></div>
    <p className="demo-disclaimer">Privacy controls planned: clear purpose notice, limited retention, admin-only access and deletion controls. No browser fingerprinting.</p>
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
  if(appId==="admin") return <div className="app-page admin-launch"><span className="admin-lock"><ShieldCheck size={30}/></span><PanelTitle eyebrow="SECURITY / ADMINISTRATION" title="Control centre access" description="Sign in to manage your HEXRUT OS workspace, guestbook moderation and private visitor records."/><a className="app-primary" href="/admin/login">Open secure admin login <ExternalLink size={15}/></a><small>Admin authentication is configured separately from the public desktop.</small></div>;
  if(appId==="profile") return <div className="app-page"><PanelTitle eyebrow="PORTFOLIO / PROFILE" title="A little about me." description="The person behind this digital workspace."/><div className="profile-feature"><div className="profile-large-orb">{(siteSettings?.profile?.displayName||"H").slice(0,1).toUpperCase()}</div><div><span className="sim-tag">PERSONAL PROFILE</span><h3>{siteSettings?.profile?.headline||"Welcome to my space."}</h3><p>{siteSettings?.profile?.bio||"This profile area is ready for your biography, skills, social links and contact details."}</p><div className="profile-chips"><span>Builder</span><span>Creator</span><span>Technology</span></div></div></div></div>;
  if(appId==="projects") return <div className="app-page"><PanelTitle eyebrow="PORTFOLIO / SELECTED WORK" title="Projects & experiments." description="A collection of things built, explored and improved."/><div className="project-grid">{(siteSettings?.projects?.length?siteSettings.projects:[{title:"HEXRUT OS",description:"Personal operating environment",category:"violet"},{title:"ZP MOTOR ENGINE PRO",description:"Motorcycle engine calculator",category:"blue"},{title:"ZP BILL",description:"Workshop billing system",category:"emerald"},{title:"MOTO DIAG",description:"Live ECU scanner concept",category:"amber"}]).map((p,i)=><div className="project-tile" key={(p.title||p.name||"project")+"-"+i}>{p.coverUrl?<img className="project-cover" src={p.coverUrl} alt={p.title||p.name||"Project cover"}/>:<div className={"project-art "+(p.category||"violet")}><Sparkles size={22}/></div>}<strong>{p.title||p.name||"Untitled project"}</strong><small>{p.description||""}</small>{p.url?<a href={p.url} target="_blank" rel="noreferrer">OPEN PROJECT ↗</a>:<span>PROJECT PREVIEW</span>}</div>)}</div></div>;
  if(appId==="experience") return <div className="app-page"><PanelTitle eyebrow="PORTFOLIO / EXPERIENCE" title="Experience & skills." description="A timeline of learning, building and experimentation."/><div className="timeline-list">{["Application development · Kotlin / Jetpack Compose","Web interface design · Next.js / TypeScript","System concepts · Desktop UI / dashboards"].map((x,i)=><div className="timeline-row" key={x}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{x}</strong><small>Experience entry placeholder — edit from Admin</small></div></div>)}</div></div>;
  if(appId==="contact") return <div className="app-page"><PanelTitle eyebrow="CONTACT / CONNECT" title="Let's connect." description="Choose a channel to start a conversation."/><div className="contact-option"><span><Mail size={19}/></span><div><strong>Email</strong><small>Add your public contact email in Admin settings.</small></div><ExternalLink size={16}/></div><div className="contact-option"><span><Github size={19}/></span><div><strong>GitHub</strong><small>github.com/zapapakos</small></div><ExternalLink size={16}/></div></div>;
  if(appId==="notes") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / NOTES" title="A space for thoughts." description="A quick scratchpad for ideas and reminders."/><textarea className="notes-editor" value={note} onChange={e=>setNote(e.target.value)} /><p className="demo-disclaimer">Notes are currently held in this open window only.</p></div>;
  if(appId==="music") return <div className="app-page media-center"><div className="album-placeholder"><Activity size={42}/></div><PanelTitle eyebrow="PERSONAL / MUSIC" title="Your listening space." description="A calm place for your favourite tracks."/><button className="app-primary" onClick={()=>setPlaying(v=>!v)}>{playing?"Pause preview":"Play visual preview"}</button><small>{playing?"Visual playback state only. No audio is streamed.":"No track selected."}</small></div>;
  if(appId==="calendar") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / CALENDAR" title="Your calendar." description="Keep track of dates and milestones."/><div className="calendar-preview"><CalendarDays size={30}/><strong>{new Date().toLocaleDateString(undefined,{month:"long",year:"numeric"})}</strong><div className="calendar-days">{["M","T","W","T","F","S","S"].map((d,i)=><b key={i}>{d}</b>)}{Array.from({length:35},(_,i)=><span className={i+1===new Date().getDate()?"today":""} key={i}>{(i+1)<=31?(i+1):""}</span>)}</div></div></div>;
  if(appId==="files") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / FILES" title="File Explorer." description="Your personal content library."/><div className="empty-state"><HardDrive size={30}/><strong>No files have been added</strong><span>Cloud file storage is not configured yet.</span></div></div>;
  if(appId==="gallery") return <div className="app-page"><PanelTitle eyebrow="PERSONAL / GALLERY" title="Gallery." description="Images and media published from your Admin workspace."/><div className="gallery-grid">{siteSettings?.media?.filter(item=>item.url).map((item,i)=><a className="gallery-tile" href={item.url} target="_blank" rel="noreferrer" key={item.url+"-"+i}><img src={item.url} alt={item.title||"Gallery image"}/><strong>{item.title||"Media item"}</strong></a>)}</div>{!siteSettings?.media?.length&&<div className="empty-state"><HardDrive size={30}/><strong>No media has been added</strong><span>Add media URLs to the media list in Admin → Profile / Projects / Theme.</span></div>}</div>;
  return <div className="app-page"><PanelTitle eyebrow="SYSTEM" title={appName} description="Workspace settings and preferences."/><div className="settings-row"><span><Wifi size={17}/> Desktop environment</span><b className="status-good">ONLINE</b></div><div className="settings-row"><span><ShieldCheck size={17}/> Security status</span><b>ADMIN SETUP REQUIRED</b></div></div>;
}
