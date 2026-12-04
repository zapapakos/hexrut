"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, Eye, LogOut, MessageSquare, RefreshCw, ShieldCheck, Trash2, Check, X } from "lucide-react";

type Guest={id:number;name:string;message:string;status:string;created_at:string};
type Visitor={id:number;visitor_id:string;ip_address:string;page_path:string;country:string|null;device:string;user_agent:string;referrer:string;created_at:string};
function browserFromAgent(agent:string){if(agent.includes("Edg/"))return "Edge";if(agent.includes("Firefox/"))return "Firefox";if(agent.includes("Chrome/"))return "Chrome";if(agent.includes("Safari/"))return "Safari";return "Other";}
export default function AdminPage(){
 const router=useRouter();
 const [username,setUsername]=useState("");
 const [ready,setReady]=useState(false);
 const [tab,setTab]=useState<"guestbook"|"visitors"|"content">("guestbook");
 const [contentJson,setContentJson]=useState("");
 const [saveMessage,setSaveMessage]=useState("");
 const [guests,setGuests]=useState<Guest[]>([]);
 const [visitors,setVisitors]=useState<Visitor[]>([]);
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 async function load(){
  setBusy(true);setError("");
  try{
   const session=await fetch("/api/admin/session",{cache:"no-store"});
   if(!session.ok){router.replace("/admin/login");return;}
   const sessionData=await session.json();setUsername(sessionData.username);
   const [g,v,c]=await Promise.all([fetch("/api/admin/guestbook",{cache:"no-store"}),fetch("/api/admin/visitors",{cache:"no-store"}),fetch("/api/admin/content",{cache:"no-store"})]);
   if(g.ok){const d=await g.json();setGuests(d.entries||[]);}else{const d=await g.json().catch(()=>({}));setError(d.error||"Database belum disambungkan.");}
   if(v.ok){const d=await v.json();setVisitors(d.entries||[]);}else{const d=await v.json().catch(()=>({}));setError(d.error||"Database belum disambungkan.");}
   if(c.ok){const d=await c.json();setContentJson(JSON.stringify(d.settings,null,2));}else{const d=await c.json().catch(()=>({}));setError(d.error||"Content storage belum disambungkan.");}
  }catch{setError("Tidak dapat menghubungi pelayan.");}
  finally{setReady(true);setBusy(false);}
 }
 useEffect(()=>{void load();},[]);
 async function moderate(id:number,status:"approved"|"rejected"){
  await fetch("/api/admin/guestbook",{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({id,status})});void load();
 }
 async function logout(){await fetch("/api/admin/logout",{method:"POST"});router.replace("/admin/login");}
 async function clearVisitors(){if(!window.confirm("Padam semua rekod pelawat yang disimpan?"))return;await fetch("/api/admin/visitors",{method:"DELETE"});void load();}
 async function saveContent(){setSaveMessage("");let payload:Record<string,unknown>;try{payload=JSON.parse(contentJson);}catch{setSaveMessage("JSON format tidak sah.");return;}try{const response=await fetch("/api/admin/content",{method:"PUT",headers:{"content-type":"application/json"},body:JSON.stringify(payload)});const data=await response.json();if(!response.ok)throw new Error(data.error||"Save failed.");setSaveMessage("Saved: "+data.saved.join(", "));}catch(e){setSaveMessage(e instanceof Error?e.message:"Unable to save content.");}}
 if(!ready)return <main className="admin-loading">Verifying admin session...</main>;
 return <main className="admin-screen"><header className="admin-top"><a href="/" className="auth-brand"><span className="brand-mark"><span>H</span></span><strong>HEXRUT <b>OS</b></strong></a><div><span className="admin-user"><ShieldCheck size={14}/> {username}</span><button className="admin-logout" onClick={logout}><LogOut size={14}/> Sign out</button></div></header>
 <div className="admin-layout"><aside className="admin-side"><span className="eyebrow">ADMINISTRATION</span><h2>Control centre</h2><button className={tab==="guestbook"?"selected":""} onClick={()=>setTab("guestbook")}><MessageSquare size={16}/> Guestbook moderation</button><button className={tab==="visitors"?"selected":""} onClick={()=>setTab("visitors")}><Eye size={16}/> Visitor & IP logs</button><button className={tab==="content"?"selected":""} onClick={()=>setTab("content")}><ShieldCheck size={16}/> Profile / Projects / Theme</button><button onClick={()=>router.push("/")}><Activity size={16}/> Back to desktop</button></aside>
 <section className="admin-content"><div className="admin-title"><div><span className="eyebrow">PRIVATE WORKSPACE</span><h1>{tab==="guestbook"?"Guestbook moderation":tab==="visitors"?"Visitor activity logs":"Site content management"}</h1><p>Only authenticated administrators can access these records.</p></div><button className="admin-refresh" onClick={()=>void load()} disabled={busy}><RefreshCw size={15}/> Refresh</button></div>
 {error&&<div className="admin-warning">{error}<p>Set DATABASE_URL to a PostgreSQL database to enable persistent guestbook and visitor records.</p></div>}
 {tab==="guestbook"?<div className="admin-list">{guests.length?guests.map(g=><article className="admin-entry" key={g.id}><div><strong>{g.name}</strong><small>{new Date(g.created_at).toLocaleString()} · {g.status}</small><p>{g.message}</p></div><div className="admin-actions"><button onClick={()=>moderate(g.id,"approved")} title="Approve"><Check size={16}/> Approve</button><button onClick={()=>moderate(g.id,"rejected")} title="Reject"><X size={16}/> Reject</button></div></article>):<div className="admin-empty"><MessageSquare size={25}/><strong>No pending messages</strong><span>Guestbook submissions will appear here when the database is connected.</span></div>}</div>
 :tab==="visitors"?<div className="admin-list"><div className="admin-log-toolbar"><span>{visitors.length} latest records · 90-day retention</span><button onClick={clearVisitors}><Trash2 size={14}/> Clear logs</button></div>{visitors.length?visitors.map(v=><article className="visitor-log" key={v.id}><strong>{v.ip_address}</strong><span>{v.page_path}</span><span>{v.device} · {browserFromAgent(v.user_agent)}</span><span>{v.country||"Unknown"}</span><small>{new Date(v.created_at).toLocaleString()}</small></article>):<div className="admin-empty"><Eye size={25}/><strong>No visitor records yet</strong><span>Visitor events will be shown once DATABASE_URL is configured and tracking is active.</span></div>}</div>
 :<div className="admin-content-editor"><div className="admin-editor-head"><strong>Editable website content</strong><span>JSON configuration · Profile, projects, theme and media URLs</span></div><textarea className="content-editor" value={contentJson} onChange={e=>setContentJson(e.target.value)} spellCheck={false}/><div className="admin-editor-foot"><small>Only these keys can be saved: profile, projects, theme, media. Maximum 50 KB.</small><button onClick={saveContent} className="admin-save">Save content</button></div>{saveMessage&&<p className="admin-save-message">{saveMessage}</p>}</div>}
 </section></div></main>;
}
