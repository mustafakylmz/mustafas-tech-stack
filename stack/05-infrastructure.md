# Infrastructure and deployment

[Türkçe](../tr/stack/05-altyapi.md)

| Technology | Version | Used for |
|---|---|---|
| Docker (`node:26-alpine`, multi-stage) | 29 | Application images |
| Docker Compose | | Local PostgreSQL and Redis, helper services |
| Dokploy | 0.32.1 | Deploying to my own server |
| Traefik | 3.8.3 | Reverse proxy and TLS |
| PowerDNS Authoritative | 5.1 | My own DNS server |
| Cloudflare / R2 | | DNS and backup storage |
| GitHub Actions (self-hosted runner) | | CI |

## Local database and cache

```yaml
services:
  postgres:
    image: postgres:19-alpine
  redis:
    image: redis:8-alpine
```

## Rules

- `/health` measures liveness, `/ready` measures database access; the container health check uses `/ready`.
- Containers run as a non-root user wherever possible.
- Helper containers use `read_only`, `cap_drop: ALL`, memory and process limits.
- Back up every night, copy it off the server and test the restore.
- A service does not start without its critical secrets.
