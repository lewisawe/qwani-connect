"use client";
import { useState } from "react";

const types = ["poem", "letter", "story"] as const;

export function SubmissionForm() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState<typeof types[number]>("poem");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        author_name: fd.get("author_name"),
        title: fd.get("title"),
        content: fd.get("content"),
        type,
      }),
    });
    setSent(true);
  }

  if (sent)
    return (
      <div className="text-center py-12">
        <p className="text-2xl mb-2">🎉</p>
        <p className="text-lg font-medium">Submission received!</p>
        <p className="text-muted">Your work will be shared at the next reading session.</p>
        <button onClick={() => setSent(false)} className="mt-4 underline text-primary cursor-pointer">Submit another</button>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex flex-col gap-4">
      <div className="flex gap-2">
        {types.map((t) => (
          <button key={t} type="button" onClick={() => setType(t)}
            className={`px-4 py-2 rounded capitalize cursor-pointer transition text-sm font-medium ${type === t ? "bg-primary text-white" : "bg-white border border-gray-200"}`}>
            {t}
          </button>
        ))}
      </div>
      <input name="author_name" required placeholder="Your name" className="border border-gray-200 rounded px-3 py-2" />
      <input name="title" required placeholder="Title of your piece" className="border border-gray-200 rounded px-3 py-2" />
      <textarea name="content" required rows={10} placeholder="Write your heart out..."
        className="border border-gray-200 rounded px-3 py-2 resize-y" />
      <button type="submit" className="bg-primary text-white rounded px-4 py-2 hover:bg-primary-dark transition cursor-pointer font-medium">
        Submit
      </button>
    </form>
  );
}
