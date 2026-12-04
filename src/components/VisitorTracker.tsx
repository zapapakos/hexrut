"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function VisitorTracker(){
 const pathname=usePathname();
 useEffect(()=>{
  try{
   let visitorId=window.sessionStorage.getItem("hexrut-visitor-session");
   if(!visitorId){visitorId=window.crypto.randomUUID();window.sessionStorage.setItem("hexrut-visitor-session",visitorId);}
   void fetch("/api/visitor",{method:"POST",headers:{"content-type":"application/json"},keepalive:true,body:JSON.stringify({visitorId,pagePath:pathname||"/",referrer:document.referrer||""})}).catch(()=>undefined);
  }catch{/* Tracking remains unavailable when browser storage is blocked. */}
 },[pathname]);
 return null;
}
