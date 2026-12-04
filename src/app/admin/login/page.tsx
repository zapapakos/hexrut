"use client";

import { FormEvent, useState } from "react";
import { ArrowLeft, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage(){
  const router=useRouter();
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");setLoading(true);
    try{
      const response=await fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({username,password})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Log masuk gagal.");
      router.replace("/admin");
    }catch(e){setError(e instanceof Error?e.message:"Tidak dapat menghubungi pelayan.");}
    finally{setLoading(false);}
  }
  return <main className="auth-screen"><div className="auth-orb auth-orb-a"/><div className="auth-orb auth-orb-b"/>
    <Link href="/" className="auth-back"><ArrowLeft size={15}/> Back to hexrut OS</Link>
    <section className="auth-card"><div className="auth-brand"><span className="brand-mark"><span>H</span></span><strong>hexrut <b>OS</b></strong></div>
      <div className="auth-icon"><LockKeyhole size={24}/></div><span className="eyebrow"><ShieldCheck size={13}/> RESTRICTED AREA</span>
      <h1>Admin sign in</h1><p>Authenticate to access your private workspace controls.</p>
      <form onSubmit={submit} className="auth-form"><label>Username</label><input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Admin username" required maxLength={120}/><label>Password</label><input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password" required maxLength={512}/>{error&&<div className="auth-error">{error}</div>}<button className="auth-submit" disabled={loading}>{loading?"Checking...":"Sign in securely"} <span>↗</span></button></form>
      <div className="auth-note"><ShieldCheck size={14}/> Protected by a server-signed, HttpOnly session cookie.</div>
    </section><small className="auth-foot"><Sparkles size={11}/> hexrut OS · ADMINISTRATOR ACCESS</small>
  </main>;
}
