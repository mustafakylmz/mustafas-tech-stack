# 1. seçenek: Tenant tabanlı SaaS

[English](../../architecture/multi-tenant.md) · [2. seçenek: tek proje](tek-proje.md)

Tek platformda birçok müşteri işletmesi; her birinin verisi ayrı.

## Klasör yapısı

```text
apps/
  core/api/      # kimlik, kiracılar, faturalama, yetkiler
  core/web/      # panel
  <dikey>/       # her iş alanı için ayrı servis (rezervasyon, ticaret ...)
  site/          # tanıtım sitesi
packages/
  config/ shared/ database/ crypto/ mailer/ payments/
```

## Veri

- **Ana veritabanı:** kiracılar, kullanıcılar, lisanslar, alan adları.
- **Her kiracıya ayrı veritabanı:** iş verisi.
- Ayrı migration'lı iki Prisma şeması (`master`, `tenant`).
- Kiracı veritabanları için LRU bağlantı havuzu.
- Değişikliği bütün kiracılara uygulayan migration çalıştırıcısı.

## Kimlik ve güvenlik

- Kiracı, doğrulanmış oturumdan ya da alan adından gelir; istek gövdesinden asla alınmaz.
- Her uçta sunucu tarafında yetki denetimi.
- Zarf şifreleme: ana anahtar ve kiracı başına veri anahtarı.
- Önbellek anahtarları ve kuyruk işleri her zaman kiracı kimliğini taşır.

## Platform özellikleri

Kiracı kaydı ve kurulumu, abonelik ve faturalama, özel alan adı, denetim izi tutulan kiracı olarak girişli platform yönetimi, kiracı bazında yedek ve geri yükleme.

## CI kapıları

[Test sayfasındaki](../stack/06-test-ve-surec.md) her şey ve bir kiracının başka kiracının verisini okuyamadığını kanıtlayan testler.
