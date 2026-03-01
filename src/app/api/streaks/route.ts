import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data } = await supabase
    .from("streaks")
    .select("*")
    .order("current_streak", { ascending: false })
    .limit(20);
  return NextResponse.json(data || []);
}

export async function POST(req: NextRequest) {
  const { email, name } = await req.json();
  const month = new Date().toISOString().slice(0, 7); // "2026-03"

  // Check if already logged this month
  const { data: existing } = await supabase
    .from("streaks")
    .select("*")
    .eq("email", email)
    .single();

  if (existing) {
    if (existing.last_hike_month === month) {
      return NextResponse.json({ error: "Already logged this month" }, { status: 400 });
    }
    // Check if last month was the previous month (streak continues)
    const lastDate = new Date(existing.last_hike_month + "-01");
    const thisDate = new Date(month + "-01");
    const diffMonths = (thisDate.getFullYear() - lastDate.getFullYear()) * 12 + thisDate.getMonth() - lastDate.getMonth();
    const newStreak = diffMonths === 1 ? existing.current_streak + 1 : 1;

    const { error } = await supabase
      .from("streaks")
      .update({ hike_count: existing.hike_count + 1, current_streak: newStreak, last_hike_month: month, updated_at: new Date().toISOString() })
      .eq("email", email);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  } else {
    const { error } = await supabase
      .from("streaks")
      .insert({ email, name, hike_count: 1, current_streak: 1, last_hike_month: month });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
