"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Article = { id: string; title: string; content: string; excerpt: string | null; author: string | null; createdAt: string };

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/news").then((r) => r.json()).then((d) => { setArticles(d.articles || []); setLoading(false); }).catch(() => setLoading(false));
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
            <Link href="/resource-hub" className="hover:text-blue-400 transition-colors">Resources</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-12">
          <p className="text-xs text-blue-400/60 uppercase tracking-[0.3em] mb-4">Latest</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">News & Updates</h1>
          <p className="text-sm text-gray-400">Releases, announcements and what the council is working on.</p>
        </div>

        {loading ? (
          <p className="text-sm text-gray-500 text-center">Loading news...</p>
        ) : articles.length === 0 ? (
          <p className="text-sm text-gray-500 text-center">No news articles yet. Check back soon!</p>
        ) : (
          <div className="space-y-6">
            {articles.map((a) => (
              <article key={a.id} className="border border-white/10 bg-white/5 p-6 hover:border-blue-500/40 transition-all">
                <h2 className="text-lg font-bold text-white mb-2">{a.title}</h2>
                <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                  {a.author && <span>By {a.author}</span>}
                  <span>{new Date(a.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{a.excerpt || a.content.slice(0, 200)}...</p>
              </article>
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
