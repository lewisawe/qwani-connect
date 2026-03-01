import Image from "next/image";
import { EventCard } from "@/components/EventCard";
import { supabase } from "@/lib/supabase";
import { Event } from "@/lib/types";
import { events as fallbackEvents } from "@/lib/data";

export const revalidate = 60;

async function getEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("date", { ascending: true });
  if (error || !data?.length) return fallbackEvents;
  return data;
}

export default async function EventsPage() {
  const events = await getEvents();
  return (
    <div>
      <div className="relative h-48 md:h-64 flex items-center">
        <Image src="/events-banner.jpg" alt="Events" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Events</h1>
          <p className="text-white/80 mt-1">RSVP to upcoming Qwani events and never miss out.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      </div>
    </div>
  );
}
