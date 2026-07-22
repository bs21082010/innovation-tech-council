"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Tab = "ideas" | "messages" | "applications" | "news" | "resources" | "members" | "projects" | "content";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<Tab>("ideas");
  const [data, setData] = useState<any>({ ideas: [], messages: [], applications: [], articles: [], resources: [], members: [], projects: [], contents: {} });
  const router = useRouter();

  useEffect(() => {
    const auth = sessionStorage.getItem("itc_admin");
    if (!auth) { router.push("/admin-login"); return; }
    setAuthenticated(true);
    fetch("/api/admin/data").then((r) => r.json()).then(setData);
  }, [router]);

  if (!authenticated) return null;

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "ideas", label: "Ideas", count: data.ideas.length },
    { key: "messages", label: "Messages", count: data.messages.length },
    { key: "applications", label: "Applications", count: data.applications.length },
    { key: "news", label: "News", count: data.articles.length },
    { key: "resources", label: "Resources", count: data.resources.length },
    { key: "members", label: "Members", count: data.members.length },
    { key: "projects", label: "Projects", count: data.projects.length },
    { key: "content", label: "Site Content", count: Object.keys(data.contents).length },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xs text-gray-500 hover:text-blue-400 transition-colors">&#8592; Site</Link>
            <span className="text-sm font-bold text-white">Admin Dashboard</span>
          </div>
          <button onClick={() => { sessionStorage.removeItem("itc_admin"); router.push("/admin-login"); }} className="text-xs text-gray-500 hover:text-red-400 transition-colors">Logout</button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-8 pb-20">
        <div className="flex gap-2 mb-8 flex-wrap">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)} className={`px-4 py-2 text-xs border transition-all ${tab === t.key ? "border-blue-500 bg-blue-500/10 text-blue-400" : "border-white/10 text-gray-500 hover:border-white/30"}`}>
              {t.label} ({t.count})
            </button>
          ))}
        </div>

        {tab === "ideas" && <DataTable title="Ideas" headers={["Name", "Title", "Category", "Votes", "Date"]} rows={data.ideas.map((i: any) => [i.name, i.title, i.category, String(i.votes), new Date(i.createdAt).toLocaleDateString()])} />}
        {tab === "messages" && <DataTable title="Contact Messages" headers={["Name", "Type", "Description", "Date"]} rows={data.messages.map((m: any) => [m.name, m.userType, m.description.slice(0, 100) + "...", new Date(m.createdAt).toLocaleDateString()])} />}
        {tab === "applications" && <DataTable title="Join Applications" headers={["Name", "Type", "Reason", "Date"]} rows={data.applications.map((a: any) => [a.name, a.userType, a.reason.slice(0, 100) + "...", new Date(a.createdAt).toLocaleDateString()])} />}
        {tab === "news" && <DataTable title="News Articles" headers={["Title", "Author", "Published", "Date"]} rows={data.articles.map((a: any) => [a.title, a.author || "-", a.published ? "Yes" : "No", new Date(a.createdAt).toLocaleDateString()])} />}
        {tab === "resources" && <DataTable title="Resources" headers={["Title", "Type", "Category", "Date"]} rows={data.resources.map((r: any) => [r.title, r.type, r.category || "-", new Date(r.createdAt).toLocaleDateString()])} />}
        {tab === "members" && <DataTable title="Team Members" headers={["Name", "Role", "Order"]} rows={data.members.map((m: any) => [m.name, m.role, String(m.order)])} />}
        {tab === "projects" && <DataTable title="Projects" headers={["Title", "Category", "Status", "Description"]} rows={data.projects.map((p: any) => [p.title, p.category, p.status, p.description?.slice(0, 100) + "..."])} />}
        {tab === "content" && <ContentTable title="Site Content" entries={data.contents} />}
      </div>
    </div>
  );
}

function ContentTable({ title, entries }: { title: string; entries: Record<string, string> }) {
  const keys = Object.keys(entries);
  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-4">{title}</h2>
      {keys.length === 0 ? (
        <p className="text-sm text-gray-500">No content entries yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-gray-500 font-medium uppercase tracking-wider">Key</th>
                <th className="text-left py-3 px-4 text-gray-500 font-medium uppercase tracking-wider">Value</th>
              </tr>
            </thead>
            <tbody>
              {keys.map((k) => (
                <tr key={k} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 text-gray-300 font-mono">{k}</td>
                  <td className="py-3 px-4 text-gray-300">{entries[k]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function DataTable({ title, headers, rows }: { title: string; headers: string[]; rows: string[][] }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-4">{title}</h2>
      {rows.length === 0 ? (
        <p className="text-sm text-gray-500">No entries yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                {headers.map((h) => (
                  <th key={h} className="text-left py-3 px-4 text-gray-500 font-medium uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  {row.map((cell, j) => (
                    <td key={j} className="py-3 px-4 text-gray-300">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
