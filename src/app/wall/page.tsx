import Image from "next/image";
import Link from "next/link";
import { SubmissionWall } from "@/components/SubmissionWall";

export default function WallPage() {
  return (
    <div>
      <div className="relative h-48 md:h-64 flex items-center">
        <Image src="/poetry.jpg" alt="Poetry Wall" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">The Wall</h1>
          <p className="text-white/80 mt-1">Poems, letters, and stories from the Qwani community — live.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex justify-end mb-4">
          <Link href="/submit" className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-dark transition">
            + Share Your Work
          </Link>
        </div>
        <SubmissionWall />
      </div>
    </div>
  );
}
