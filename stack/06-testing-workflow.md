# Testing and workflow

[Türkçe](../tr/stack/06-test-ve-surec.md)

## Testing

| Tool | Version | Used for |
|---|---|---|
| `node:test` + `node:assert/strict` | Node 26 | Unit and integration tests (with tsx) |
| Playwright | 1.66.1 | End-to-end tests and product screenshots |
| Smoke-test script | | Probes the running stack end to end |

## CI gates

Build, schema versus migration drift, tests, tenant-scope audit (SaaS only), authorization audit, hard-coded URL scan, smoke test.

## Workflow

- Test first (TDD)
- Conventional Commits
- An ADR for every architecture decision (`docs/architecture/decisions/YYYY-MM-DD-decision.md`)
- A release note for every user-visible change
- Documentation per module

## AI-assisted development

| Tool | Used for |
|---|---|
| Claude Code | Coding agent |
| `AGENTS.md` | Project rules for agents |
| Graphify | Codebase knowledge graph |
| Context7 | Up-to-date library docs |
