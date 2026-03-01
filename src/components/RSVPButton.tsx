"use client";
import { useState } from "react";

export function RSVPButton({ eventId, eventTitle }: { eventId: string; eventTitle: string }) {
  const [state, setState] = useState<"idle" | "form" | "done">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event_id: eventId, name, email }),
    });
    setState("done");
  }

  if (state === "done") return <p className="text-primary font-medium text-sm">✓ You&apos;re in!</p>;

  if (state === "form")
    return (
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-2">
        <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)}
          className="border border-gray-200 rounded px-3 py-2 text-sm" />
        <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-200 rounded px-3 py-2 text-sm" />
        <button type="submit" className="bg-primary text-white rounded px-4 py-2 text-sm hover:bg-primary-dark transition cursor-pointer">
          Confirm RSVP for {eventTitle}
        </button>
      </form>
    );

  return (
    <button onClick={() => setState("form")}
      className="bg-primary text-white rounded px-4 py-2 text-sm hover:bg-primary-dark transition cursor-pointer">
      RSVP
    </button>
  );
}
