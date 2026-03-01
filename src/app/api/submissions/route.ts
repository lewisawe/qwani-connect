import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const { author_name, title, content, type } = await req.json();
  const { error } = await supabase.from("submissions").insert({ author_name, title, content, type });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ success: true });
}
