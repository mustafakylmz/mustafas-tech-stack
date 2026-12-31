# Integrations

[Türkçe](../tr/stack/04-entegrasyonlar.md)

Keys are never written in code; they live in environment variables or encrypted in the database.

## Libraries

| Package | Version |
|---|---|
| @anthropic-ai/sdk | 1.25.0 |
| openai | 7.83.0 |
| @modelcontextprotocol/sdk | 1.32.3 |
| web-push | 4.0.0 |
| zapier-platform-core | 19.4.0 |

## Services

| Area | Services |
|---|---|
| AI | Anthropic, OpenAI, Google Gemini, xAI, DeepSeek, Mistral, Groq |
| Payments | iyzico, PayTR, Stripe |
| Messaging and marketing | Netgsm, Twilio, WhatsApp Cloud API, Mailchimp |
| Storage | Local disk, S3-compatible (Cloudflare R2), Bunny CDN, Firebase, Google Drive, Dropbox |
| Managed databases | Neon, Supabase (connected with OAuth) |
| DNS | PowerDNS, Cloudflare API |
| Automation | Zapier, webhooks |
| Data | Open-Meteo (weather), OpenStreetMap (maps) |

## Approach

- Each payment provider sits in its own file behind a shared interface.
- An integration used by more than one service becomes a shared package (`packages/payments`, `packages/mailer`).
