# Option 2: Single project (no tenants)

[Türkçe](../tr/architecture/tek-proje.md) · [Option 1: multi-tenant SaaS](multi-tenant.md)

One organization or one product. Same technologies, far fewer moving parts.

## Folder layout

```text
apps/
  api/           # one Fastify API, organized by feature
  web/           # one Next.js app
packages/
  config/ shared/ database/
```

Add another package or service only when something real needs it.

## Data

- One PostgreSQL database, one Prisma schema, one migration history.
- One connection pool.
- No `tenantId` columns.

## Identity and security

- JWT sessions with server-side revocation.
- Server-side permission check on every endpoint; roles such as admin and user.
- Encrypt sensitive fields with a single application key kept outside the code.
- Input validation with Zod and rate limiting, exactly as in the SaaS option.

## Leave out

Database per tenant, tenant provisioning, per-tenant keys, custom domain routing, platform admin, subscription billing for businesses, one service per business area.

Redis and BullMQ come in only when there is background work or a shared cache to run.

## CI gates

Build, schema versus migration drift, tests, authorization audit, smoke test.
