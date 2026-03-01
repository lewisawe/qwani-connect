import Image from "next/image";
import { SubmissionForm } from "@/components/SubmissionForm";

export default function SubmitPage() {
  return (
    <div>
      <div className="relative h-48 md:h-64 flex items-center">
        <Image src="/poetry.jpg" alt="Submit" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Submit Your Work</h1>
          <p className="text-white/80 mt-1">Share a poem, letter, or story for our next reading session.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <SubmissionForm />
      </div>
    </div>
  );
}
