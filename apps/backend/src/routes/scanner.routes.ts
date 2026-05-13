import { Router } from "express";
import { scannerCheckIn, scannerSchema, scannerValidate } from "../controllers/scanner.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

export const scannerRoutes = Router();

scannerRoutes.use(requireAuth, requireRole("STAFF", "ADMIN"));
scannerRoutes.post("/validate", validate(scannerSchema), scannerValidate);
scannerRoutes.post("/check-in", validate(scannerSchema), scannerCheckIn);

