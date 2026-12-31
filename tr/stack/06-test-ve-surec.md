# Test ve geliştirme süreci

[English](../../stack/06-testing-workflow.md)

## Test

| Araç | Sürüm | Ne için |
|---|---|---|
| `node:test` + `node:assert/strict` | Node 26 | Birim ve entegrasyon testleri (tsx ile) |
| Playwright | 1.66.1 | Uçtan uca testler ve ürün ekran görüntüleri |
| Duman testi betiği | | Çalışan yığını uçtan uca yoklar |

## CI kapıları

Derleme, şema ile migration farkı, testler, kiracı kapsamı denetimi (yalnız SaaS), yetkilendirme denetimi, sabit adres taraması, duman testi.

## Süreç

- Test önce (TDD)
- Conventional Commits
- Her mimari karar için ADR (`docs/architecture/decisions/YYYY-MM-DD-karar.md`)
- Kullanıcıya görünen her değişiklik için sürüm notu
- Modül başına dokümantasyon

## Yapay zeka destekli geliştirme

| Araç | Ne için |
|---|---|
| Claude Code | Kodlama ajanı |
| `AGENTS.md` | Ajanlar için proje kuralları |
| Graphify | Kod tabanı bilgi grafiği |
| Context7 | Güncel kütüphane dokümanı |
