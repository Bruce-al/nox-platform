import { prisma } from "../config/db.js";

export async function getEventStats(eventId: string) {
  const [ticketsSold, checkedIn, revenueAgg, event] = await Promise.all([
    prisma.ticket.count({ where: { eventId } }),
    prisma.ticket.count({ where: { eventId, status: "USED" } }),
    prisma.ticket.findMany({ where: { eventId }, select: { event: { select: { price: true } } } }),
    prisma.event.findUnique({ where: { id: eventId } })
  ]);

  const price = Number(event?.price ?? 0);
  return {
    eventId,
    ticketsSold,
    checkedIn,
    remaining: Math.max((event?.capacity ?? 0) - ticketsSold, 0),
    revenue: revenueAgg.length * price,
    conversionRate: event?.capacity ? Number(((ticketsSold / event.capacity) * 100).toFixed(1)) : 0
  };
}

