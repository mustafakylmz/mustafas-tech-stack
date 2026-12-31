# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **Nederlands**

Mijn persoonlijke technologiebibliotheek voor nieuwe projecten. De keuzes komen uit een echt multi-tenant SaaS-platform; de versies zijn de nieuwste (op 31 december 2026).

| Laag | Keuze |
|---|---|
| **TypeScript-compiler** | **`tsc-rs` 0.9.1, geschreven in Rust (TypeScript 7.2)** |
| Runtime | Node.js 26 LTS |
| Monorepo | pnpm 12 + Turborepo 2 |
| Web | Next.js 16 + React 19 + Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Data | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| Testen | `node:test` + Playwright |
| Uitrol | Docker + Dokploy (Traefik 3) |

Alleen de TypeScript-installatie is opnieuw getest met de nieuwste versies. De details staan in het Engels: [volledige bibliotheek](../README.md) · [de Rust-compiler installeren](../stack/00-typescript-rust.md)

Twee architectuuropties (multi-tenant of enkel project): [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)
