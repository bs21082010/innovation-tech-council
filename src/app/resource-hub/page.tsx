"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Resource = { id: string; title: string; description: string | null; fileUrl: string | null; type: string; category: string | null; createdAt: string };

export default function ResourceHubPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/resources").then((r) => r.json()).then((d) => { setResources(d.resources || []); setLoading(false); }).catch(() => setLoading(false));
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
            <Link href="/news" className="hover:text-blue-400 transition-colors">News</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-12">
          <p className="text-xs text-blue-400/60 uppercase tracking-[0.3em] mb-4">Library</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Resource Hub</h1>
          <p className="text-sm text-gray-400">Docs, downloads and guides for every project — all in one place.</p>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500 text-center">Loading resources...</p>
        ) : resources.length === 0 ? (
          <p className="text-sm text-gray-500 text-center">No resources available yet. Check back soon!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((r) => (
              <div key={r.id} className="border border-white/10 bg-white/5 p-6 hover:border-blue-500/40 transition-all">
                <span className="text-xs text-blue-400/60 uppercase tracking-wider">{r.type}</span>
                <h3 className="text-sm font-bold text-white mt-2 mb-2">{r.title}</h3>
                {r.description && <p className="text-xs text-gray-400 mb-4">{r.description}</p>}
                {r.fileUrl && <a href={r.fileUrl} className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Download &rarr;</a>}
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
