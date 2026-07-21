"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const PARTNERS = ["Security", "Education", "AI", "Innovation", "Research", "Development"];

const PROGRAMS = [
  { title: "Security Software", desc: "Endpoint detection, firewalls, and cybersecurity tools built for the modern threat landscape. Production-grade from day one." },
  { title: "Education Tools", desc: "AI-powered teacher assistance and learning platforms that transform how educators teach and students learn." },
  { title: "Incubation Program", desc: "End-to-end support from funding to GTM. We provide strategic partnerships, marketing, PR, and technical guidance." },
  { title: "Idea Incubation", desc: "Turn bold concepts into working products. Our council of builders takes ideas from sketch to ship with full ownership." },
];

const WHAT_WE_PROVIDE = [
  "Strategic Partnerships", "GTM & Marketing Support", "Website Design & Development",
  "PR Strategy", "Social Media Growth", "Technical Architecture",
  "Security Audits", "Community Building", "Product Strategy",
  "Post-Launch Support", "User Acquisition",
];

const FAQS = [
  { q: "What is the Innovation Tech Council?", a: "ITC is a collective of builders — security engineers, educators, and product thinkers — who turn bold ideas into production-grade software. We fund, incubate, and accelerate projects from concept to launch." },
  { q: "What types of projects do you build?", a: "We focus on cybersecurity tools (EDR, firewalls), education technology (teacher assistance, learning platforms), and AI-powered solutions. We also support any project aligned with our mission of building impactful software." },
  { q: "How can I join the council?", a: "Visit our Join page and fill out the application. We review all submissions and look for builders who are passionate about creating real products, not just ideas." },
  { q: "Do you invest in external projects?", a: "Our primary focus is building our own products, but we occasionally partner with and support projects that align with our security and education mission." },
  { q: "What support does the council provide?", a: "We provide end-to-end support including technical architecture, security audits, GTM strategy, marketing, PR, community building, and post-launch maintenance." },
  { q: "What is the Idea Portal?", a: "The Idea Portal is where anyone can submit project ideas and vote on what the council should build next." },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Partners />
      <Programs />
      <Portfolio />
      <InTheLab />
      <WhoWeAre />
      <WhatWeProvide />
      <TeamSection />
      <FAQ />
      <ContactSection />
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">ITC</div>
          <span className="text-sm font-bold tracking-wider bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Innovation Tech Council</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-xs text-gray-400">
          <a href="#programs" className="hover:text-blue-400 transition-colors">Programs</a>
          <a href="#portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#team" className="hover:text-blue-400 transition-colors">Team</a>
          <Link href="/resource-hub" className="hover:text-blue-400 transition-colors">Resources</Link>
          <Link href="/news" className="hover:text-blue-400 transition-colors">News</Link>
          <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
          <Link href="/idea-portal" className="hover:text-blue-400 transition-colors">Idea Portal</Link>
          <Link href="/admin-login" className="hover:text-blue-400 transition-colors">Admin</Link>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-15"
        style={{ backgroundImage: "linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)", backgroundSize: "60px 60px", transform: "perspective(500px) rotateX(60deg)", transformOrigin: "top", animation: "grid-move 20s linear infinite" }} />
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[200px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/8 blur-[150px]" />
      </div>
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-xs text-blue-400/60 uppercase tracking-[0.3em] mb-6">Innovation · Security · Education</p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          We shape innovative ideas into <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">existence</span>.
        </h1>
        <p className="text-sm md:text-base text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          The Innovation Tech Council is a collective of builders turning bold concepts into real, production-grade software — from endpoint security to education tooling.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link href="/idea-portal" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3.5 text-sm font-bold text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
            Explore Projects
          </Link>
          <Link href="/join" className="clip-angled border border-blue-500/30 bg-white/5 px-8 py-3.5 text-sm font-bold text-blue-400 hover:bg-white/10 transition-all">
            Join the Council
          </Link>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="relative z-10 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-xs text-gray-500 uppercase tracking-widest mb-8">Our Partners & Ecosystem</p>
        <div className="flex flex-wrap justify-center gap-6">
          {PARTNERS.map((p) => (
            <span key={p} className="px-6 py-3 border border-white/10 text-sm text-gray-400 bg-white/5">{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section id="programs" className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Programs</h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">Building the future of security & education — from concept to production — we fund, incubate, and accelerate projects that matter.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROGRAMS.map((p, i) => (
            <div key={i} className="border border-white/10 bg-white/5 p-8 hover:border-blue-500/40 transition-all">
              <h3 className="text-lg font-bold text-white mb-3">{p.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const [filter, setFilter] = useState("All");
  useEffect(() => { fetch("/api/projects").then(r => r.json()).then(d => setProjects(d.projects || [])).catch(() => {}); }, []);
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const launched = filtered.filter((p) => p.status === "LAUNCHED");
  if (launched.length === 0) return null;
  return (
    <section id="portfolio" className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Work</h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">Projects we've brought to life. A growing portfolio of tools built by the council. Each one started as an idea.</p>
        </div>
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {["All", "Security", "Education"].map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`px-5 py-2 text-xs border transition-all ${filter === c ? "border-blue-500 bg-blue-500/10 text-blue-400" : "border-white/10 text-gray-500 hover:border-white/30"}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {launched.map((p: any) => (
            <div key={p.id} className="group border border-white/10 bg-white/5 p-6 hover:border-blue-500/40 transition-all">
              <span className="text-xs text-blue-400/60 uppercase tracking-wider">{p.category}</span>
              <h3 className="text-lg font-bold text-white mt-2 mb-2 group-hover:text-blue-400 transition-colors">{p.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{p.description}</p>
              {p.linkUrl && <a href={p.linkUrl} className="inline-block mt-4 text-xs text-blue-400 hover:text-blue-300 transition-colors">Learn more &rarr;</a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InTheLab() {
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => { fetch("/api/projects").then(r => r.json()).then(d => setProjects((d.projects || []).filter((p: any) => p.status === "IN_LAB"))).catch(() => {}); }, []);
  if (projects.length === 0) return null;
  return (
    <section className="relative z-10 py-24 border-t border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">In the Lab</h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">Upcoming projects — currently in development, ideas the council is actively shaping into reality.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p: any) => (
            <div key={p.id} className="border border-yellow-500/20 bg-white/[0.02] p-6">
              <span className="text-xs text-yellow-400/60 uppercase tracking-wider">{p.category}</span>
              <h3 className="text-lg font-bold text-white mt-2 mb-2">{p.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section id="about" className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">A council for builders, not bystanders</h2>
        <p className="text-sm text-gray-400 leading-relaxed max-w-3xl mx-auto mb-6">
          Innovation Tech Council is where ideas meet execution. We take rough concepts and engineer them into dependable software. Our strength is in diversity — security engineers, educators, and product thinkers working side by side.
        </p>
        <p className="text-sm text-gray-500 leading-relaxed max-w-2xl mx-auto mb-8">
          We believe the best products come from small, focused teams that own their work from sketch to ship.
        </p>
        <Link href="/join" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3.5 text-sm font-bold text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all inline-block">
          Join the Council
        </Link>
      </div>
    </section>
  );
}

function TeamSection() {
  const [members, setMembers] = useState<any[]>([]);
  useEffect(() => { fetch("/api/members").then(r => r.json()).then(d => setMembers(d.members || [])).catch(() => {}); }, []);
  if (members.length === 0) return null;
  return (
    <section id="team" className="relative z-10 py-24 border-t border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Our Team</h2>
          <p className="text-sm text-gray-400">Built by founders, for innovators</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {members.map((m: any) => (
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
      </div>
    </section>
  );
}

function WhatWeProvide() {
  return (
    <section id="ecosystem" className="relative z-10 py-24 border-t border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Beyond capital — full ecosystem support</h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto">We do the impossible. In tech, it takes an entire ecosystem to transform ideas into industry leaders.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHAT_WE_PROVIDE.map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-4 border border-white/5 bg-white/[0.02]">
              <span className="text-xs text-blue-400/60 font-mono">0{i + 1}</span>
              <span className="text-sm text-gray-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="relative z-10 py-24 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Frequently asked questions</h2>
          <p className="text-sm text-gray-400">No worries, here you can find all the answers.</p>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <details key={i} className="group border border-white/10 bg-white/5 open:border-blue-500/40 transition-all">
              <summary className="flex items-center justify-between p-5 cursor-pointer text-sm font-medium text-white hover:text-blue-400 transition-colors">
                {faq.q}
                <span className="text-blue-400 group-open:rotate-45 transition-transform text-lg leading-none">+</span>
              </summary>
              <div className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="relative z-10 py-24 border-t border-white/5 bg-white/[0.02]">
      <div className="max-w-xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Have an idea? Let's build it.</h2>
        <p className="text-sm text-gray-400 mb-8">Reach out to the council to collaborate, contribute, or just say hello.</p>
        <Link href="/contact" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3.5 text-sm font-bold text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all inline-block">
          Get in Touch
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">ITC</div>
            <span className="text-sm font-bold text-white">Innovation Tech Council</span>
          </div>
          <p className="text-xs text-gray-500">Shaping innovative ideas into existence.</p>
        </div>
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Programs</h4>
          <div className="flex flex-col gap-2 text-xs text-gray-500">
            <a href="#programs" className="hover:text-blue-400 transition-colors">Security Software</a>
            <a href="#programs" className="hover:text-blue-400 transition-colors">Education Tools</a>
            <a href="#programs" className="hover:text-blue-400 transition-colors">Incubation</a>
            <a href="#programs" className="hover:text-blue-400 transition-colors">Idea Incubation</a>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Resources</h4>
          <div className="flex flex-col gap-2 text-xs text-gray-500">
            <Link href="/resource-hub" className="hover:text-blue-400 transition-colors">Resource Hub</Link>
            <Link href="/news" className="hover:text-blue-400 transition-colors">News & Updates</Link>
            <Link href="/idea-portal" className="hover:text-blue-400 transition-colors">Idea Portal</Link>
            <Link href="/members" className="hover:text-blue-400 transition-colors">Member Portal</Link>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Connect</h4>
          <div className="flex flex-col gap-2 text-xs text-gray-500">
            <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link>
            <Link href="/join" className="hover:text-blue-400 transition-colors">Join the Council</Link>
            <Link href="/admin-login" className="hover:text-blue-400 transition-colors">Admin Portal</Link>
            <a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
        © Innovation Tech Council. All rights reserved. Built with purpose.
      </div>
    </footer>
  );
}
