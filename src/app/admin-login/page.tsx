"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify-password", password }),
      });
      const data = await res.json();
      if (data.valid) {
        sessionStorage.setItem("itc_admin", "true");
        router.push("/admin");
      } else {
        setError("Invalid password");
      }
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
      <div className="w-full max-w-sm mx-auto px-6">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">ITC</div>
          </Link>
          <h1 className="text-xl font-bold text-white">Admin Login</h1>
          <p className="text-xs text-gray-500 mt-2">Enter password to continue</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500" autoFocus />
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <button type="submit" disabled={loading} className="clip-angled bg-gradient-to-r from-blue-600 to-purple-600 w-full py-3 text-sm font-bold text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all disabled:opacity-50">
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
