# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **Русский**

Моя личная библиотека технологий для новых проектов. Выбор основан на реальной мультитенантной SaaS-платформе; версии — самые новые (на 31 декабря 2026 года).

| Слой | Выбор |
|---|---|
| **Компилятор TypeScript** | **`tsc-rs` 0.9.1, написан на Rust (TypeScript 7.2)** |
| Среда выполнения | Node.js 26 LTS |
| Монорепозиторий | pnpm 12 + Turborepo 2 |
| Веб | Next.js 16 + React 19 + Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Данные | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| Тесты | `node:test` + Playwright |
| Развёртывание | Docker + Dokploy (Traefik 3) |

На новых версиях повторно проверена только настройка TypeScript. Подробности на английском: [вся библиотека](../README.md) · [установка компилятора на Rust](../stack/00-typescript-rust.md)

Два варианта архитектуры (мультитенантный или один проект): [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)
