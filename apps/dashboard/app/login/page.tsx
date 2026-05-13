"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("demo.promoter@nox.co.za");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-2xl p-8 shadow-glow">
        <h1 className="text-4xl font-black tracking-[.2em]">NOX</h1>
        <p className="mt-1 text-white/58">Promoter Dashboard</p>
        <div className="mt-8 space-y-4">
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="text-sm text-pink-300">{error}</p>}
          <button className="btn w-full">Login</button>
        </div>
      </form>
    </main>
  );
}

