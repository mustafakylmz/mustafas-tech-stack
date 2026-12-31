# Entegrasyonlar

Anahtarlar koda yazılmaz; ortam değişkeninde ya da şifreli olarak veritabanında tutulur.

| Alan | Servisler |
|---|---|
| Yapay zeka | Anthropic, OpenAI, Google Gemini, xAI, DeepSeek, Mistral, Groq |
| AI araç protokolü | Model Context Protocol (`@modelcontextprotocol/sdk`) |
| Ödeme | iyzico, PayTR, Stripe |
| Mesaj ve pazarlama | Netgsm, Twilio, WhatsApp Cloud API, Mailchimp |
| Bildirim | Web Push (`web-push`) |
| Depolama | Yerel disk, S3 uyumlu (Cloudflare R2), Bunny CDN, Firebase, Google Drive, Dropbox |
| Yönetilen veritabanı | Neon, Supabase (OAuth ile bağlanma) |
| DNS | PowerDNS, Cloudflare API |
| Otomasyon | Zapier (`zapier-platform-core`), webhook |
| Veri | Open-Meteo (hava durumu), OpenStreetMap (harita) |

## Yaklaşımım

- Ödeme sağlayıcılarının her biri ortak bir arayüzün arkasında ayrı dosyada durur.
- Birden fazla servisin kullandığı entegrasyon ortak paket olarak yazılır (`packages/payments`, `packages/mailer`).
