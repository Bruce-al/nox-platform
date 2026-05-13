import { prisma } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getEventStats } from "../services/analytics.service.js";
import { HttpError } from "../utils/httpError.js";

export const promoterEvents = asyncHandler(async (req, res) => {
  const events = await prisma.event.findMany({
    where: { promoterId: req.user!.id },
    include: { _count: { select: { tickets: true, checkIns: true } } },
    orderBy: { date: "asc" }
  });
  res.json({ events });
});

export const promoterEventStats = asyncHandler(async (req, res) => {
  const event = await prisma.event.findUnique({ where: { id: req.params.id } });
  if (!event) throw new HttpError(404, "Event not found");
  if (req.user!.role !== "ADMIN" && event.promoterId !== req.user!.id) {
    throw new HttpError(403, "You do not own this event");
  }
  res.json({ stats: await getEventStats(req.params.id) });
});

export const promoterDashboard = asyncHandler(async (req, res) => {
  const events = await prisma.event.findMany({
    where: { promoterId: req.user!.id },
    include: { tickets: true, checkIns: true }
  });
  const totals = events.reduce(
    (acc, event) => {
      acc.events += 1;
      acc.ticketsSold += event.tickets.length;
      acc.checkIns += event.checkIns.length;
      acc.revenue += event.tickets.length * Number(event.price);
      return acc;
    },
    { events: 0, ticketsSold: 0, checkIns: 0, revenue: 0 }
  );
  res.json({ totals, events });
});
