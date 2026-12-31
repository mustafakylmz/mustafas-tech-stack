# Mimari desenler

[English](../../stack/07-architecture.md)

| Desen | Özet |
|---|---|
| Monorepo, dikey servisler | Çekirdek API ortak; iş alanları ayrı servis ve ayrı Docker imajı |
| Database-per-tenant | Kayıtlar ana veritabanında, her kiracıya ayrı veritabanı; LRU bağlantı havuzu |
| Kiracı başına şifreleme anahtarı | Ana anahtar + kiracı veri anahtarı (zarf şifreleme) |
| Sunucuda yetki zorlaması | Arayüzde gizlemek yetmez; her uç kendi yetkisini denetler |
| Idempotency | Sipariş ve ödemede çift işlem koruması |
| Kuyrukla asenkron iş | Ağır işler istek döngüsünün dışında |
| Sayfalama sözleşmesi | Liste uçları sınırlıdır ve aynı biçimi döner |
| Blok tabanlı tema motoru | Sürükle bırak sayfa kurucu, ZIP ile tema içe ve dışa aktarma |

Kiracıdan söz eden desenler [tenant tabanlı seçeneğe](../architecture/multi-tenant.md) aittir; [tek proje seçeneğine](../architecture/tek-proje.md) de bak.

## Ne zaman hangisi?

- Tek müşterili küçük projede database-per-tenant ve ayrı servisler gereksizdir; tek API ve tek veritabanı ile başla.
- Kuyruk, gerçekten arka planda çalışması gereken iş çıkınca eklenir.
