import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 12);

  const [user, promoter, staff] = await Promise.all([
    upsertUser("demo.user@nox.co.za", "Lerato Mokoena", "USER", passwordHash),
    upsertUser("demo.promoter@nox.co.za", "NOX Presents", "PROMOTER", passwordHash),
    upsertUser("demo.staff@nox.co.za", "Entry Staff", "STAFF", passwordHash)
  ]);

  await prisma.event.deleteMany({ where: { promoterId: promoter.id } });

  const events = await Promise.all([
    prisma.event.create({
      data: {
        title: "NOX After Dark",
        description: "A premium late-night house and amapiano experience in the heart of Sandton.",
        category: "Amapiano",
        venue: "The Haze Rooftop",
        city: "Johannesburg",
        address: "128 Rivonia Road, Sandton",
        latitude: -26.1076,
        longitude: 28.0567,
        posterUrl: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4",
        date: new Date("2026-06-13T20:00:00.000Z"),
        startTime: "20:00",
        endTime: "02:00",
        price: 250,
        capacity: 500,
        promoterId: promoter.id
      }
    }),
    prisma.event.create({
      data: {
        title: "Cape Lights",
        description: "Deep house, ocean air, and a curated summer crowd at a premium Cape Town venue.",
        category: "House",
        venue: "Signal Club",
        city: "Cape Town",
        address: "45 Bree Street, Cape Town",
        latitude: -33.918,
        longitude: 18.417,
        posterUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819",
        date: new Date("2026-07-04T19:30:00.000Z"),
        startTime: "19:30",
        endTime: "01:00",
        price: 320,
        capacity: 350,
        promoterId: promoter.id
      }
    })
  ]);

  const ticket = await prisma.ticket.create({
    data: {
      eventId: events[0].id,
      userId: user.id,
      qrCode: "NOX-DEMO-TICKET-VALID"
    }
  });

  await prisma.bookmark.upsert({
    where: { userId_eventId: { userId: user.id, eventId: events[1].id } },
    update: {},
    create: { userId: user.id, eventId: events[1].id }
  });

  console.log({ users: { user: user.email, promoter: promoter.email, staff: staff.email }, password: "Password123!", ticket: ticket.qrCode });
}

function upsertUser(email: string, name: string, role: Role, passwordHash: string) {
  return prisma.user.upsert({
    where: { email },
    update: { name, role, passwordHash },
    create: { email, name, role, passwordHash }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());

