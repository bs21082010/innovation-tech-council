"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Tab = "dashboard" | "ideas" | "messages" | "applications" | "news" | "resources" | "members" | "projects" | "content" | "settings";

export default function AdminPage() {
  const [auth, setAuth] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [data, setData] = useState<any>({ ideas: [], messages: [], applications: [], articles: [], resources: [], members: [], projects: [], contents: {} });
  const [refresh, setRefresh] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!sessionStorage.getItem("itc_admin")) { router.push("/admin-login"); return; }
    setAuth(true);
    fetch("/api/admin/data").then((r) => r.json()).then(setData);
  }, [router, refresh]);

  const doAction = async (type: string, id: string, action: string, data?: any) => {
    await fetch("/api/admin/update", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, id, action, data }) });
    setRefresh((n) => n + 1);
  };

  const counts = {
    ideas: data.ideas.length, messages: data.messages.length, applications: data.applications.length,
    news: data.articles.length, resources: data.resources.length, members: data.members.length, projects: data.projects.length,
  };

  if (!auth) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xs text-gray-500 hover:text-blue-400 transition-colors">&larr; Site</Link>
            <span className="font-bold text-white tracking-wider text-sm">ITC Admin</span>
          </div>
          <button onClick={() => { sessionStorage.removeItem("itc_admin"); router.push("/admin-login"); }} className="text-xs text-gray-500 hover:text-red-400 transition-colors">Logout</button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 pt-6 pb-20">
        <div className="flex gap-1 mb-6 flex-wrap">
          {[
            { k: "dashboard", l: "Dashboard" },
            { k: "ideas", l: `Ideas (${counts.ideas})` },
            { k: "messages", l: `Messages (${counts.messages})` },
            { k: "applications", l: `Applications (${counts.applications})` },
            { k: "news", l: `News (${counts.news})` },
            { k: "resources", l: `Resources (${counts.resources})` },
            { k: "members", l: `Members (${counts.members})` },
            { k: "projects", l: `Projects (${counts.projects})` },
            { k: "content", l: "Site Content" },
            { k: "settings", l: "Settings" },
          ].map((t) => (
            <button key={t.k} onClick={() => setTab(t.k as Tab)}
              className={`px-3 py-1.5 text-xs border transition-all ${tab === t.k ? "border-blue-500 bg-blue-500/10 text-blue-400" : "border-white/10 text-gray-500 hover:border-white/30"}`}>{t.l}</button>
          ))}
        </div>

        {tab === "dashboard" && <DashboardTab data={data} counts={counts} />}
        {tab === "ideas" && <IdeasTab ideas={data.ideas} doAction={doAction} />}
        {tab === "messages" && <MessagesTab messages={data.messages} doAction={doAction} />}
        {tab === "applications" && <ApplicationsTab applications={data.applications} doAction={doAction} />}
        {tab === "news" && <NewsTab articles={data.articles} doAction={doAction} onRefresh={() => setRefresh(n => n + 1)} />}
        {tab === "resources" && <ResourcesTab resources={data.resources} doAction={doAction} onRefresh={() => setRefresh(n => n + 1)} />}
        {tab === "members" && <MembersTab members={data.members} doAction={doAction} onRefresh={() => setRefresh(n => n + 1)} />}
        {tab === "projects" && <ProjectsTab projects={data.projects} doAction={doAction} onRefresh={() => setRefresh(n => n + 1)} />}
        {tab === "content" && <ContentTab contents={data.contents} onRefresh={() => setRefresh(n => n + 1)} />}
        {tab === "settings" && <SettingsTab />}
      </div>
    </div>
  );
}

function DashboardTab({ data, counts }: any) {
  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-6">Dashboard</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {Object.entries(counts).map(([k, v]) => (
          <div key={k} className="border border-white/10 bg-white/5 p-5 text-center">
            <p className="text-2xl font-bold text-white">{v as number}</p>
            <p className="text-xs text-gray-500 uppercase mt-1 tracking-wider">{k}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function IdeasTab({ ideas, doAction }: any) {
  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-4">Ideas ({ideas.length})</h2>
      {ideas.length === 0 ? <p className="text-sm text-gray-500">No ideas yet.</p> : (
        <Table headers={["Name", "Title", "Category", "Votes", "Status", "Date", "Actions"]}>
          {ideas.map((i: any) => (
            <tr key={i.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-gray-300 text-xs">{i.name}</td>
              <td className="py-2.5 px-3 text-white text-xs font-medium">{i.title}</td>
              <td className="py-2.5 px-3"><span className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded">{i.category}</span></td>
              <td className="py-2.5 px-3 text-gray-300 text-xs">{i.votes}</td>
              <td className="py-2.5 px-3">
                <select value={i.status} onChange={(e) => doAction("idea", i.id, "update", { status: e.target.value })}
                  className="bg-black border border-white/10 px-2 py-1 text-xs text-white">
                  <option value="SUBMITTED">Submitted</option>
                  <option value="REVIEWING">Reviewing</option>
                  <option value="ACCEPTED">Accepted</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{new Date(i.createdAt).toLocaleDateString()}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("idea", i.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function MessagesTab({ messages, doAction }: any) {
  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-4">Messages ({messages.length})</h2>
      {messages.length === 0 ? <p className="text-sm text-gray-500">No messages.</p> : (
        <Table headers={["Name", "Type", "Description", "Date", "Actions"]}>
          {messages.map((m: any) => (
            <tr key={m.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-gray-300 text-xs">{m.name}</td>
              <td className="py-2.5 px-3 text-gray-400 text-xs">{m.userType}</td>
              <td className="py-2.5 px-3 text-gray-400 text-xs max-w-xs truncate">{m.description}</td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{new Date(m.createdAt).toLocaleDateString()}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("message", m.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function ApplicationsTab({ applications, doAction }: any) {
  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-4">Applications ({applications.length})</h2>
      {applications.length === 0 ? <p className="text-sm text-gray-500">No applications.</p> : (
        <Table headers={["Name", "Type", "Reason", "Status", "Date", "Actions"]}>
          {applications.map((a: any) => (
            <tr key={a.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-gray-300 text-xs">{a.name}</td>
              <td className="py-2.5 px-3 text-gray-400 text-xs">{a.userType}</td>
              <td className="py-2.5 px-3 text-gray-400 text-xs max-w-xs truncate">{a.reason}</td>
              <td className="py-2.5 px-3">
                <select value={a.status} onChange={(e) => doAction("application", a.id, "update", { status: e.target.value })}
                  className="bg-black border border-white/10 px-2 py-1 text-xs text-white">
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{new Date(a.createdAt).toLocaleDateString()}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("application", a.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function NewsTab({ articles, doAction, onRefresh }: any) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", excerpt: "", author: "" });

  const createArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/news", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setForm({ title: "", content: "", excerpt: "", author: "" });
    setShowForm(false);
    onRefresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">News ({articles.length})</h2>
        <button onClick={() => setShowForm(!showForm)} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white">
          {showForm ? "Cancel" : "+ New Article"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createArticle} className="border border-white/10 bg-white/5 p-5 mb-6 space-y-3">
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <input type="text" placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          <input type="text" placeholder="Excerpt (short summary)" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          <textarea placeholder="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={6} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none" required />
          <button type="submit" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-xs font-bold text-white">Publish</button>
        </form>
      )}

      {articles.length === 0 ? <p className="text-sm text-gray-500">No articles yet.</p> : (
        <Table headers={["Title", "Author", "Published", "Date", "Actions"]}>
          {articles.map((a: any) => (
            <tr key={a.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-white text-xs font-medium">{a.title}</td>
              <td className="py-2.5 px-3 text-gray-400 text-xs">{a.author || "-"}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("news", a.id, "update", { published: !a.published })}
                  className={`text-xs px-2 py-0.5 rounded ${a.published ? "bg-green-500/10 text-green-400" : "bg-gray-500/10 text-gray-500"}`}>
                  {a.published ? "Published" : "Draft"}
                </button>
              </td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{new Date(a.createdAt).toLocaleDateString()}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("news", a.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function ResourcesTab({ resources, doAction, onRefresh }: any) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", fileUrl: "", type: "PDF", category: "" });

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/resources", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setForm({ title: "", description: "", fileUrl: "", type: "PDF", category: "" });
    setShowForm(false);
    onRefresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Resources ({resources.length})</h2>
        <button onClick={() => setShowForm(!showForm)} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white">
          {showForm ? "Cancel" : "+ Add Resource"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={create} className="border border-white/10 bg-white/5 p-5 mb-6 space-y-3">
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="bg-black border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
              <option value="PDF">PDF</option>
              <option value="DOC">DOC</option>
              <option value="VIDEO">Video</option>
              <option value="LINK">Link</option>
              <option value="OTHER">Other</option>
            </select>
            <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          </div>
          <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          <input type="text" placeholder="File URL" value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          <button type="submit" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-xs font-bold text-white">Add Resource</button>
        </form>
      )}

      {resources.length === 0 ? <p className="text-sm text-gray-500">No resources yet.</p> : (
        <Table headers={["Title", "Type", "Category", "Date", "Actions"]}>
          {resources.map((r: any) => (
            <tr key={r.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-white text-xs font-medium">{r.title}</td>
              <td className="py-2.5 px-3"><span className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-400">{r.type}</span></td>
              <td className="py-2.5 px-3 text-gray-400 text-xs">{r.category || "-"}</td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{new Date(r.createdAt).toLocaleDateString()}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("resource", r.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function MembersTab({ members, doAction, onRefresh }: any) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", role: "", bio: "" });

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/update", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "member", id: "new", action: "create", data: form }) });
    setForm({ name: "", role: "", bio: "" });
    setShowForm(false);
    onRefresh();
  };

  const addMember = async () => {
    if (!form.name || !form.role) return;
    await fetch("/api/admin/update", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "member", id: "new", action: "create", data: { ...form, order: members.length } }) });
    setForm({ name: "", role: "", bio: "" });
    setShowForm(false);
    onRefresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Members ({members.length})</h2>
        <button onClick={() => setShowForm(!showForm)} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white">
          {showForm ? "Cancel" : "+ Add Member"}
        </button>
      </div>

      {showForm && (
        <div className="border border-white/10 bg-white/5 p-5 mb-6 space-y-3">
          <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <input type="text" placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <textarea placeholder="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none" />
          <button onClick={addMember} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-xs font-bold text-white">Add Member</button>
        </div>
      )}

      {members.length === 0 ? <p className="text-sm text-gray-500">No members yet.</p> : (
        <Table headers={["Name", "Role", "Bio", "Order", "Actions"]}>
          {members.map((m: any) => (
            <tr key={m.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-white text-xs font-medium">{m.name}</td>
              <td className="py-2.5 px-3 text-blue-400 text-xs">{m.role}</td>
              <td className="py-2.5 px-3 text-gray-400 text-xs max-w-xs truncate">{m.bio || "-"}</td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{m.order}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("member", m.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function ProjectsTab({ projects, doAction, onRefresh }: any) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "Security", linkUrl: "", status: "LAUNCHED" });

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, order: projects.length }) });
    setForm({ title: "", description: "", category: "Security", linkUrl: "", status: "LAUNCHED" });
    setShowForm(false);
    onRefresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Projects ({projects.length})</h2>
        <button onClick={() => setShowForm(!showForm)} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white">
          {showForm ? "Cancel" : "+ Add Project"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={create} className="border border-white/10 bg-white/5 p-5 mb-6 space-y-3">
          <input type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <div className="grid grid-cols-2 gap-3">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-black border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
              <option value="Security">Security</option>
              <option value="Education">Education</option>
              <option value="AI">AI</option>
              <option value="Productivity">Productivity</option>
              <option value="Other">Other</option>
            </select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="bg-black border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500">
              <option value="LAUNCHED">Launched</option>
              <option value="IN_LAB">In Lab</option>
              <option value="DEVELOPING">Developing</option>
            </select>
          </div>
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 resize-none" />
          <input type="text" placeholder="Link URL" value={form.linkUrl} onChange={(e) => setForm({ ...form, linkUrl: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          <button type="submit" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-xs font-bold text-white">Add Project</button>
        </form>
      )}

      {projects.length === 0 ? <p className="text-sm text-gray-500">No projects yet.</p> : (
        <Table headers={["Title", "Category", "Status", "Order", "Actions"]}>
          {projects.map((p: any) => (
            <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="py-2.5 px-3 text-white text-xs font-medium">{p.title}</td>
              <td className="py-2.5 px-3"><span className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-400">{p.category}</span></td>
              <td className="py-2.5 px-3">
                <span className={`text-xs px-2 py-0.5 rounded ${p.status === "LAUNCHED" ? "bg-green-500/10 text-green-400" : p.status === "IN_LAB" ? "bg-yellow-500/10 text-yellow-400" : "bg-blue-500/10 text-blue-400"}`}>{p.status}</span>
              </td>
              <td className="py-2.5 px-3 text-gray-500 text-xs">{p.order}</td>
              <td className="py-2.5 px-3">
                <button onClick={() => doAction("project", p.id, "delete")} className="text-xs text-red-400 hover:text-red-300">Delete</button>
              </td>
            </tr>
          ))}
        </Table>
      )}
    </div>
  );
}

function ContentTab({ contents, onRefresh }: any) {
  const [form, setForm] = useState<Record<string, string>>({ ...contents });

  const save = async () => {
    await fetch("/api/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ entries: form }) });
    alert("Content updated!");
    onRefresh();
  };

  const fields = [
    { key: "hero_title", label: "Hero Title" },
    { key: "hero_subtitle", label: "Hero Subtitle" },
    { key: "hero_description", label: "Hero Description" },
    { key: "programs_title", label: "Programs Section Title" },
    { key: "programs_subtitle", label: "Programs Section Subtitle" },
    { key: "about_title", label: "About Section Title" },
    { key: "about_subtitle", label: "About Section Subtitle" },
    { key: "faq_title", label: "FAQ Section Title" },
    { key: "cta_title", label: "CTA Section Title" },
    { key: "cta_text", label: "CTA Section Text" },
    { key: "footer_tagline", label: "Footer Tagline" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">Site Content</h2>
        <button onClick={save} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-bold text-white">Save Changes</button>
      </div>
      <p className="text-xs text-gray-500 mb-6">Edit homepage text content. Leave blank to use defaults.</p>
      <div className="space-y-3 max-w-2xl">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-xs text-gray-500 block mb-1">{f.label}</label>
            <input type="text" value={form[f.key] || ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab() {
  const [pwForm, setPwForm] = useState({ current: "", new: "", confirm: "" });

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.new !== pwForm.confirm) { alert("Passwords don't match"); return; }
    const res = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "verify-password", password: pwForm.current }) });
    const d = await res.json();
    if (!d.valid) { alert("Current password is wrong"); return; }
    await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "change-password", password: pwForm.new }) });
    alert("Password changed!");
    setPwForm({ current: "", new: "", confirm: "" });
  };

  return (
    <div className="max-w-md">
      <h2 className="text-lg font-bold text-white mb-4">Admin Settings</h2>
      <div className="border border-white/10 bg-white/5 p-5">
        <h3 className="text-sm font-bold text-white mb-4">Change Password</h3>
        <form onSubmit={changePassword} className="space-y-3">
          <input type="password" placeholder="Current password" value={pwForm.current} onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <input type="password" placeholder="New password" value={pwForm.new} onChange={(e) => setPwForm({ ...pwForm, new: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <input type="password" placeholder="Confirm new password" value={pwForm.confirm} onChange={(e) => setPwForm({ ...pwForm, confirm: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" required />
          <button type="submit" className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 text-xs font-bold text-white">Change Password</button>
        </form>
      </div>
    </div>
  );
}

function Table({ headers, children }: { headers: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr className="border-b border-white/10">
            {headers.map((h) => <th key={h} className="text-left py-3 px-3 text-gray-500 font-medium uppercase tracking-wider">{h}</th>)}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
