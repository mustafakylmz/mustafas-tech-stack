# Backend ve veri

## API

| Paket | Sürüm | Ne için |
|---|---|---|
| Fastify | 5 | HTTP sunucusu |
| @fastify/jwt | 10 | Oturum doğrulama |
| @fastify/cors, rate-limit, multipart, sensible | | CORS, hız sınırı, dosya yükleme, hata yardımcıları |
| @fastify/swagger + swagger-ui | | API dokümantasyonu |
| fastify-plugin | | Eklenti kapsülleme |
| Zod | 4 | Girdi doğrulama ve tipler |
| Socket.IO | 4 | Gerçek zamanlı iletişim |
| undici | 8 | HTTP istemcisi |
| sanitize-html | 2 | XSS'e karşı HTML temizleme |
| tldts | 7 | Alan adı ayrıştırma |
| dotenv | | Ortam değişkenleri |

## Veri

| Teknoloji | Sürüm | Ne için |
|---|---|---|
| PostgreSQL | 16 | Ana veritabanı ve kiracı veritabanları |
| Prisma (`@prisma/client`, `@prisma/adapter-pg`) | 7 | ORM ve migration |
| pg | 8 | Doğrudan SQL gereken yerler |
| Redis | 7 | Önbellek, sayaç, kuyruk |
| ioredis | 6 | Redis istemcisi |
| BullMQ | 6 | Arka plan işleri |

## Güvenlik

- JWT ve sunucuda oturum iptali
- bcryptjs ile parola özetleme
- TOTP ile iki aşamalı doğrulama
- Google ve Microsoft ile tek oturum açma (SSO)
- `node:crypto` ile zarf şifreleme ve anahtar döndürme
- Şifreli alanlarda arama için blind index

## E-posta

| Paket | Ne için |
|---|---|
| nodemailer | Gönderim |
| smtp-server | Kendi SMTP sunucun |
| imapflow | IMAP istemcisi |
| mailparser | İleti ayrıştırma |
| mailauth | SPF, DKIM, DMARC doğrulama |
