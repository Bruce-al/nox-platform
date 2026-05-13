import { prisma } from "../config/db.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const addBookmark = asyncHandler(async (req, res) => {
  const bookmark = await prisma.bookmark.upsert({
    where: { userId_eventId: { userId: req.user!.id, eventId: req.params.eventId } },
    update: {},
    create: { userId: req.user!.id, eventId: req.params.eventId },
    include: { event: true }
  });
  res.status(201).json({ bookmark });
});

export const removeBookmark = asyncHandler(async (req, res) => {
  await prisma.bookmark.deleteMany({ where: { userId: req.user!.id, eventId: req.params.eventId } });
  res.status(204).send();
});

export const myBookmarks = asyncHandler(async (req, res) => {
  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: req.user!.id },
    include: { event: true },
    orderBy: { createdAt: "desc" }
  });
  res.json({ bookmarks });
});

