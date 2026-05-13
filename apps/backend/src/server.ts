import { createServer } from "node:http";
import { prisma } from "./config/db.js";
import { env } from "./config/env.js";
import { initSocket } from "./config/socket.js";
import { createApp } from "./app.js";

const app = createApp();
const server = createServer(app);
initSocket(server);

server.listen(env.PORT, () => {
  console.log(`NOX API listening on http://localhost:${env.PORT}`);
});

async function shutdown() {
  await prisma.$disconnect();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

