# BookVault API

REST API for BookVault, a library management platform. Built with NestJS, Prisma, and SQLite, following a phased roadmap that prioritizes a complete, well-tested backend before any frontend work begins.

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Static typing across the codebase |
| NestJS | Application framework |
| Prisma ORM | Database modeling, migrations, typed queries |
| SQLite | Relational database (local file) |
| JWT + Passport | Stateless authentication |
| Bcrypt | Password hashing |
| Zod | Request validation and type inference |
| Swagger / OpenAPI | Auto-generated API documentation |
| Pino | Structured logging |
| Vitest | Testing |
| GitHub Actions | CI (lint, test, build on every push) |

## Getting Started

### Prerequisites
- Node.js 20 LTS or higher

### Installation
```bash
git clone https://github.com/BookVault/bookvault-api.git
cd bookvault-api
npm install
```

### Environment variables
Copy `.env.example` to `.env` and fill in the values:
```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | SQLite connection string (e.g. `file:./dev.db`) |
| `JWT_SECRET` | Secret used to sign JWTs — use a long random string |

### Database setup
```bash
npx prisma migrate dev
npx prisma generate
```

### Running the app
```bash
npm run start:dev
```
The API runs on `http://localhost:3000` and interactive docs are available at `http://localhost:3000/docs`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run start:dev` | Runs the app in watch mode |
| `npm run build` | Compiles the project |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the test suite (Vitest) |
| `npx prisma migrate dev` | Applies pending migrations locally |
| `npx prisma studio` | Opens a GUI to browse the database |

## Project Structure
```
src/
  common/          # Shared infrastructure: Prisma module, filters, pipes, logger
  modules/
    auth/          # Authentication (register, login, guards, JWT strategy)
    users/         # User profile management
    books/         # Book catalog
    authors/
    publishers/
    categories/
    loans/         # Loan lifecycle (request, return, business rules)
  health/          # Health check endpoint
prisma/
  schema.prisma    # Database schema
  migrations/      # Versioned migration history
```

## API Documentation
Full endpoint documentation (request/response schemas, auth requirements) is available via Swagger UI at `/docs` once the server is running.

## Testing
```bash
npm test
```
Business rules (unique ISBN/email, loan duplication checks, availability checks, etc.) are covered by unit and integration tests. New features should include corresponding tests before merging.

## Roadmap / Status
Development follows a phased plan:
- ✅ / 🚧 **Phase 1 (MVP):** project setup, authentication, catalog CRUD, loan lifecycle
- ⏳ **Phase 2:** search & filters, favorites, reviews, dashboard stats, notifications
- ⏳ **Phase 3:** advanced admin, external integrations (Google Books/Open Library), reporting

## Contributing
See `PULL_REQUEST_TEMPLATE.md` for the PR checklist. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`).

## License
MIT
