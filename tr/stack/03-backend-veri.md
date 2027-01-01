# Backend ve veri

[English](../../stack/03-backend-data.md)

## API

| Paket | Sürüm | Ne için |
|---|---|---|
| Fastify | 5.12.10 | HTTP sunucusu |
| @fastify/jwt | 10.2.10 | Oturum doğrulama |
| @fastify/cors | 11.4.3 | CORS |
| @fastify/rate-limit | 11.3.1 | Hız sınırı |
| @fastify/multipart | 10.1.10 | Dosya yükleme |
| @fastify/sensible | 6.0.8 | Hata yardımcıları |
| @fastify/swagger, swagger-ui | 9.10.0, 6.1.5 | API dokümantasyonu |
| fastify-plugin | 6.0.1 | Eklenti kapsülleme |
| Zod | 4.6.7 | Girdi doğrulama ve tipler |
| Socket.IO | 4.8.4 | Gerçek zamanlı iletişim |
| undici | 8.14.1 | HTTP istemcisi |
| sanitize-html | 2.19.0 | XSS'e karşı HTML temizleme |
| tldts | 7.6.10 | Alan adı ayrıştırma |
| dotenv | 18.0.10 | Ortam değişkenleri |

## Veri

| Teknoloji | Sürüm | Ne için |
|---|---|---|
| PostgreSQL | 19.0 | Uygulama verisi (SaaS'ta ana ve kiracı veritabanları) |
| Prisma | 8.0.1 | ORM ve migration |
| pg | 8.23.1 | Gereken yerde ham SQL |
| Redis | 8.12.2 | Önbellek, sayaç, kuyruk |
| ioredis | 6.2.0 | Redis istemcisi |
| BullMQ | 6.9.11 | Arka plan işleri |

### Prisma 8 baştan yazıldı

7'den sıradan bir yükseltme değil. Şema `contract.prisma` olur, `generate` yerine `prisma contract emit` gelir, istemci `@prisma/orm-postgres` paketinden alınır. `@prisma/client` 7.10.1'de kalıyor. Başlamadan önce [resmi rehberi](https://www.prisma.io/docs/orm/coming-from-prisma-orm-7) oku. Kaynak platform 7'den 8'e geçti ve canlıda 8 ile çalışıyor.

PostgreSQL üzerinde karşılaştığımız tuzaklar:

- `updateFirst` ve `deleteFirst` satırı önce seçer, sonra yazar. Stok sayacı gibi koşullu yazmalarda `updateAndCount` ya da `deleteAndCount` kullan.
- `updateFirst` kayıt yoksa `null` döner; Prisma 7 `P2025` atıyordu.
- `P` hata kodları yoktur. PostgreSQL koduna `sqlState` alanından bak (tekil alan çakışması `23505`).
- `omit` yoktur. Gizli kolonları sözleşmede sakla.
- İşlemlerin varsayılan süre sınırı yoktur.
- Var olan veritabanını devralırken şemayı sıkı doğrula, sonra imzala (`prisma db sign`).

## Güvenlik

- JWT ve sunucuda oturum iptali
- bcryptjs 3.0.3 ile parola özetleme
- TOTP ile iki aşamalı doğrulama
- Google ve Microsoft ile tek oturum açma
- `node:crypto` ile zarf şifreleme ve anahtar döndürme
- Şifreli alanlarda arama için blind index

## E-posta

| Paket | Sürüm | Ne için |
|---|---|---|
| nodemailer | 11.4.1 | Gönderim |
| smtp-server | 3.23.5 | Kendi SMTP sunucun |
| imapflow | 2.15.3 | IMAP istemcisi |
| mailparser | 3.15.17 | İleti ayrıştırma |
| mailauth | 8.2.5 | SPF, DKIM, DMARC denetimi |
