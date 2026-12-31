# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **Italiano**

La mia libreria tecnologica personale per avviare nuovi progetti. Le scelte vengono da una vera piattaforma SaaS multi-tenant; le versioni sono le più recenti (al 31 dicembre 2026).

| Livello | Scelta |
|---|---|
| **Compilatore TypeScript** | **`tsc-rs` 0.9.1, scritto in Rust (TypeScript 7.2)** |
| Runtime | Node.js 26 LTS |
| Monorepo | pnpm 12 + Turborepo 2 |
| Web | Next.js 16 + React 19 + Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Dati | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| Test | `node:test` + Playwright |
| Distribuzione | Docker + Dokploy (Traefik 3) |

Solo la configurazione TypeScript è stata riprovata con le ultime versioni. I dettagli sono in inglese: [libreria completa](../README.md) · [installare il compilatore Rust](../stack/00-typescript-rust.md)

Due opzioni di architettura (multi-tenant o progetto singolo): [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)
