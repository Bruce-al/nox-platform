# NOX

Own the Night.

NOX is a production-ready startup MVP for South African nightlife, events, ticketing, promoters, and door scanning.

## Architecture

- `apps/mobile`: Flutter + GetX user app.
- `apps/dashboard`: Next.js + Tailwind promoter dashboard.
- `apps/scanner`: Next.js + Tailwind staff scanner.
- `apps/backend`: Node.js, Express, Prisma, PostgreSQL, JWT, Socket.IO.
- `docs/architecture`: full system architecture.

## Folder Structure

```text
nox-platform/
  apps/
    mobile/
    dashboard/
    scanner/
    backend/
      src/
        config/
        controllers/
        middleware/
        routes/
        services/
        utils/
      prisma/
      tests/
  docs/
    architecture/
  README.md
```

## Backend Setup

```bash
cd nox-platform
npm install
docker compose up -d
copy apps\backend\.env.example apps\backend\.env
npm --workspace apps/backend run prisma:generate
npm --workspace apps/backend run prisma:migrate -- --name init
npm --workspace apps/backend run prisma:seed
npm run dev:backend
```

Backend runs at `http://localhost:4000`.

## Web Apps

```bash
npm run dev:dashboard
npm run dev:scanner
```

- Dashboard: `http://localhost:3000`
- Scanner: `http://localhost:3002`

Optional environment variables:

```bash
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
```

## Flutter Mobile

```bash
cd apps/mobile
flutter pub get
flutter run --dart-define=NOX_API_URL=http://10.0.2.2:4000/api
```

Use `http://localhost:4000/api` for desktop Flutter targets and `http://10.0.2.2:4000/api` for Android emulators.

## Demo Users

Seed password for every demo account:

```text
Password123!
```

- User: `demo.user@nox.co.za`
- Promoter: `demo.promoter@nox.co.za`
- Staff: `demo.staff@nox.co.za`

Seed scanner QR:

```text
NOX-DEMO-TICKET-VALID
```

## API Documentation

All protected endpoints require:

```http
Authorization: Bearer <jwt>
```

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Register body:

```json
{ "name": "Ami", "email": "ami@example.com", "password": "Password123!", "role": "USER" }
```

### Events

- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events` promoter/admin
- `PUT /api/events/:id` promoter/admin owner
- `DELETE /api/events/:id` promoter/admin owner

Filters:

```text
/api/events?city=Johannesburg&category=Amapiano&date=2026-06-13&q=NOX
```

### Bookmarks

- `POST /api/bookmarks/:eventId`
- `DELETE /api/bookmarks/:eventId`
- `GET /api/bookmarks/me`

### Tickets

- `POST /api/tickets`
- `GET /api/tickets/me`
- `GET /api/tickets/:id`
- `POST /api/tickets/validate`

Ticket booking body:

```json
{ "eventId": "event_id" }
```

### Promoter

- `GET /api/promoter/events`
- `GET /api/promoter/events/:id/stats`
- `GET /api/promoter/dashboard`

### Scanner

- `POST /api/scanner/validate`
- `POST /api/scanner/check-in`

Scanner body:

```json
{ "qrCode": "NOX-DEMO-TICKET-VALID" }
```

## Database Schema

Prisma models:

- `User`: `id`, `name`, `email`, `passwordHash`, `role`, `createdAt`, `updatedAt`
- `Event`: `id`, `title`, `description`, `category`, `venue`, `city`, `address`, `latitude`, `longitude`, `posterUrl`, `date`, `startTime`, `endTime`, `price`, `capacity`, `promoterId`, `createdAt`, `updatedAt`
- `Ticket`: `id`, `eventId`, `userId`, `qrCode`, `status`, `checkedInAt`, `createdAt`
- `Bookmark`: `id`, `userId`, `eventId`, `createdAt`
- `CheckIn`: `id`, `ticketId`, `eventId`, `scannedBy`, `createdAt`

## Production Notes

- Replace `JWT_SECRET` with a long random secret.
- Use managed PostgreSQL and run Prisma migrations in CI/CD.
- Put dashboard and scanner behind HTTPS.
- Replace mock payment with a South Africa-friendly PSP when ready.
- Add hardware camera scanning to the scanner app for venue deployment.

