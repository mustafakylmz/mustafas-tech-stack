# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **Español**

Mi biblioteca personal de tecnologías para empezar proyectos nuevos. Las elecciones vienen de una plataforma SaaS multiinquilino real; las versiones son las más recientes (a 31 de diciembre de 2026).

| Capa | Elección |
|---|---|
| **Compilador de TypeScript** | **`tsc-rs` 0.9.1, escrito en Rust (TypeScript 7.2)** |
| Entorno de ejecución | Node.js 26 LTS |
| Monorepo | pnpm 12 + Turborepo 2 |
| Web | Next.js 16 + React 19 + Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Datos | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| Pruebas | `node:test` + Playwright |
| Despliegue | Docker + Dokploy (Traefik 3) |

Solo la configuración de TypeScript se volvió a probar con las últimas versiones. Los detalles están en inglés: [biblioteca completa](../README.md) · [instalar el compilador en Rust](../stack/00-typescript-rust.md)

Dos opciones de arquitectura (multiinquilino o proyecto único): [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)
