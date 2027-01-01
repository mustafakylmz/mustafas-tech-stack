# Backend and data

[Türkçe](../tr/stack/03-backend-veri.md)

## API

| Package | Version | Used for |
|---|---|---|
| Fastify | 5.12.10 | HTTP server |
| @fastify/jwt | 10.2.10 | Authentication |
| @fastify/cors | 11.4.3 | CORS |
| @fastify/rate-limit | 11.3.1 | Rate limiting |
| @fastify/multipart | 10.1.10 | File uploads |
| @fastify/sensible | 6.0.8 | Error helpers |
| @fastify/swagger, swagger-ui | 9.10.0, 6.1.5 | API documentation |
| fastify-plugin | 6.0.1 | Plugin encapsulation |
| Zod | 4.6.7 | Input validation and types |
| Socket.IO | 4.8.4 | Realtime |
| undici | 8.14.1 | HTTP client |
| sanitize-html | 2.19.0 | HTML cleaning against XSS |
| tldts | 7.6.10 | Domain parsing |
| dotenv | 18.0.10 | Environment variables |

## Data

| Technology | Version | Used for |
|---|---|---|
| PostgreSQL | 19.0 | Application data (main and per-tenant databases in SaaS) |
| Prisma | 8.0.1 | ORM and migrations |
| pg | 8.23.1 | Raw SQL where needed |
| Redis | 8.12.2 | Cache, counters, queues |
| ioredis | 6.2.0 | Redis client |
| BullMQ | 6.9.11 | Background jobs |

### Prisma 8 is a rewrite

It is not a routine upgrade from 7. The schema becomes `contract.prisma`, `generate` becomes `prisma contract emit`, and the client comes from `@prisma/orm-postgres`. `@prisma/client` stops at 7.10.1. Read the [official guide](https://www.prisma.io/docs/orm/coming-from-prisma-orm-7) before starting. The source platform moved from 7 to 8 and runs it in production.

Things that bit us on PostgreSQL:

- `updateFirst` and `deleteFirst` select the row first and then write. Use `updateAndCount` or `deleteAndCount` for conditional writes such as stock counters.
- `updateFirst` returns `null` when nothing matches; Prisma 7 threw `P2025`.
- There are no `P` error codes. Check the PostgreSQL code in `sqlState` (`23505` for a unique violation).
- There is no `omit`. Hide sensitive columns in the contract instead.
- Transactions have no default timeout.
- Adopting an existing database: verify the schema strictly, then sign it (`prisma db sign`).

## Security

- JWT with server-side session revocation
- Password hashing with bcryptjs 3.0.3
- TOTP two-factor authentication
- Single sign-on with Google and Microsoft
- Envelope encryption with `node:crypto` and key rotation
- Blind index for searching encrypted fields

## Email

| Package | Version | Used for |
|---|---|---|
| nodemailer | 11.4.1 | Sending |
| smtp-server | 3.23.5 | Your own SMTP server |
| imapflow | 2.15.3 | IMAP client |
| mailparser | 3.15.17 | Message parsing |
| mailauth | 8.2.5 | SPF, DKIM, DMARC checks |
