# Mustafa's Tech Stack

[English](../README.md) · **Türkçe** · [Deutsch](../i18n/README.de.md) · [Français](../i18n/README.fr.md) · [Español](../i18n/README.es.md) · [Italiano](../i18n/README.it.md) · [Nederlands](../i18n/README.nl.md) · [Русский](../i18n/README.ru.md) · [العربية](../i18n/README.ar.md)

Yeni projeye başlarken kullandığım kişisel teknoloji kütüphanesi. Seçimler gerçek bir çok kiracılı (multi-tenant) SaaS platformundan geliyor, sürümler en güncel hâline getirildi.

## İki mimari seçeneği

| Seçenek | Ne zaman |
|---|---|
| [1. Tenant tabanlı SaaS](architecture/multi-tenant.md) | Birçok müşteri işletmesi, ayrı veri |
| [2. Tek proje](architecture/tek-proje.md) | Tek kurum ya da ürün, tenant yok |

**Yapay zeka ajanı mı kullanıyorsun?** Şu istemi ver. Hiçbir şey yapmadan önce hangi seçeneği istediğini sorar:

```text
https://github.com/mustafakylmz/mustafas-tech-stack reposundaki AGENTS.md dosyasını oku ve bununla yeni bir proje başlat.
```

## Varsayılan seçimlerim

| Katman | Seçim |
|---|---|
| Dil | TypeScript (strict), ES Modules |
| **TypeScript derleyicisi** | **Rust ile yazılmış `tsc-rs` 0.9.1 (TypeScript 7.2)** |
| Çalışma ortamı | Node.js 26 LTS |
| Monorepo | pnpm 12 workspaces + Turborepo 2 |
| Web | Next.js 16 + React 19 |
| Stil | Tailwind CSS 4 |
| API | Fastify 5 + Zod 4 |
| Veritabanı | PostgreSQL 19 + Prisma 8 |
| Önbellek ve kuyruk | Redis 8 + BullMQ 6 |
| Gerçek zamanlı | Socket.IO 4 |
| Test | `node:test` + Playwright |
| Yayın | Docker + Dokploy (Traefik 3) |

## Öne çıkan: Rust ile yazılmış TypeScript derleyicisi

Yeni projelerde resmi `typescript` paketi yerine [tsc-rs](https://github.com/pingdotgg/ts-rust) kullanıyorum. Kurulum, gereken düzeltmeler ve riskler: **[TypeScript: Rust derleyicisi](stack/00-typescript-rust.md)**. Kopyalanmaya hazır dosyalar [templates/](../templates) klasöründe.

## Kütüphane

0. [**TypeScript: Rust derleyicisi (tsc-rs)**](stack/00-typescript-rust.md)
1. [Temel: çalışma ortamı, monorepo, araçlar](stack/01-temel.md)
2. [Arayüz](stack/02-arayuz.md)
3. [Backend ve veri](stack/03-backend-veri.md)
4. [Entegrasyonlar](stack/04-entegrasyonlar.md)
5. [Altyapı ve yayın](stack/05-altyapi.md)
6. [Test ve geliştirme süreci](stack/06-test-ve-surec.md)
7. [Mimari desenler](stack/07-mimari-desenler.md)

## Yeni projede başlangıç sırası

Önce yukarıdan bir seçenek belirle; klasör yapısını ve veri modelini o belirler.

1. Node.js 26 ve pnpm 12'yi kur.
2. pnpm workspace ve Turborepo'yu kur: `apps/*`, `packages/*`.
3. [templates/](../templates) dosyalarını kök dizine kopyala ve `tsc-rs` kur.
4. Ortak `tsconfig` paketini `strict` açık olarak oluştur.
5. Tipleri ve Zod şemalarını `packages/shared` içine koy.
6. Veritabanı şemasını ve migration'ları `packages/database` içinde tut.
7. API'yi Fastify ile kur; `/health` ve `/ready` uçlarını baştan ekle.
8. Arayüzü Next.js ve Tailwind ile kur.
9. PostgreSQL ve Redis'i Docker Compose ile çalıştır.
10. `.env.example` yaz; gerçek `.env` dosyasını asla commit etme.
11. CI'a derleme, test ve duman testi adımlarını ekle.
12. Mimari kararları ilk günden ADR olarak yaz.

## Sürümler hakkında

Sürümler **31 Aralık 2026** itibarıyla en son sürümlerdir.

- **Son sürümlerle yeniden denenen:** TypeScript kurulumu (Node 26.15.1, pnpm 12.31.0, tsc-rs, Next.js 16, ESLint 10), boş bir projede.
- **Kaynak platformda canlıda olan (1 Ocak 2027'den beri):** Node 26, pnpm 12, PostgreSQL 19, Redis 8 ve Prisma 8.
- **Tek tek denetlenmeyen:** diğer kayıtların tam yama sürümü.

Yeni kayıt için [TEMPLATE.md](../TEMPLATE.md) biçimini kullan.
