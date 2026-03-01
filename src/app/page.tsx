import Link from "next/link";
import Image from "next/image";
import { EventCard } from "@/components/EventCard";
import { CalendarDays, PenLine } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Event } from "@/lib/types";
import { events as fallbackEvents } from "@/lib/data";

export const revalidate = 60;

async function getUpcomingEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .gte("date", new Date().toISOString())
    .order("date", { ascending: true })
    .limit(3);
  if (error || !data?.length) return fallbackEvents.slice(0, 3);
  return data;
}

export default async function Home() {
  const upcoming = await getUpcomingEvents();
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen flex items-center">
        <Image src="/hero.jpg" alt="Qwani community" fill className="object-cover z-0" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black to-black/70 z-10" />
        <div className="relative z-20 max-w-5xl mx-auto px-4 text-white flex flex-col gap-5">
          <h1 className="text-4xl md:text-6xl font-bold">
            Discover <span className="text-primary">Qwani Connect</span>: Events, Writing &amp; Community
          </h1>
          <p className="text-xl max-w-2xl">
            RSVP to events, submit your poems and stories, and stay connected with Nairobi&apos;s most vibrant creative community.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/events" className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition flex items-center gap-2 font-medium">
              <CalendarDays size={18} /> Browse Events
            </Link>
            <Link href="/submit" className="border border-white text-white px-6 py-3 rounded-md hover:bg-white/10 transition flex items-center gap-2 font-medium">
              <PenLine size={18} /> Submit Your Work
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-4 py-16 flex flex-col md:flex-row gap-10 items-center">
        <div className="flex-1">
          <h3 className="text-primary font-bold text-lg mb-1">About Qwani</h3>
          <p className="text-lg font-medium">
            Qwani is a youth-led organization providing a platform for young writers, artists, musicians, film-makers, illustrators, craft-makers, and all kinds of creatives.
          </p>
        </div>
        <Image src="/community.jpg" alt="Qwani community" width={500} height={333} className="rounded-lg object-cover w-full md:w-1/2 max-h-[400px]" />
      </section>

      {/* Activities */}
      <section className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-12">
        {[
          { img: "/events-banner.jpg", title: "VIBRANT LITERATURE AND FUN EVENTS", desc: "Qwani hosts engaging events, including book launches and writers' forums, to celebrate and inspire the literary community.", reverse: false },
          { img: "/hike.jpg", title: "Hikes", desc: "Touch some grass, breathe fresh air, and bond through positive suffering. Last Saturday of every month.", reverse: true },
          { img: "/sketch.jpg", title: "Sketch Tours", desc: "Walk along Nairobi's streets, learn the history of iconic buildings, and sketch the city. Second-last Sunday of every month.", reverse: false },
          { img: "/poetry.jpg", title: "Poetry & Letter Reading", desc: "Submit your poem or unconventional letter and have it read and critiqued at the American Corner, Moi Avenue.", reverse: true },
        ].map((item) => (
          <div key={item.title} className={`flex flex-col gap-6 ${item.reverse ? "md:flex-row-reverse" : "md:flex-row"}`}>
            <Image src={item.img} alt={item.title} width={500} height={400} className="rounded-lg w-full md:w-1/2 h-[300px] md:h-[400px] object-cover" />
            <div className="flex flex-col justify-center gap-2 flex-1">
              <h3 className="text-primary font-bold text-lg">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Upcoming Events */}
      <section className="relative py-16 mt-8">
        <Image src="/events-banner.jpg" alt="" fill className="object-cover z-0" />
        <div className="absolute inset-0 bg-black/90 z-10" />
        <div className="relative z-20 max-w-6xl mx-auto px-4">
          <h2 className="text-primary text-2xl font-bold mb-1">Upcoming Events</h2>
          <p className="text-white text-lg font-medium mb-8">Celebrate Creativity and Community</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcoming.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
          <div className="text-center mt-8">
            <Link href="/events" className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary-dark transition">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="bg-accent-bg py-20 px-4">
        <h3 className="text-2xl md:text-4xl text-center font-medium max-w-4xl mx-auto">
          The Perfect Place to Ponder, Play, and Pen Your <span className="font-bold">Passionate</span>, Peculiar, and Profound Prose
        </h3>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-primary font-bold text-lg mb-2">Join Community</h3>
        <p className="text-lg font-semibold max-w-2xl mb-4">
          Step into Qwani&apos;s vibrant circle of creatives. Here, every voice matters, every story thrives, and camaraderie blooms.
        </p>
        <Link href="/submit" className="bg-primary text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-primary-dark transition">
          Submit Your Work
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Image src="/logo-white.png" alt="Qwani" width={120} height={40} />
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Quick Links</h4>
            <div className="flex flex-col gap-1">
              <Link href="/" className="hover:text-primary transition">Home</Link>
              <Link href="/events" className="hover:text-primary transition">Events</Link>
              <Link href="/submit" className="hover:text-primary transition">Submit Work</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Socials</h4>
            <div className="flex flex-col gap-1">
              <a href="https://x.com/qwanibok" target="_blank" rel="noopener" className="hover:text-primary transition">Twitter</a>
              <a href="https://www.instagram.com/qwanibok" target="_blank" rel="noopener" className="hover:text-primary transition">Instagram</a>
              <a href="https://www.linkedin.com/company/qwani/" target="_blank" rel="noopener" className="hover:text-primary transition">LinkedIn</a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-2">Qwani</h4>
            <a href="https://www.qwani.co.ke" target="_blank" rel="noopener" className="hover:text-primary transition">qwani.co.ke</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 text-sm opacity-70">
          <p>Built with ❤️ for the Qwani community</p>
        </div>
      </footer>
    </div>
  );
}
