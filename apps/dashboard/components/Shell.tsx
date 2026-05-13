"use client";

import Link from "next/link";
import { BarChart3, CalendarDays, Gauge, LogOut, TicketCheck, Users } from "lucide-react";
import { useRouter } from "next/navigation";

const nav = [
  { href: "/", label: "Overview", icon: Gauge },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/ticket-sales", label: "Ticket Sales", icon: TicketCheck },
  { href: "/check-ins", label: "Check-Ins", icon: Users },
  { href: "/events/create", label: "Create Event", icon: BarChart3 }
];

export function Shell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  return (
    <main className="min-h-screen px-4 py-5 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-[250px_1fr]">
        <aside className="glass rounded-2xl p-5">
          <div className="mb-8">
            <h1 className="text-3xl font-black tracking-[.18em]">NOX</h1>
            <p className="text-sm text-white/58">Own the Night.</p>
          </div>
          <nav className="space-y-2">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/76 hover:bg-white/10">
                <item.icon size={18} /> {item.label}
              </Link>
            ))}
          </nav>
          <button
            className="mt-8 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/60 hover:text-white"
            onClick={() => {
              localStorage.removeItem("nox_token");
              router.push("/login");
            }}
          >
            <LogOut size={18} /> Logout
          </button>
        </aside>
        <section>{children}</section>
      </div>
    </main>
  );
}

