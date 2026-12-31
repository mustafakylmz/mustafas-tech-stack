# Entegrasyonlar

[English](../../stack/04-integrations.md)

Anahtarlar koda yazılmaz; ortam değişkeninde ya da şifreli olarak veritabanında durur.

## Kütüphaneler

| Paket | Sürüm |
|---|---|
| @anthropic-ai/sdk | 1.25.0 |
| openai | 7.83.0 |
| @modelcontextprotocol/sdk | 1.32.3 |
| web-push | 4.0.0 |
| zapier-platform-core | 19.4.0 |

## Servisler

| Alan | Servisler |
|---|---|
| Yapay zeka | Anthropic, OpenAI, Google Gemini, xAI, DeepSeek, Mistral, Groq |
| Ödeme | iyzico, PayTR, Stripe |
| Mesaj ve pazarlama | Netgsm, Twilio, WhatsApp Cloud API, Mailchimp |
| Depolama | Yerel disk, S3 uyumlu (Cloudflare R2), Bunny CDN, Firebase, Google Drive, Dropbox |
| Yönetilen veritabanı | Neon, Supabase (OAuth ile bağlanma) |
| DNS | PowerDNS, Cloudflare API |
| Otomasyon | Zapier, webhook |
| Veri | Open-Meteo (hava durumu), OpenStreetMap (harita) |

## Yaklaşım

- Her ödeme sağlayıcısı ortak bir arayüzün arkasında ayrı dosyada durur.
- Birden fazla servisin kullandığı entegrasyon ortak paket olur (`packages/payments`, `packages/mailer`).
