import Image from "next/image";
import { Event } from "@/lib/types";
import { RSVPButton } from "./RSVPButton";
import { WhosGoing } from "./WhosGoing";
import { Calendar, MapPin } from "lucide-react";

const categoryMeta: Record<string, { emoji: string; image: string }> = {
  hike: { emoji: "🥾", image: "/hike.jpg" },
  "sketch-tour": { emoji: "🎨", image: "/sketch.jpg" },
  poetry: { emoji: "📝", image: "/poetry.jpg" },
  karaoke: { emoji: "🎤", image: "/karaoke.jpg" },
  picnic: { emoji: "🧺", image: "/picnic.jpg" },
  "open-mic": { emoji: "🎙️", image: "/openmic.jpg" },
  trivia: { emoji: "🧠", image: "/trivia.jpg" },
};

export function EventCard({ event }: { event: Event }) {
  const meta = categoryMeta[event.category] || { emoji: "📌", image: "/community.jpg" };
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col">
      <div className="relative h-40">
        <Image src={meta.image} alt={event.title} fill className="object-cover" />
        <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded uppercase tracking-wide">
          {meta.emoji} {event.category}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-lg">{event.title}</h3>
        <p className="text-muted text-sm flex-1">{event.description}</p>
        <div className="flex flex-col gap-1 text-sm text-muted">
          <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(event.date).toLocaleDateString("en-KE", { weekday: "long", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
          <span className="flex items-center gap-1"><MapPin size={14} /> {event.location}</span>
        </div>
        <div className="mt-2 pt-2 border-t border-gray-100">
          <WhosGoing eventId={event.id} initialCount={event.rsvp_count} />
        </div>
        <div className="flex justify-end">
          <RSVPButton eventId={event.id} eventTitle={event.title} />
        </div>
      </div>
    </div>
  );
}
