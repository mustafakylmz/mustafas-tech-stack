# Altyapı ve yayın

| Teknoloji | Ne için |
|---|---|
| Docker (`node:22-alpine`, çok aşamalı) | Uygulama imajları |
| Docker Compose | Yerel PostgreSQL ve Redis, yardımcı servisler |
| Dokploy | Kendi sunucuma yayın |
| Traefik | Ters vekil ve TLS |
| PowerDNS | Kendi DNS sunucum |
| Cloudflare / R2 | DNS ve yedek depolama |
| GitHub Actions (self-hosted runner) | CI |

## Kurallar

- `/health` canlılığı, `/ready` veritabanı erişimini ölçer; konteyner sağlık denetimi `/ready` kullanır.
- Konteynerler mümkün olduğunca root olmayan kullanıcıyla çalışır.
- Yardımcı konteynerlerde `read_only`, `cap_drop: ALL`, bellek ve süreç sınırı.
- Yedek her gece alınır, sunucu dışında kopyalanır ve geri yükleme denenir.
- Kritik sır yoksa servis açılmaz.
