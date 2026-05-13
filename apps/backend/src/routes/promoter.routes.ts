import { Router } from "express";
import { promoterDashboard, promoterEvents, promoterEventStats } from "../controllers/promoter.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const promoterRoutes = Router();

promoterRoutes.use(requireAuth, requireRole("PROMOTER", "ADMIN"));
promoterRoutes.get("/events", promoterEvents);
promoterRoutes.get("/events/:id/stats", promoterEventStats);
promoterRoutes.get("/dashboard", promoterDashboard);

