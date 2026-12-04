import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-auth";
import { ensureDatabase } from "@/lib/db";
export const runtime="nodejs";
const defaults={
 profile:{displayName:"hexrut",alias:"hexrut",fakeName:"msms sgafrdjjalh bbj mhds rjslt",headline:"Digital tools · Apps · Systems",bio:"I enjoy exploring technology and building practical digital tools — from mobile apps and desktop utilities to motorcycle and gaming-related systems. I like clean interfaces, useful features and solutions that make everyday tasks easier.",email:"",links:[]},
 theme:{accent:"blue",background:"midnight",glass:true},
 media:[]
};
function isAdmin(request:NextRequest){return !!verifyAdminSession(request.cookies.get(ADMIN_COOKIE)?.value);}
export async function GET(request:NextRequest){
 if(!isAdmin(request))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{
  const db=await ensureDatabase();if(!db)return NextResponse.json({error:"DATABASE_URL belum ditetapkan."},{status:503});
  const result=await db.query("SELECT content_key,content_value FROM hexrut_site_content");
  const settings={...defaults} as Record<string,unknown>;
  for(const row of result.rows)if(row.content_key!=="projects")settings[row.content_key]=row.content_value;
  return NextResponse.json({settings});
 }catch{return NextResponse.json({error:"Content database unavailable."},{status:503});}
}
export async function PUT(request:NextRequest){
 if(!isAdmin(request))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{
  const body=await request.json();
  if(!body||typeof body!=="object"||Array.isArray(body))return NextResponse.json({error:"Invalid content payload."},{status:400});
  const allowed=["profile","theme","media"];
  const keys=Object.keys(body);
  if(!keys.length||keys.some(key=>!allowed.includes(key)))return NextResponse.json({error:"Only profile, theme and media are editable."},{status:400});
  if(JSON.stringify(body).length>50000)return NextResponse.json({error:"Content payload is too large."},{status:413});
  const db=await ensureDatabase();if(!db)return NextResponse.json({error:"DATABASE_URL belum ditetapkan."},{status:503});
  for(const key of keys){
   await db.query("INSERT INTO hexrut_site_content(content_key,content_value) VALUES($1,$2::jsonb) ON CONFLICT(content_key) DO UPDATE SET content_value=EXCLUDED.content_value,updated_at=NOW()",[key,JSON.stringify(body[key])]);
  }
  return NextResponse.json({ok:true,saved:keys});
 }catch{return NextResponse.json({error:"Unable to save site content."},{status:503});}
}
