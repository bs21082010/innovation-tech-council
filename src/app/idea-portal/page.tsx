"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Idea = { id: string; name: string; title: string; category: string; description: string; votes: number; createdAt: string };

const CATEGORIES = ["All", "Security", "Education", "Productivity", "Other"];

export default function IdeaPortalPage() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({ name: "", title: "", category: "Security", description: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchIdeas = async () => {
    try {
      const res = await fetch("/api/ideas");
      const data = await res.json();
      setIdeas(data.ideas || []);
    } catch {} finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchIdeas(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.title || !form.description) return;
    try {
      await fetch("/api/ideas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      setSubmitted(true);
      setForm({ name: "", title: "", category: "Security", description: "" });
      fetchIdeas();
    } catch {}
  };

  const handleVote = async (id: string) => {
    try {
      await fetch("/api/ideas", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action: "vote" }) });
      fetchIdeas();
    } catch {}
  };

  const filtered = filter === "All" ? ideas : ideas.filter((i) => i.category === filter);
  const totalVotes = ideas.reduce((s, i) => s + i.votes, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">ITC</div>
            <span className="text-sm font-bold tracking-wider bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Innovation Tech Council</span>
          </Link>
          <nav className="flex items-center gap-6 text-xs text-gray-400">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-12">
          <p className="text-xs text-blue-400/60 uppercase tracking-[0.3em] mb-4">Open Innovation</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Submit your idea</h1>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            Every project starts as an idea. Got one? Share it with the council — the community can upvote, and we might just build it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="border border-white/10 bg-white/5 p-6">
              <h2 className="text-sm font-bold text-white mb-2">Share</h2>
              <p className="text-xs text-gray-500 mb-6">Submit an idea</p>
              {submitted ? (
                <p className="text-green-400 text-sm">Thanks! Your idea was added below.</p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
                  <input type="text" placeholder="Idea Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500">
                    {CATEGORIES.filter((c) => c !== "All").map((c) => (<option key={c} value={c}>{c}</option>))}
                  </select>
                  <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none" required />
                  <button type="submit" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 w-full py-3 text-sm font-bold text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all">Submit Idea</button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-bold text-white">Community</h2>
              <p className="text-xs text-gray-500">Ideas from visitors</p>
            </div>
            <div className="flex gap-2 mb-6 flex-wrap">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 text-xs border transition-all ${filter === c ? "border-blue-500 bg-blue-500/10 text-blue-400" : "border-white/10 text-gray-500 hover:border-white/30"}`}>{c}</button>
              ))}
            </div>
            {loading ? (
              <p className="text-sm text-gray-500">Loading ideas...</p>
            ) : filtered.length === 0 ? (
              <p className="text-sm text-gray-500">No ideas yet — be the first to submit one!</p>
            ) : (
              <div className="space-y-4">
                {filtered.map((idea) => (
                  <div key={idea.id} className="border border-white/10 bg-white/5 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-blue-400/60">{idea.category}</span>
                          <span className="text-xs text-gray-600">|</span>
                          <span className="text-xs text-gray-600">{idea.name}</span>
                        </div>
                        <h3 className="text-sm font-bold text-white mb-2">{idea.title}</h3>
                        <p className="text-xs text-gray-400 leading-relaxed">{idea.description}</p>
                      </div>
                      <button onClick={() => handleVote(idea.id)} className="flex flex-col items-center gap-1 px-4 py-3 border border-white/10 hover:border-blue-500/40 transition-all min-w-[60px]">
                        <span className="text-lg text-blue-400">&#9650;</span>
                        <span className="text-xs font-bold text-white">{idea.votes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-gray-600">
          © Innovation Tech Council. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
