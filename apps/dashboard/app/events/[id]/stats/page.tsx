"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Shell } from "../../../../components/Shell";
import { StatCard } from "../../../../components/StatCard";
import { api } from "../../../../lib/api";

export default function EventStatsPage({ params }: { params: { id: string } }) {
  const [stats, setStats] = useState<any>();
  useEffect(() => {
    api<any>(`/promoter/events/${params.id}/stats`).then((d) => setStats(d.stats));
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:4000");
    socket.emit("join:event", params.id);
    socket.on("event:stats", setStats);
    return () => socket.disconnect();
  }, [params.id]);
  return (
    <Shell>
      <h2 className="mb-6 text-4xl font-black">Live Event Stats</h2>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Sold" value={stats?.ticketsSold ?? 0} />
        <StatCard label="Checked In" value={stats?.checkedIn ?? 0} />
        <StatCard label="Remaining" value={stats?.remaining ?? 0} />
        <StatCard label="Revenue" value={`R${stats?.revenue ?? 0}`} />
      </div>
    </Shell>
  );
}

