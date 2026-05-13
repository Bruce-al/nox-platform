import { Router } from "express";
import { createTicket, createTicketSchema, getTicket, myTickets, validate, validateTicketSchema } from "../controllers/tickets.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate as validateBody } from "../middleware/validate.js";

export const ticketRoutes = Router();

ticketRoutes.post("/", requireAuth, requireRole("USER"), validateBody(createTicketSchema), createTicket);
ticketRoutes.get("/me", requireAuth, requireRole("USER"), myTickets);
ticketRoutes.get("/:id", requireAuth, requireRole("USER"), getTicket);
ticketRoutes.post("/validate", requireAuth, validateBody(validateTicketSchema), validate);

