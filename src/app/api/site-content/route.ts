import { NextResponse } from "next/server";
import { ensureDatabase } from "@/lib/db";
export const runtime="nodejs";
export async function GET(){
 try{
  const db=await ensureDatabase();if(!db)return NextResponse.json({error:"Site content storage is not configured."},{status:503});
  const result=await db.query("SELECT content_key,content_value FROM hexrut_site_content");
  const settings:Record<string,unknown>={};
  for(const row of result.rows)if(row.content_key!=="projects")settings[row.content_key]=row.content_value;
  return NextResponse.json({settings});
 }catch{return NextResponse.json({error:"Site content is unavailable."},{status:503});}
}
