"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function WhosGoing({ eventId, initialCount }: { eventId: string; initialCount: number }) {
  const [names, setNames] = useState<string[]>([]);
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("rsvps")
        .select("name")
        .eq("event_id", eventId)
        .order("created_at", { ascending: false })
        .limit(5);
      if (data) setNames(data.map((r) => r.name));
    }
    load();

    const channel = supabase
      .channel(`rsvps-${eventId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "rsvps", filter: `event_id=eq.${eventId}` }, (payload) => {
        const newName = (payload.new as { name: string }).name;
        setNames((prev) => [newName, ...prev].slice(0, 5));
        setCount((c) => c + 1);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [eventId]);

  if (names.length === 0) return <span className="text-sm text-muted">{count} going</span>;

  const overflow = count - names.length;
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {names.map((name, i) => (
          <div key={i} className="w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center border-2 border-white" title={name}>
            {name.charAt(0).toUpperCase()}
          </div>
        ))}
      </div>
      <span className="text-xs text-muted">
        {names.slice(0, 2).join(", ")}{overflow > 0 ? ` +${overflow} more` : ""}
      </span>
    </div>
  );
}
