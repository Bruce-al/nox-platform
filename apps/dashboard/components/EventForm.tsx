"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "../lib/api";

const empty = {
  title: "",
  description: "",
  category: "Amapiano",
  venue: "",
  city: "Johannesburg",
  address: "",
  posterUrl: "",
  date: new Date().toISOString().slice(0, 16),
  startTime: "20:00",
  endTime: "02:00",
  price: 250,
  capacity: 300
};

export function EventForm({ initial, id }: { initial?: typeof empty; id?: string }) {
  const [form, setForm] = useState(initial ?? empty);
  const router = useRouter();

  useEffect(() => {
    if (!id) return;
    api<{ event: any }>(`/events/${id}`).then(({ event }) => {
      setForm({
        title: event.title,
        description: event.description,
        category: event.category,
        venue: event.venue,
        city: event.city,
        address: event.address,
        posterUrl: event.posterUrl ?? "",
        date: new Date(event.date).toISOString().slice(0, 16),
        startTime: event.startTime,
        endTime: event.endTime,
        price: Number(event.price),
        capacity: event.capacity
      });
    });
  }, [id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const body = { ...form, price: Number(form.price), capacity: Number(form.capacity), date: new Date(form.date).toISOString() };
    await api(id ? `/events/${id}` : "/events", { method: id ? "PUT" : "POST", body: JSON.stringify(body) });
    router.push("/events");
  }

  return (
    <form onSubmit={submit} className="glass grid gap-4 rounded-2xl p-5 md:grid-cols-2">
      {["title", "category", "venue", "city", "address", "posterUrl", "startTime", "endTime"].map((key) => (
        <input key={key} className="input" placeholder={key} value={(form as any)[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      ))}
      <input className="input" type="datetime-local" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
      <input className="input" type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
      <input className="input" type="number" placeholder="Capacity" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })} />
      <textarea className="input md:col-span-2" rows={5} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      <button className="btn md:col-span-2">{id ? "Save Event" : "Create Event"}</button>
    </form>
  );
}
