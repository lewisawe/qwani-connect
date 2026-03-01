"use client";
import { useEffect, useState } from "react";
import { Flame, Mountain } from "lucide-react";

type Streak = { id: string; email: string; name: string; hike_count: number; current_streak: number; last_hike_month: string };

export function StreakBoard() {
  const [streaks, setStreaks] = useState<Streak[]>([]);
  const [showLog, setShowLog] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  useEffect(() => {
    fetch("/api/streaks").then((r) => r.json()).then(setStreaks);
  }, [status]);

  async function logHike(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/streaks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name }),
    });
    setStatus(res.ok ? "done" : "error");
  }

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Leaderboard */}
        <div className="flex-1">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Flame className="text-orange-500" /> Streak Leaderboard</h2>
          {streaks.length === 0 ? (
            <p className="text-muted">No streaks yet. Be the first to log a hike!</p>
          ) : (
            <div className="flex flex-col gap-2">
              {streaks.map((s, i) => (
                <div key={s.id} className={`flex items-center gap-4 p-4 rounded-lg ${i < 3 ? "bg-primary/5 border border-primary/20" : "bg-white border border-gray-100"}`}>
                  <span className="text-2xl w-8 text-center">{medals[i] || `#${i + 1}`}</span>
                  <div className="flex-1">
                    <p className="font-semibold">{s.name}</p>
                    <p className="text-sm text-muted flex items-center gap-1"><Mountain size={12} /> {s.hike_count} hikes total</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{s.current_streak}</p>
                    <p className="text-xs text-muted">month streak</p>
                  </div>
                  <span className="text-xl">{s.current_streak >= 6 ? "🔥🔥🔥" : s.current_streak >= 3 ? "🔥🔥" : "🔥"}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Log hike */}
        <div className="md:w-80">
          <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm sticky top-24">
            <h3 className="font-bold mb-1">Log This Month&apos;s Hike</h3>
            <p className="text-sm text-muted mb-4">Went on the monthly hike? Log it to keep your streak alive.</p>
            {status === "done" ? (
              <div className="text-center py-4">
                <p className="text-2xl mb-1">🥾🔥</p>
                <p className="font-medium text-primary">Hike logged! Streak updated.</p>
                <button onClick={() => { setStatus("idle"); setShowLog(false); }} className="text-sm underline text-muted mt-2 cursor-pointer">Done</button>
              </div>
            ) : status === "error" ? (
              <div className="text-center py-4">
                <p className="text-sm text-red-600">Already logged this month, or something went wrong.</p>
                <button onClick={() => setStatus("idle")} className="text-sm underline text-muted mt-2 cursor-pointer">Try again</button>
              </div>
            ) : !showLog ? (
              <button onClick={() => setShowLog(true)} className="w-full bg-primary text-white rounded px-4 py-2 font-medium hover:bg-primary-dark transition cursor-pointer">
                I Hiked This Month 🥾
              </button>
            ) : (
              <form onSubmit={logHike} className="flex flex-col gap-3">
                <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="border border-gray-200 rounded px-3 py-2 text-sm" />
                <input required type="email" placeholder="Email (for tracking)" value={email} onChange={(e) => setEmail(e.target.value)} className="border border-gray-200 rounded px-3 py-2 text-sm" />
                <button type="submit" className="bg-primary text-white rounded px-4 py-2 text-sm font-medium hover:bg-primary-dark transition cursor-pointer">
                  Log Hike
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
