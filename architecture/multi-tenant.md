# Option 1: Multi-tenant SaaS

[Türkçe](../tr/architecture/multi-tenant.md) · [Option 2: single project](single-project.md)

Many customer businesses on one platform, each with isolated data.

## Folder layout

```text
apps/
  core/api/      # auth, tenants, billing, permissions
  core/web/      # dashboard
  <vertical>/    # one service per business area (booking, commerce ...)
  site/          # marketing site
packages/
  config/ shared/ database/ crypto/ mailer/ payments/
```

## Data

- **Main database:** tenants, users, licences, domains.
- **One database per tenant:** business data.
- Two Prisma schemas (`master`, `tenant`) with separate migrations.
- LRU connection pool for tenant databases.
- A migration runner that applies changes to every tenant.

## Identity and security

- The tenant comes from the verified session or domain, never from the request body.
- Server-side permission check on every endpoint.
- Envelope encryption: a master key plus a data key per tenant.
- Cache keys and queue jobs always carry the tenant id.

## Platform features

Tenant onboarding and provisioning, subscriptions and billing, custom domains, platform admin with audited impersonation, per-tenant backup and restore.

## CI gates

Everything in [testing](../stack/06-testing-workflow.md), plus tests proving that one tenant cannot read another's data.
