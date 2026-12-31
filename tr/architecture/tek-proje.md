# 2. seçenek: Tek proje (tenant yok)

[English](../../architecture/single-project.md) · [1. seçenek: tenant tabanlı SaaS](multi-tenant.md)

Tek kurum ya da tek ürün. Teknolojiler aynı, hareketli parça çok daha az.

## Klasör yapısı

```text
apps/
  api/           # özelliğe göre düzenlenmiş tek Fastify API
  web/           # tek Next.js uygulaması
packages/
  config/ shared/ database/
```

Yeni paket ya da servis yalnız gerçek bir ihtiyaç çıkınca eklenir.

## Veri

- Tek PostgreSQL veritabanı, tek Prisma şeması, tek migration geçmişi.
- Tek bağlantı havuzu.
- `tenantId` sütunu yok.

## Kimlik ve güvenlik

- Sunucudan iptal edilebilen JWT oturumları.
- Her uçta sunucu tarafında yetki denetimi; yönetici ve kullanıcı gibi roller.
- Hassas alanlar, kodun dışında tutulan tek uygulama anahtarıyla şifrelenir.
- Zod ile girdi doğrulama ve hız sınırı, SaaS seçeneğindeki gibi.

## Kullanılmayanlar

Kiracı başına veritabanı, kiracı kurulumu, kiracı anahtarları, özel alan adı yönlendirme, platform yönetimi, işletme abonelikleri, iş alanı başına ayrı servis.

Redis ve BullMQ yalnız arka plan işi ya da ortak önbellek gerektiğinde eklenir.

## CI kapıları

Derleme, şema ile migration farkı, testler, yetkilendirme denetimi, duman testi.
