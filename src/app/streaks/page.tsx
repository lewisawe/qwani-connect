import Image from "next/image";
import { StreakBoard } from "@/components/StreakBoard";

export default function StreaksPage() {
  return (
    <div>
      <div className="relative h-48 md:h-64 flex items-center">
        <Image src="/hike.jpg" alt="Hikes" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">🔥 Suffering Streak</h1>
          <p className="text-white/80 mt-1">How many consecutive monthly hikes have you survived?</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <StreakBoard />
      </div>
    </div>
  );
}
