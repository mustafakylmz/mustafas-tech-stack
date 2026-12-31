# Mustafa's Tech Stack

Yeni projeye başlarken kullandığım kişisel teknoloji kütüphanesi. Buradaki seçimler gerçek bir çok kiracılı (multi-tenant) SaaS platformunda kullanılıyor.

## Varsayılan seçimlerim

| Katman | Seçim |
|---|---|
| Dil | TypeScript (strict), ES Modules |
| Çalışma ortamı | Node.js 22 |
| Monorepo | pnpm workspaces + Turborepo |
| Web | Next.js 16 + React 19 |
| Stil | Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Veritabanı | PostgreSQL 16 + Prisma 7 |
| Önbellek ve kuyruk | Redis 7 + BullMQ |
| Gerçek zamanlı | Socket.IO |
| Test | `node:test` + Playwright |
| Yayın | Docker + Dokploy (Traefik) |

## Kütüphane

1. [Temel: dil, monorepo, araçlar](stack/01-temel.md)
2. [Arayüz](stack/02-arayuz.md)
3. [Backend ve veri](stack/03-backend-veri.md)
4. [Entegrasyonlar](stack/04-entegrasyonlar.md)
5. [Altyapı ve yayın](stack/05-altyapi.md)
6. [Test ve geliştirme süreci](stack/06-test-ve-surec.md)
7. [Mimari desenler](stack/07-mimari-desenler.md)

## Yeni projede başlangıç sırası

1. pnpm workspace ve Turborepo'yu kur: `apps/*`, `packages/*`.
2. Ortak `tsconfig` paketini `strict` açık olarak oluştur.
3. `packages/shared` içine tipleri ve Zod şemalarını koy.
4. `packages/database` içinde Prisma şemasını ve migration'ları tut.
5. API'yi Fastify ile kur; `/health` ve `/ready` uçlarını baştan ekle.
6. Arayüzü Next.js + Tailwind ile kur.
7. Docker Compose ile PostgreSQL ve Redis'i ayağa kaldır.
8. `.env.example` dosyasını yaz; gerçek `.env` hiçbir zaman depoya girmesin.
9. CI'da derleme, test ve duman testi adımlarını kur.
10. Mimari kararları ilk günden ADR olarak yaz.

## Kütüphaneyi güncelleme

Yeni bir teknoloji eklerken [SABLON.md](SABLON.md) biçimini kullan.

> Sürümler Aralık 2026 itibarıyladır. Yeni projede güncel kararlı sürümü kontrol et.
