import { Router } from "express";
import { createEvent, deleteEvent, eventSchema, getEvent, listEvents, updateEvent } from "../controllers/events.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const eventRoutes = Router();

eventRoutes.get("/", listEvents);
eventRoutes.get("/:id", getEvent);
eventRoutes.post("/", requireAuth, requireRole("PROMOTER", "ADMIN"), validate(eventSchema), createEvent);
eventRoutes.put("/:id", requireAuth, requireRole("PROMOTER", "ADMIN"), validate(eventSchema), updateEvent);
eventRoutes.delete("/:id", requireAuth, requireRole("PROMOTER", "ADMIN"), deleteEvent);

