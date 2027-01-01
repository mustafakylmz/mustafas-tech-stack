# TypeScript: Rust derleyicisi (tsc-rs)

[English](../../stack/00-typescript-rust.md)

> **Yeni projede ilk kural:** resmi `typescript` paketi yerine Rust ile yazılmış derleyiciyi kur.

[tsc-rs](https://github.com/pingdotgg/ts-rust), TypeScript 7 derleyicisinin Rust portudur (Microsoft kendi TypeScript 7'sini Go ile yazıyor). `@tsc-rs/typescript`, `typescript` paketinin yerine doğrudan geçer: `tsc` komutu aynı kalır.

## Kurulum

`typescript` adıyla, sürümü sabitleyerek kur. Monorepo'da her pakette aynı satır:

```json
{
  "devDependencies": {
    "typescript": "npm:@tsc-rs/typescript@0.9.1"
  }
}
```

Betikler değişmez:

```json
{ "scripts": { "build": "tsc --build" } }
```

`tsc -v` çıktısı: `Version 7.2.0-dev.20261208.1`.

## Gereken düzeltmeler

[templates/](../../templates) klasörünü kök dizine kopyala; ilk üçünü çözer.

### 1. Kurulum betiğine izin ver (pnpm 12)

pnpm varsayılan olarak engeller ve `ERR_PNPM_IGNORED_BUILDS` hatası verir. `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  "@tsc-rs/typescript": true
```

### 2. Sürüm yaması (Next.js)

Paket sürümü `0.9.1` göründüğü için Next.js 16, TypeScript 7'de kaldırılan `moduleResolution: node` ayarını yazıyor ve `next build` `TS5108` ile düşüyor. pnpm yaması sürümü `7.2.0` gösterir:

```yaml
patchedDependencies:
  "@tsc-rs/typescript@0.9.1": "patches/@tsc-rs__typescript@0.9.1.patch"
```

Yama dosyası [templates/patches](../../templates/patches) içinde. Elle yazılı kalsın: yama sürüm numarasını değiştirdiği için `pnpm patch-commit` burada çalışmıyor (`ERR_PNPM_PATCH_VERSION_NOT_FOUND`).

### 3. Lint araçlarına TypeScript 6 ver

`typescript-eslint` henüz TypeScript 7'yi desteklemiyor. [templates/.pnpmfile.cjs](../../templates/.pnpmfile.cjs) yalnız lint araçlarına TypeScript 6 verir; derleme ve tip denetimi tsc-rs'te kalır.

### 4. `types` alanını açıkça yaz

```json
{ "compilerOptions": { "types": ["node"] } }
```

### 5. Next.js 16 kullan

Next.js 15, TypeScript 7 ile `paths` eşlemelerini okuyamıyordu. Next.js 16 `next lint` komutunu kaldırdı, lint betiği `eslint .` olur.

## Doğrulananlar

Node 26.15.1 ve pnpm 12.31.0 ile boş bir projede: `tsc` derlemesi, `paths` takma adıyla `next build` (Turbopack) ve ESLint 10. pnpm iki peer bağımlılık uyarısı veriyor (`eslint`, `typescript`); derleme ve lint yine geçiyor.

Kaynak platformda, yükseltmeden önce ölçüldü (Node 22, karşılaştırma TypeScript 5.9):

- 655 sunucu ve paket çıktı dosyası TypeScript 5.9 çıktısıyla **bayt bayt aynıydı**.
- 3.700 testin tamamı ve duman testi geçti.
- Yedi üretim Docker imajı derlendi ve ayağa kalktı.

## Riskler

- Yeni bir port. Sürümü sabit tut; yükseltirken derleme çıktısını karşılaştır ve testleri yeniden koş.
- Geri dönüş kolaydır: takma adı kaldırıp resmi `typescript` paketine dön.
- `typescript-eslint` TypeScript 7'yi desteklediğinde `.pnpmfile.cjs` silinir.
