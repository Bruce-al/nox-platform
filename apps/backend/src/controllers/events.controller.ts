import { z } from "zod";
import { prisma } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { HttpError } from "../utils/httpError.js";

export const eventSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string().min(10),
    category: z.string().min(2),
    venue: z.string().min(2),
    city: z.string().min(2),
    address: z.string().min(2),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    posterUrl: z.string().url().optional().or(z.literal("")),
    date: z.string().datetime(),
    startTime: z.string().min(3),
    endTime: z.string().min(3),
    price: z.number().nonnegative(),
    capacity: z.number().int().positive()
  })
});

export const listEvents = asyncHandler(async (req, res) => {
  const { city, category, date, q } = req.query;
  const events = await prisma.event.findMany({
    where: {
      city: city ? { equals: String(city), mode: "insensitive" } : undefined,
      category: category ? { equals: String(category), mode: "insensitive" } : undefined,
      date: date
        ? { gte: new Date(`${date}T00:00:00.000Z`), lte: new Date(`${date}T23:59:59.999Z`) }
        : undefined,
      OR: q
        ? [
            { title: { contains: String(q), mode: "insensitive" } },
            { venue: { contains: String(q), mode: "insensitive" } }
          ]
        : undefined
    },
    include: { promoter: { select: { id: true, name: true } }, _count: { select: { tickets: true } } },
    orderBy: { date: "asc" }
  });
  res.json({ events });
});

export const getEvent = asyncHandler(async (req, res) => {
  const event = await prisma.event.findUnique({
    where: { id: req.params.id },
    include: { promoter: { select: { id: true, name: true } }, _count: { select: { tickets: true, bookmarks: true } } }
  });
  if (!event) throw new HttpError(404, "Event not found");
  res.json({ event });
});

export const createEvent = asyncHandler(async (req, res) => {
  const event = await prisma.event.create({
    data: { ...req.body, posterUrl: req.body.posterUrl || null, date: new Date(req.body.date), promoterId: req.user!.id }
  });
  res.status(201).json({ event });
});

export const updateEvent = asyncHandler(async (req, res) => {
  await assertEventOwner(req.params.id, req.user!.id);
  const event = await prisma.event.update({
    where: { id: req.params.id },
    data: { ...req.body, posterUrl: req.body.posterUrl || null, date: new Date(req.body.date) }
  });
  res.json({ event });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  await assertEventOwner(req.params.id, req.user!.id);
  await prisma.event.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

async function assertEventOwner(eventId: string, userId: string) {
  const event = await prisma.event.findUnique({ where: { id: eventId } });
  if (!event) throw new HttpError(404, "Event not found");
  if (event.promoterId !== userId) throw new HttpError(403, "You do not own this event");
}

