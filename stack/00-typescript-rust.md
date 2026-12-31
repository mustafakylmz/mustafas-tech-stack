# TypeScript: Rust derleyicisi (tsc-rs)

> **Yeni projede ilk kural:** resmi `typescript` paketi yerine Rust ile yazılmış derleyiciyi kur.

[tsc-rs](https://github.com/pingdotgg/ts-rust), TypeScript 7 derleyicisinin Rust portudur (Microsoft'un kendi TypeScript 7'si Go ile yazılıyor). `@tsc-rs/typescript` paketi `typescript` paketinin yerine doğrudan geçer: `tsc` komutu aynı kalır.

## Kurulum

`typescript` adıyla takma ad olarak, sürümü sabitleyerek. Monorepo'da her pakette aynı satır:

```json
{
  "devDependencies": {
    "typescript": "npm:@tsc-rs/typescript@0.9.1"
  }
}
```

Kod ve betiklerde hiçbir şey değişmez:

```json
{ "scripts": { "build": "tsc --build" } }
```

## Gereken uyarlamalar

### 1. Sürüm yaması (Next.js için)

Paket sürümü `0.9.1` göründüğü için Next.js sürümü yanlış okuyup TypeScript 7'de kaldırılmış `moduleResolution: node10` ayarını yazıyordu. Çözüm, paketin sürümünü `7.2.0` gösteren bir pnpm yaması:

```bash
pnpm patch @tsc-rs/typescript@0.9.1
# açılan klasörde package.json içinde "version": "7.2.0" yap
pnpm patch-commit <açılan-klasör>
```

### 2. Next.js 16

Next.js 15, TypeScript 7 ile `paths` eşlemelerini okuyamıyordu. Next.js 16 kullan.

### 3. `types` alanını açıkça yaz

```json
{ "compilerOptions": { "types": ["node"] } }
```

### 4. Lint araçlarına eski TypeScript ver

`typescript-eslint` henüz TypeScript 7'yi desteklemiyor. Derleme ve tip denetimi tsc-rs'te kalır, yalnız lint araçları 5.9 kullanır. Kök dizine `.pnpmfile.cjs`:

```js
const LINT_TYPESCRIPT = "5.9.3";

function readPackage(pkg) {
  const isLintTool =
    pkg.name === "typescript-eslint" ||
    pkg.name.startsWith("@typescript-eslint/") ||
    pkg.name === "ts-api-utils";
  if (!isLintTool || !pkg.peerDependencies?.typescript) return pkg;
  const { typescript: _peer, ...peerDependencies } = pkg.peerDependencies;
  return { ...pkg, peerDependencies, dependencies: { ...pkg.dependencies, typescript: LINT_TYPESCRIPT } };
}

module.exports = { hooks: { readPackage } };
```

Next.js 16 `next lint` komutunu kaldırdığı için lint betiği `eslint src` olur.

## Gerçek projede doğrulananlar

- 655 sunucu ve paket çıktı dosyası TypeScript 5.9 çıktısıyla **bayt bayt aynı**.
- 3.700 testin tamamı ve duman testi geçti.
- Yedi üretim Docker imajı derlendi ve ayağa kalktı.

## Riskler

- Yeni bir port. Sürümü sabit tut; yükseltirken derleme çıktısını karşılaştır ve testleri yeniden koş.
- Geri dönüş kolaydır: takma adı kaldırıp resmi `typescript` paketine dön.
- `typescript-eslint` TypeScript 7 desteği getirince `.pnpmfile.cjs` silinir.
