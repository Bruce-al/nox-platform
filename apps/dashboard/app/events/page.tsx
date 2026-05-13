"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Shell } from "../../components/Shell";
import { api } from "../../lib/api";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const load = () => api<{ events: any[] }>("/promoter/events").then((d) => setEvents(d.events));
  useEffect(() => void load(), []);
  return (
    <Shell>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-4xl font-black">Events</h2>
        <Link className="btn" href="/events/create">Create</Link>
      </div>
      <div className="grid gap-4">
        {events.map((event) => (
          <article key={event.id} className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{event.title}</h3>
                <p className="text-white/58">{event.venue} · {event.city} · {new Date(event.date).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-3 text-sm">
                <Link href={`/events/${event.id}/stats`} className="rounded-xl bg-white/10 px-4 py-2">Stats</Link>
                <Link href={`/events/${event.id}/edit`} className="rounded-xl bg-white/10 px-4 py-2">Edit</Link>
                <button
                  className="rounded-xl bg-pink-500/20 px-4 py-2 text-pink-100"
                  onClick={async () => {
                    await api(`/events/${event.id}`, { method: "DELETE" });
                    await load();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Shell>
  );
}
