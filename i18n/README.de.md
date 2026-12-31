# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **Deutsch**

Meine persönliche Technologiebibliothek für neue Projekte. Die Auswahl stammt aus einer echten mandantenfähigen SaaS-Plattform; die Versionen sind die neuesten (Stand 31. Dezember 2026).

| Ebene | Wahl |
|---|---|
| **TypeScript-Compiler** | **`tsc-rs` 0.9.1, in Rust geschrieben (TypeScript 7.2)** |
| Laufzeit | Node.js 26 LTS |
| Monorepo | pnpm 12 + Turborepo 2 |
| Web | Next.js 16 + React 19 + Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Daten | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| Tests | `node:test` + Playwright |
| Deployment | Docker + Dokploy (Traefik 3) |

Neu getestet mit den neuesten Versionen wurde nur das TypeScript-Setup. Die Einzelheiten stehen auf Englisch: [vollständige Bibliothek](../README.md) · [Rust-Compiler einrichten](../stack/00-typescript-rust.md)

Zwei Architekturoptionen (mandantenfähig oder Einzelprojekt): [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)
