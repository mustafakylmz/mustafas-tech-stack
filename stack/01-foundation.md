# Foundation

[Türkçe](../tr/stack/01-temel.md)

| Technology | Version | Used for |
|---|---|---|
| **TypeScript, Rust compiler (`@tsc-rs/typescript`)** | 0.9.1 | Build and type check: [setup guide](00-typescript-rust.md) |
| Node.js | 26.15.1 LTS | Server runtime |
| pnpm | 12.31.0 | Package manager, workspaces |
| Turborepo | 2.11.18 | Task ordering and build cache |
| tsx | 4.23.18 | Running TypeScript in development and tests |
| Prettier | 3.10.3 | Formatting |
| ESLint | 10.17.0 | Linting |
| eslint-config-next | 16.5.3 | Lint rules for Next.js |

## Installing

Node.js 26 no longer ships Corepack, so install pnpm with npm:

```bash
npm i -g --allow-scripts=pnpm pnpm@12
```

## TypeScript settings

`strict`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `forceConsistentCasingInFileNames`, `skipLibCheck`, `types: ["node"]`.

## Watch out for

- pnpm settings live in `pnpm-workspace.yaml`: `allowBuilds`, `patchedDependencies`, `overrides`.
- Use `overrides` for security patches.
- The `packageManager` field and the lockfile keep everyone on the same versions.

## Folder layout

```text
apps/        # deployed services and web apps
packages/    # config, shared, database, crypto, mailer, payments ...
deploy/      # deployment files
scripts/     # audit and maintenance scripts
docs/        # architecture notes and ADRs
```
