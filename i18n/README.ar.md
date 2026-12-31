<div dir="rtl">

# Mustafa's Tech Stack

[English](../README.md) · [Türkçe](../tr/README.md) · **العربية**

مكتبتي التقنية الشخصية لبدء المشاريع الجديدة. الخيارات مأخوذة من منصة SaaS حقيقية متعددة المستأجرين، والإصدارات هي الأحدث (حتى 31 ديسمبر 2026).

| الطبقة | الاختيار |
|---|---|
| **مترجم TypeScript** | **‏`tsc-rs` 0.9.1 المكتوب بلغة Rust ‏(TypeScript 7.2)** |
| بيئة التشغيل | Node.js 26 LTS |
| المستودع الموحد | pnpm 12 + Turborepo 2 |
| الويب | Next.js 16 + React 19 + Tailwind CSS 4 |
| الواجهة البرمجية | Fastify 5 + Zod 4 |
| البيانات | PostgreSQL 19 + Prisma 8, Redis 8 + BullMQ 6 |
| الاختبارات | `node:test` + Playwright |
| النشر | Docker + Dokploy (Traefik 3) |

أُعيد اختبار إعداد TypeScript فقط على أحدث الإصدارات. التفاصيل بالإنجليزية: [المكتبة الكاملة](../README.md) · [تثبيت مترجم Rust](../stack/00-typescript-rust.md)

خياران للبنية (متعدد المستأجرين أو مشروع واحد): [Multi-tenant SaaS](../architecture/multi-tenant.md) · [Single project](../architecture/single-project.md)

</div>
