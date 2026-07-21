"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Member = { id: string; name: string; role: string; bio: string | null; avatarUrl: string | null };

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/members").then((r) => r.json()).then((d) => { setMembers(d.members || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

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
          <p className="text-xs text-blue-400/60 uppercase tracking-[0.3em] mb-4">Our People</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Member Portal</h1>
          <p className="text-sm text-gray-400">Meet the council members building the future.</p>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500 text-center">Loading members...</p>
        ) : members.length === 0 ? (
          <p className="text-sm text-gray-500 text-center">No members listed yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((m) => (
              <div key={m.id} className="border border-white/10 bg-white/5 p-6 text-center hover:border-blue-500/40 transition-all">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {m.name.charAt(0)}
                </div>
                <h3 className="text-sm font-bold text-white">{m.name}</h3>
                <p className="text-xs text-blue-400/60 mt-1">{m.role}</p>
                {m.bio && <p className="text-xs text-gray-500 mt-3 leading-relaxed">{m.bio}</p>}
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-xs text-gray-600">
          © Innovation Tech Council. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
