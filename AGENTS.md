# Instructions for AI agents

This repository is a tech stack library for starting **new** projects.

## Ask first

Before you create a file, install a package or propose a schema, ask the user this question and **wait for the answer**, in the user's language:

> Will this be a **multi-tenant SaaS** or a **single project** (no tenant system)?
>
> 1. **Multi-tenant SaaS**: many customer businesses on one platform, each with isolated data.
> 2. **Single project**: one organization or one product, no tenant layer.

Turkish:

> Bu proje **tenant tabanlı (multi-tenant) bir SaaS** mı olacak, yoksa **tek proje** mi (tenant sistemi olmadan)?

Do not guess, even if the request seems to hint at one. Skip the question only if the user has already said which one.

## Then

| Answer | Follow |
|---|---|
| Multi-tenant SaaS | [architecture/multi-tenant.md](architecture/multi-tenant.md) |
| Single project | [architecture/single-project.md](architecture/single-project.md) |

1. Read only the chosen profile, then the files in [stack/](stack). Do not mix the two profiles.
2. Set up TypeScript as in [stack/00-typescript-rust.md](stack/00-typescript-rust.md) and copy [templates/](templates). This applies to both profiles.
3. Record the choice as the new project's first ADR (`docs/architecture/decisions/`).
4. Versions in this library are dated. Check the latest stable release before installing and tell the user about major version jumps.
5. Install only the integrations the project needs; the lists are a catalogue, not a checklist.
