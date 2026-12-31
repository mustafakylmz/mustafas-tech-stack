# Temel

[English](../../stack/01-foundation.md)

| Teknoloji | Sürüm | Ne için |
|---|---|---|
| **TypeScript, Rust derleyicisi (`@tsc-rs/typescript`)** | 0.9.1 | Derleme ve tip denetimi: [kurulum rehberi](00-typescript-rust.md) |
| Node.js | 26.15.1 LTS | Sunucu çalışma ortamı |
| pnpm | 12.31.0 | Paket yöneticisi, workspace |
| Turborepo | 2.11.18 | Görev sıralama ve derleme önbelleği |
| tsx | 4.23.18 | Geliştirmede ve testte TypeScript çalıştırma |
| Prettier | 3.10.3 | Biçimlendirme |
| ESLint | 10.17.0 | Kod denetimi |
| eslint-config-next | 16.5.3 | Next.js lint kuralları |

## Kurulum

Node.js 26 artık Corepack ile gelmiyor, pnpm'i npm ile kur:

```bash
npm i -g --allow-scripts=pnpm pnpm@12
```

## TypeScript ayarlarım

`strict`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `forceConsistentCasingInFileNames`, `skipLibCheck`, `types: ["node"]`.

## Dikkat edilecekler

- pnpm ayarları `pnpm-workspace.yaml` içindedir: `allowBuilds`, `patchedDependencies`, `overrides`.
- Güvenlik yamaları için `overrides` kullan.
- `packageManager` alanı ve kilit dosyası herkesi aynı sürümlerde tutar.

## Klasör yapısı

```text
apps/        # dağıtılan servisler ve web uygulamaları
packages/    # config, shared, database, crypto, mailer, payments ...
deploy/      # yayın dosyaları
scripts/     # denetim ve bakım betikleri
docs/        # mimari notlar ve ADR
```
