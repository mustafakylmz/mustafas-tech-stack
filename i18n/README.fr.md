# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **Français**

Ma bibliothèque technologique personnelle pour démarrer de nouveaux projets. Les choix viennent d'une vraie plateforme SaaS multi-locataire ; les versions sont les plus récentes (au 31 décembre 2026).

| Couche | Choix |
|---|---|
| **Compilateur TypeScript** | **`tsc-rs` 0.9.1, écrit en Rust (TypeScript 7.2)** |
| Environnement d'exécution | Node.js 26 LTS |
| Monorepo | pnpm 12 + Turborepo 2 |
| Web | Next.js 16 + React 19 + Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Données | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| Tests | `node:test` + Playwright |
| Déploiement | Docker + Dokploy (Traefik 3) |

Seule la configuration TypeScript a été retestée avec les dernières versions. Les détails sont en anglais : [bibliothèque complète](../README.md) · [installer le compilateur Rust](../stack/00-typescript-rust.md)

Deux options d'architecture (multi-locataire ou projet unique) : [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)
