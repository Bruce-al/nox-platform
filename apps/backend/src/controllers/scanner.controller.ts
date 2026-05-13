import { z } from "zod";
import { asyncHandler } from "../utils/asyncHandler.js";
import { checkInTicket, validateTicket } from "../services/ticket.service.js";

export const scannerSchema = z.object({ body: z.object({ qrCode: z.string().min(8) }) });

export const scannerValidate = asyncHandler(async (req, res) => {
  res.json(await validateTicket(req.body.qrCode));
});

export const scannerCheckIn = asyncHandler(async (req, res) => {
  res.json(await checkInTicket({ qrCode: req.body.qrCode, scannedBy: req.user!.id }));
});

