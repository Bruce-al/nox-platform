# NOX Architecture

NOX is a three-surface nightlife platform for South Africa: a Flutter user app, a Next.js promoter dashboard, a Next.js scanner app, and a Node.js API backed by PostgreSQL.

## System Components

- Mobile app: Flutter + GetX for user registration, event discovery, bookmarks, mock ticket purchase, ticket wallet, and QR ticket display.
- Dashboard: Next.js + Tailwind CSS for promoter login, event CRUD, ticket sales, live check-in counts, and event analytics.
- Scanner: Next.js + Tailwind CSS for staff login, ticket validation, check-in, duplicate rejection, and visible scan status.
- Backend API: Express, Prisma, JWT auth, role middleware, validation, QR code generation, mock payments, and Socket.IO.
- Database: PostgreSQL with Prisma models for users, events, tickets, bookmarks, and check-ins.
- Realtime: Socket.IO broadcasts `event:stats` to promoter dashboards subscribed to an event room.

## Authentication Flow

1. A client calls `POST /api/auth/register` or `POST /api/auth/login`.
2. The backend hashes passwords with bcrypt and signs JWTs with `JWT_SECRET`.
3. Clients store the token locally and send `Authorization: Bearer <token>`.
4. `requireAuth` loads the current user from PostgreSQL.
5. `requireRole` protects promoter, staff, and user-only routes.

## Ticket Booking Flow

1. User selects an event in the mobile app.
2. Mobile calls `POST /api/tickets` with `eventId`.
3. Backend checks event capacity inside a Prisma transaction.
4. Mock payment service returns a paid authorization.
5. Backend creates an ACTIVE ticket with a unique `NOX-...` QR code.
6. The mobile ticket wallet displays the ticket and renders the QR.

## Ticket Validation Flow

1. Staff logs into the scanner app with a STAFF account.
2. Scanner submits QR text to `POST /api/scanner/check-in`.
3. Backend returns:
   - `INVALID` when no ticket or cancelled ticket exists.
   - `ALREADY_USED` when status is USED.
   - `CHECKED_IN` when the ticket is valid and has just been marked used.
4. Check-in creates a `CheckIn` row, stamps `Ticket.checkedInAt`, and updates status to USED.
5. Socket.IO emits fresh stats to subscribed dashboard clients.

## Promoter Analytics Flow

1. Promoters call `GET /api/promoter/dashboard` for aggregate totals.
2. Event-level dashboards call `GET /api/promoter/events/:id/stats`.
3. The stats service calculates sold tickets, check-ins, remaining capacity, revenue, and conversion rate.
4. Dashboard clients join `event:<eventId>` via Socket.IO and receive realtime `event:stats` updates after door scans.

## Deployment Shape

- Backend: container-friendly Node service with environment variables and Prisma migrations.
- PostgreSQL: managed Postgres or the included local Docker Compose service.
- Dashboard and Scanner: deploy as separate Next.js apps with `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SOCKET_URL`.
- Mobile: build Flutter binaries with `--dart-define=NOX_API_URL=https://api.example.com/api`.

