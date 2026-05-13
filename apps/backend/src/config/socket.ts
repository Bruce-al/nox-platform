import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { corsOrigins } from "./env.js";

let io: Server | null = null;

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: { origin: corsOrigins, credentials: true }
  });

  io.on("connection", (socket) => {
    socket.on("join:event", (eventId: string) => socket.join(`event:${eventId}`));
    socket.on("leave:event", (eventId: string) => socket.leave(`event:${eventId}`));
  });

  return io;
}

export function emitEventStats(eventId: string, payload: unknown) {
  io?.to(`event:${eventId}`).emit("event:stats", payload);
}

