import { Router } from "express";
import { addBookmark, myBookmarks, removeBookmark } from "../controllers/bookmarks.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const bookmarkRoutes = Router();

bookmarkRoutes.post("/:eventId", requireAuth, requireRole("USER"), addBookmark);
bookmarkRoutes.delete("/:eventId", requireAuth, requireRole("USER"), removeBookmark);
bookmarkRoutes.get("/me", requireAuth, requireRole("USER"), myBookmarks);

