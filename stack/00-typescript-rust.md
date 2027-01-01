# TypeScript: the Rust compiler (tsc-rs)

[Türkçe](../tr/stack/00-typescript-rust.md)

> **First rule for a new project:** install the compiler written in Rust instead of the official `typescript` package.

[tsc-rs](https://github.com/pingdotgg/ts-rust) is a Rust port of the TypeScript 7 compiler (Microsoft writes its own TypeScript 7 in Go). `@tsc-rs/typescript` is a drop-in replacement for the `typescript` package: the `tsc` command stays the same.

## Setup

Install it under the name `typescript`, with a pinned version. Use the same line in every package of a monorepo:

```json
{
  "devDependencies": {
    "typescript": "npm:@tsc-rs/typescript@0.9.1"
  }
}
```

Scripts do not change:

```json
{ "scripts": { "build": "tsc --build" } }
```

`tsc -v` prints `Version 7.2.0-dev.20261208.1`.

## Required fixes

Copy [templates/](../templates) to the repository root; it covers the first three.

### 1. Allow the install script (pnpm 12)

pnpm blocks it by default and fails with `ERR_PNPM_IGNORED_BUILDS`. In `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  "@tsc-rs/typescript": true
```

### 2. Version patch (Next.js)

The package reports version `0.9.1`, so Next.js 16 writes `moduleResolution: node`, which TypeScript 7 removed, and `next build` fails with `TS5108`. A pnpm patch makes the package report `7.2.0`:

```yaml
patchedDependencies:
  "@tsc-rs/typescript@0.9.1": "patches/@tsc-rs__typescript@0.9.1.patch"
```

The patch file is in [templates/patches](../templates/patches). Keep it hand-written: `pnpm patch-commit` fails here because the patch changes the version number itself (`ERR_PNPM_PATCH_VERSION_NOT_FOUND`).

### 3. Give lint tools TypeScript 6

`typescript-eslint` does not support TypeScript 7 yet. [templates/.pnpmfile.cjs](../templates/.pnpmfile.cjs) hands TypeScript 6 to the lint tools only; builds and type checks stay on tsc-rs.

### 4. Declare `types`

```json
{ "compilerOptions": { "types": ["node"] } }
```

### 5. Use Next.js 16

Next.js 15 could not read `paths` mappings with TypeScript 7. Next.js 16 removed `next lint`, so the lint script is `eslint .`.

## What was verified

On an empty project with Node 26.15.1 and pnpm 12.31.0: `tsc` build, `next build` (Turbopack) with a `paths` alias, and ESLint 10. pnpm warns about two peer dependencies (`eslint`, `typescript`); the build and lint still pass.

On the source platform, measured before the upgrade (Node 22, TypeScript 5.9 as the baseline):

- 655 server and package output files were **byte-for-byte identical** to TypeScript 5.9 output.
- All 3,700 tests and the smoke test passed.
- Seven production Docker images built and started.

## Risks

- It is a young port. Pin the version; when upgrading, compare the build output and rerun the tests.
- Rolling back is easy: drop the alias and return to the official `typescript` package.
- Delete `.pnpmfile.cjs` once `typescript-eslint` supports TypeScript 7.
