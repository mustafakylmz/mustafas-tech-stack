# Temel

| Teknoloji | Sürüm | Ne için |
|---|---|---|
| **TypeScript, Rust derleyicisi (`@tsc-rs/typescript`)** | 0.9.1 | Derleme ve tip denetimi: [ayrıntılı kurulum](00-typescript-rust.md) |
| Node.js | 22 (en az 20) | Sunucu çalışma ortamı |
| pnpm | 9.15 | Paket yöneticisi, workspace |
| Turborepo | 2 | Görev sıralama ve derleme önbelleği |
| tsx | 4 | Geliştirmede TypeScript çalıştırma ve test |
| Prettier | 3 | Biçimlendirme |
| ESLint (`eslint-config-next`) | 9 | Web tarafında kod denetimi |

## TypeScript ayarlarım

`target: ES2022`, `strict`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `forceConsistentCasingInFileNames`, `skipLibCheck`.

## Dikkat edilecekler

- Güvenlik yamaları için `pnpm.overrides` kullanılır.
- `packageManager` alanı ve kilit dosyası ile herkes aynı sürümleri kurar.

## Klasör yapısı

```text
apps/        # dağıtılan servisler ve web uygulamaları
packages/    # config, shared, database, crypto, mailer, payments ...
deploy/      # yayın dosyaları
scripts/     # denetim ve bakım betikleri
docs/        # mimari notlar ve ADR
```
