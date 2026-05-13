"use client";

import { useState } from "react";
import { CheckCircle2, ScanLine, XCircle } from "lucide-react";
import { api } from "../lib/api";

export default function ScannerPage() {
  const [qrCode, setQrCode] = useState("NOX-DEMO-TICKET-VALID");
  const [result, setResult] = useState<any>();
  const [error, setError] = useState("");

  async function checkIn() {
    setError("");
    try {
      setResult(await api("/scanner/check-in", { method: "POST", body: JSON.stringify({ qrCode }) }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scan failed");
    }
  }

  const ok = result?.status === "CHECKED_IN" || result?.status === "VALID";
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-[.18em]">NOX</h1>
          <p className="text-white/58">Door Scanner</p>
        </div>
        <ScanLine className="text-cyan-300" size={36} />
      </header>
      <section className="glass rounded-3xl p-6">
        <label className="text-sm uppercase tracking-[.22em] text-white/50">Ticket QR Code</label>
        <input className="input mt-3 text-lg" value={qrCode} onChange={(e) => setQrCode(e.target.value)} />
        <button className="btn mt-4 w-full" onClick={checkIn}>Validate & Check In</button>
      </section>
      {(result || error) && (
        <section className={`mt-5 rounded-3xl border p-6 ${ok ? "border-emerald-400/40 bg-emerald-400/10" : "border-pink-400/40 bg-pink-400/10"}`}>
          <div className="flex items-center gap-3">
            {ok ? <CheckCircle2 className="text-emerald-300" /> : <XCircle className="text-pink-300" />}
            <h2 className="text-2xl font-black">{result?.status ?? "ERROR"}</h2>
          </div>
          <p className="mt-2 text-white/70">{error || result?.message}</p>
          {result?.ticket && <p className="mt-4 text-sm text-white/55">{result.ticket.event.title} · {result.ticket.user.name}</p>}
        </section>
      )}
    </main>
  );
}

