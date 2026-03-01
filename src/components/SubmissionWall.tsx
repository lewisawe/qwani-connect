"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Submission } from "@/lib/types";
import { Heart, BookOpen, Mail, Pen } from "lucide-react";

const typeIcon = { poem: <BookOpen size={14} />, letter: <Mail size={14} />, story: <Pen size={14} /> };

export function SubmissionWall() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [filter, setFilter] = useState<"all" | "poem" | "letter" | "story">("all");

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("submissions")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) setSubmissions(data);
    }
    load();

    const channel = supabase
      .channel("submissions")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "submissions" }, (payload) => {
        setSubmissions((prev) => [payload.new as Submission, ...prev]);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  const filtered = filter === "all" ? submissions : submissions.filter((s) => s.type === filter);

  return (
    <div>
      <div className="flex gap-2 mb-8 flex-wrap">
        {(["all", "poem", "letter", "story"] as const).map((t) => (
          <button key={t} onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium capitalize cursor-pointer transition ${filter === t ? "bg-primary text-white" : "bg-white border border-gray-200"}`}>
            {t === "all" ? "All" : t + "s"}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-muted py-12">No submissions yet. Be the first to share your work!</p>
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((s) => (
            <SubmissionCard key={s.id} submission={s} />
          ))}
        </div>
      )}
    </div>
  );
}

function SubmissionCard({ submission: s }: { submission: Submission }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <div className="break-inside-avoid bg-white rounded-lg border border-gray-100 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs text-muted uppercase tracking-wide bg-accent-bg px-2 py-1 rounded">
          {typeIcon[s.type as keyof typeof typeIcon]} {s.type}
        </span>
        <span className="text-xs text-muted">{new Date(s.created_at).toLocaleDateString("en-KE", { month: "short", day: "numeric" })}</span>
      </div>
      <h3 className="font-semibold text-lg">{s.title}</h3>
      <p className="text-sm whitespace-pre-wrap leading-relaxed">{s.content}</p>
      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <span className="text-sm text-muted">— {s.author_name}</span>
        <button onClick={() => { if (!liked) { setLikes(likes + 1); setLiked(true); } }}
          className={`flex items-center gap-1 text-sm cursor-pointer transition ${liked ? "text-red-500" : "text-muted hover:text-red-400"}`}>
          <Heart size={14} fill={liked ? "currentColor" : "none"} /> {likes}
        </button>
      </div>
    </div>
  );
}
