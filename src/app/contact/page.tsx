"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [userType, setUserType] = useState("Teacher");
  const [form, setForm] = useState({ name: "", schoolNumber: "", house: "", classField: "", section: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.description) return;
    try {
      await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, userType }) });
      setSubmitted(true);
    } catch {}
  };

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
            <Link href="/idea-portal" className="hover:text-blue-400 transition-colors">Idea Portal</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-12">
          <p className="text-xs text-blue-400/60 uppercase tracking-[0.3em] mb-4">Get in touch</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact the Council</h1>
          <p className="text-sm text-gray-400">Have an idea, a question, or want to collaborate? Send us a message and we'll get back to you.</p>
        </div>

        <div className="border border-white/10 bg-white/5 p-8">
          <h2 className="text-sm font-bold text-white mb-2">Reach out</h2>
          <p className="text-xs text-gray-500 mb-6">Tell us about your idea. Students include their school details; teachers just need a name.</p>
          {submitted ? (
            <p className="text-green-400 text-sm text-center py-8">Thanks for reaching out! We'll get back to you soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs text-gray-500 mb-2 block">I am a</label>
                <div className="flex gap-3">
                  {["Teacher", "Student"].map((t) => (
                    <button key={t} type="button" onClick={() => setUserType(t)} className={`px-6 py-2.5 text-xs border transition-all ${userType === t ? "border-blue-500 bg-blue-500/10 text-blue-400" : "border-white/10 text-gray-500 hover:border-white/30"}`}>{t}</button>
                  ))}
                </div>
              </div>
              <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
              {userType === "Student" && (
                <>
                  <input type="text" placeholder="School Number" value={form.schoolNumber} onChange={(e) => setForm({ ...form, schoolNumber: e.target.value })} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                  <div className="grid grid-cols-3 gap-3">
                    <input type="text" placeholder="House" value={form.house} onChange={(e) => setForm({ ...form, house: e.target.value })} className="bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                    <input type="text" placeholder="Class" value={form.classField} onChange={(e) => setForm({ ...form, classField: e.target.value })} className="bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                    <input type="text" placeholder="Section" value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} className="bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
                  </div>
                </>
              )}
              <textarea placeholder="Main description of your idea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={5} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none" required />
              <button type="submit" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 w-full py-3 text-sm font-bold text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all">Send Message</button>
            </form>
          )}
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
