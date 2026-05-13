"use client";

import { useEffect, useState } from "react";
import { Shell } from "../components/Shell";
import { StatCard } from "../components/StatCard";
import { api } from "../lib/api";

export default function Overview() {
  const [data, setData] = useState<any>();
  useEffect(() => void api<any>("/promoter/dashboard").then(setData).catch(() => location.assign("/login")), []);
  return (
    <Shell>
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[.24em] text-cyan-200">Promoter HQ</p>
        <h2 className="text-4xl font-black">Overview</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Events" value={data?.totals.events ?? 0} />
        <StatCard label="Tickets Sold" value={data?.totals.ticketsSold ?? 0} />
        <StatCard label="Check-Ins" value={data?.totals.checkIns ?? 0} />
        <StatCard label="Revenue" value={`R${data?.totals.revenue ?? 0}`} />
      </div>
    </Shell>
  );
}

