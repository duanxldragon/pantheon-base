Pantheon Base v0.26.5 adds generic route-scoped request limits so business providers can declare bounded large-body or long-running routes without weakening global defaults.

- Add `pkg/requestlimits` with sealed, startup-validated route declarations for bounded `MaxBodyBytes` and `Timeout` values; duplicate identical declarations are idempotent, conflicts and invalid limits fail closed, and declarations reject wildcards and unsupported methods.
- Integrate the policy into `BodySizeLimit` and `RequestContextMiddleware`: registered routes can raise their body cap and request/read/write deadlines up to explicit ceilings, while every unregistered route keeps the existing 10 MiB body cap and 30-second context timeout.
- Validate and seal the request-limit registry at the Base server startup seam alongside permission and audit policies.
- No business API, database migration, permission, menu, audit or i18n contract changes. Consumers must lock and rebuild v0.26.5 through official Foundation assets and register only their own bounded streaming routes.
