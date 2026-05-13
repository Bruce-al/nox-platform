import { Router } from "express";
import { authRoutes } from "./auth.routes.js";
import { bookmarkRoutes } from "./bookmarks.routes.js";
import { eventRoutes } from "./events.routes.js";
import { promoterRoutes } from "./promoter.routes.js";
import { scannerRoutes } from "./scanner.routes.js";
import { ticketRoutes } from "./tickets.routes.js";

export const apiRoutes = Router();

apiRoutes.get("/health", (_req, res) => res.json({ status: "ok", name: "NOX API" }));
apiRoutes.use("/auth", authRoutes);
apiRoutes.use("/events", eventRoutes);
apiRoutes.use("/bookmarks", bookmarkRoutes);
apiRoutes.use("/tickets", ticketRoutes);
apiRoutes.use("/promoter", promoterRoutes);
apiRoutes.use("/scanner", scannerRoutes);

