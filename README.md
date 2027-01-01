# Mustafa's Tech Stack

**English** · [Türkçe](tr/README.md) · [Deutsch](i18n/README.de.md) · [Français](i18n/README.fr.md) · [Español](i18n/README.es.md) · [Italiano](i18n/README.it.md) · [Nederlands](i18n/README.nl.md) · [Русский](i18n/README.ru.md) · [العربية](i18n/README.ar.md)

My personal technology library for starting new projects. The choices come from a real multi-tenant SaaS platform, pinned here to the latest versions.

## Two architecture options

| Option | When |
|---|---|
| [1. Multi-tenant SaaS](architecture/multi-tenant.md) | Many customer businesses, isolated data |
| [2. Single project](architecture/single-project.md) | One organization or product, no tenants |

**Using an AI agent?** Give it this prompt. It will ask which option you want before doing anything:

```text
Read AGENTS.md in https://github.com/mustafakylmz/mustafas-tech-stack and start a new project with it.
```

## Default choices

| Layer | Choice |
|---|---|
| Language | TypeScript (strict), ES Modules |
| **TypeScript compiler** | **`tsc-rs` 0.9.1, written in Rust (TypeScript 7.2)** |
| Runtime | Node.js 26 LTS |
| Monorepo | pnpm 12 workspaces + Turborepo 2 |
| Web | Next.js 16 + React 19 |
| Styling | Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Database | PostgreSQL 19 + Prisma 8 |
| Cache and queues | Redis 8 + BullMQ 6 |
| Realtime | Socket.IO 4 |
| Testing | `node:test` + Playwright |
| Deployment | Docker + Dokploy (Traefik 3) |

## Highlight: a TypeScript compiler written in Rust

New projects use [tsc-rs](https://github.com/pingdotgg/ts-rust) instead of the official `typescript` package. Setup, required fixes and risks: **[TypeScript: the Rust compiler](stack/00-typescript-rust.md)**. Ready-to-copy files are in [templates/](templates).

## Library

0. [**TypeScript: the Rust compiler (tsc-rs)**](stack/00-typescript-rust.md)
1. [Foundation: runtime, monorepo, tooling](stack/01-foundation.md)
2. [Frontend](stack/02-frontend.md)
3. [Backend and data](stack/03-backend-data.md)
4. [Integrations](stack/04-integrations.md)
5. [Infrastructure and deployment](stack/05-infrastructure.md)
6. [Testing and workflow](stack/06-testing-workflow.md)
7. [Architecture patterns](stack/07-architecture.md)

## Starting a new project

First pick an option above; it decides the folder layout and data model.

1. Install Node.js 26 and pnpm 12.
2. Set up a pnpm workspace with Turborepo: `apps/*`, `packages/*`.
3. Copy [templates/](templates) to the repository root and install `tsc-rs`.
4. Create a shared `tsconfig` package with `strict` enabled.
5. Put types and Zod schemas in `packages/shared`.
6. Keep the database schema and migrations in `packages/database`.
7. Build the API with Fastify; add `/health` and `/ready` from day one.
8. Build the UI with Next.js and Tailwind.
9. Run PostgreSQL and Redis with Docker Compose.
10. Write `.env.example`; never commit the real `.env`.
11. Add build, test and smoke-test steps to CI.
12. Record architecture decisions as ADRs from the start.

## About the versions

Versions are the latest releases as of **31 December 2026**.

- **Re-tested on the latest versions:** the TypeScript setup (Node 26.15.1, pnpm 12.31.0, tsc-rs, Next.js 16, ESLint 10) on an empty project.
- **In production on the source platform (since 1 January 2027):** Node 26, pnpm 12, PostgreSQL 19, Redis 8 and Prisma 8.
- **Not checked one by one:** the exact patch version of every other entry.

Add new entries with [TEMPLATE.md](TEMPLATE.md).
