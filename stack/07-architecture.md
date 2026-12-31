# Architecture patterns

[Türkçe](../tr/stack/07-mimari-desenler.md)

| Pattern | Summary |
|---|---|
| Monorepo, vertical services | A shared core API; each business area is its own service and Docker image |
| Database per tenant | Registry in the main database, one database per tenant; LRU connection pool |
| Encryption key per tenant | Master key plus tenant data key (envelope encryption) |
| Server-side authorization | Hiding in the UI is not enough; every endpoint checks its own permission |
| Idempotency | Protects orders and payments from running twice |
| Queues for async work | Heavy jobs stay outside the request cycle |
| Pagination contract | List endpoints are bounded and return the same shape |
| Block-based theme engine | Drag-and-drop page builder, theme import and export as ZIP |

These patterns belong to the [multi-tenant option](../architecture/multi-tenant.md) where they mention tenants; see also the [single-project option](../architecture/single-project.md).

## Which one when?

- A small single-customer project needs neither a database per tenant nor separate services: start with one API and one database.
- Add a queue only when there is work that really has to run in the background.
