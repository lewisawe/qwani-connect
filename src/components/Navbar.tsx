"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/wall", label: "The Wall" },
  { href: "/streaks", label: "🔥 Streaks" },
  { href: "/submit", label: "Submit Work" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-primary/10 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary text-xl">
          <Image src="/logo-white.png" alt="Qwani" width={32} height={32} className="invert" />
          Qwani Connect
        </Link>
        <div className="hidden md:flex gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-primary transition-colors font-medium">
              {l.label}
            </Link>
          ))}
        </div>
        <button className="md:hidden cursor-pointer" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-3 flex flex-col gap-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 hover:text-primary font-medium">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
