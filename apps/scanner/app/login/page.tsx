"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { staffLogin } from "../../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("demo.staff@nox.co.za");
  const [password, setPassword] = useState("Password123!");
  const [error, setError] = useState("");
  const router = useRouter();
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <form
        className="glass w-full max-w-md rounded-3xl p-8"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await staffLogin(email, password);
            router.push("/");
          } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed");
          }
        }}
      >
        <h1 className="text-4xl font-black tracking-[.2em]">NOX</h1>
        <p className="text-white/60">Scanner Login</p>
        <div className="mt-8 space-y-4">
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="text-pink-300">{error}</p>}
          <button className="btn w-full">Enter Scanner</button>
        </div>
      </form>
    </main>
  );
}

