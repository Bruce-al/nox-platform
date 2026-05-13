import { z } from "zod";
import { prisma } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { loginUser, registerUser, sanitizeUser } from "../services/auth.service.js";

export const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(["USER", "PROMOTER", "STAFF"]).optional()
  })
});

export const loginSchema = z.object({
  body: z.object({ email: z.string().email(), password: z.string().min(8) })
});

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);
  res.status(201).json(result);
});

export const login = asyncHandler(async (req, res) => {
  res.json(await loginUser(req.body));
});

export const me = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: req.user!.id } });
  res.json({ user: sanitizeUser(user) });
});

