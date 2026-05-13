import { z } from "zod";
import { prisma } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { HttpError } from "../utils/httpError.js";
import { bookTicket, getTicketQrDataUrl, validateTicket } from "../services/ticket.service.js";

export const createTicketSchema = z.object({ body: z.object({ eventId: z.string().min(1) }) });
export const validateTicketSchema = z.object({ body: z.object({ qrCode: z.string().min(8) }) });

export const createTicket = asyncHandler(async (req, res) => {
  const ticket = await bookTicket(req.user!.id, req.body.eventId);
  res.status(201).json({ ticket });
});

export const myTickets = asyncHandler(async (req, res) => {
  const tickets = await prisma.ticket.findMany({
    where: { userId: req.user!.id },
    include: { event: true },
    orderBy: { createdAt: "desc" }
  });
  res.json({ tickets });
});

export const getTicket = asyncHandler(async (req, res) => {
  const ticket = await prisma.ticket.findUnique({ where: { id: req.params.id }, include: { event: true } });
  if (!ticket || ticket.userId !== req.user!.id) throw new HttpError(404, "Ticket not found");
  res.json({ ticket: { ...ticket, qrImage: await getTicketQrDataUrl(ticket.qrCode) } });
});

export const validate = asyncHandler(async (req, res) => {
  res.json(await validateTicket(req.body.qrCode));
});

