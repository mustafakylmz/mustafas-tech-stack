# Altyapı ve yayın

[English](../../stack/05-infrastructure.md)

| Teknoloji | Sürüm | Ne için |
|---|---|---|
| Docker (`node:26-alpine`, çok aşamalı) | 29 | Uygulama imajları |
| Docker Compose | | Yerel PostgreSQL ve Redis, yardımcı servisler |
| Dokploy | 0.32.1 | Kendi sunucuma yayın |
| Traefik | 3.8.3 | Ters vekil ve TLS |
| PowerDNS Authoritative | 5.1 | Kendi DNS sunucum |
| Cloudflare / R2 | | DNS ve yedek depolama |
| GitHub Actions (self-hosted runner) | | CI |

## Yerel veritabanı ve önbellek

```yaml
services:
  postgres:
    image: postgres:19-alpine
  redis:
    image: redis:8-alpine
```

## Kurallar

- `/health` canlılığı, `/ready` veritabanı erişimini ölçer; konteyner sağlık denetimi `/ready` kullanır.
- Konteynerler mümkün olduğunca root olmayan kullanıcıyla çalışır.
- Yardımcı konteynerlerde `read_only`, `cap_drop: ALL`, bellek ve süreç sınırı.
- Yedek her gece alınır, sunucu dışına kopyalanır ve geri yükleme denenir.
- Kritik sır yoksa servis açılmaz.
