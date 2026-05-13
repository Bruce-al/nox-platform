import QRCode from "qrcode";
import { prisma } from "../config/db.js";
import { emitEventStats } from "../config/socket.js";
import { getEventStats } from "./analytics.service.js";
import { mockCharge } from "./payment.service.js";
import { createTicketCode } from "../utils/ticketCode.js";
import { HttpError } from "../utils/httpError.js";

export async function bookTicket(userId: string, eventId: string) {
  return prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({ where: { id: eventId } });
    if (!event) throw new HttpError(404, "Event not found");

    const sold = await tx.ticket.count({ where: { eventId, status: { not: "CANCELLED" } } });
    if (sold >= event.capacity) throw new HttpError(409, "Event is sold out");

    const payment = await mockCharge({ amount: Number(event.price), reference: event.id, userId });
    if (payment.status !== "PAID") throw new HttpError(402, "Payment failed");

    const ticket = await tx.ticket.create({
      data: { eventId, userId, qrCode: createTicketCode() },
      include: { event: true }
    });

    return ticket;
  });
}

export async function validateTicket(qrCode: string) {
  const ticket = await prisma.ticket.findUnique({ where: { qrCode }, include: { event: true, user: true } });
  if (!ticket) return { status: "INVALID", message: "Ticket not found" };
  if (ticket.status === "CANCELLED") return { status: "INVALID", message: "Ticket cancelled", ticket };
  if (ticket.status === "USED") return { status: "ALREADY_USED", message: "Ticket already used", ticket };
  return { status: "VALID", message: "Ticket is valid", ticket };
}

export async function checkInTicket(input: { qrCode: string; scannedBy: string }) {
  const result = await validateTicket(input.qrCode);
  if (result.status !== "VALID" || !result.ticket) return result;

  const ticket = await prisma.$transaction(async (tx) => {
    const claimed = await tx.ticket.updateMany({
      where: { id: result.ticket!.id, status: "ACTIVE" },
      data: { status: "USED", checkedInAt: new Date() }
    });

    if (claimed.count === 0) {
      throw new HttpError(409, "Ticket has already been used");
    }

    await tx.checkIn.create({
      data: { ticketId: result.ticket!.id, eventId: result.ticket!.eventId, scannedBy: input.scannedBy }
    });

    return tx.ticket.findUniqueOrThrow({
      where: { id: result.ticket!.id },
      include: { event: true, user: true }
    });
  });

  emitEventStats(ticket.eventId, await getEventStats(ticket.eventId));
  return { status: "CHECKED_IN", message: "Ticket checked in", ticket };
}

export async function getTicketQrDataUrl(qrCode: string) {
  return QRCode.toDataURL(qrCode, { margin: 2, width: 300 });
}
