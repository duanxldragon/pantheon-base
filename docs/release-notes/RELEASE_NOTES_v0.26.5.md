# Pantheon Base v0.26.5 Release Notes

Release date: 2026-12-20

Pantheon Base v0.26.5 adds generic route-scoped request limits so business providers can declare bounded large-body or long-running routes without weakening global defaults.

## Highlights

- Add `backend/pkg/requestlimits` for startup-declared, sealed route policies with bounded `MaxBodyBytes` and `Timeout` ceilings.
- `BodySizeLimit` and `RequestContextMiddleware` honor registered policies; unregistered routes retain the existing 10 MiB request-body cap and 30-second context timeout.
- Base startup validates every declared route against the actual Gin routes and seals the registry.
- No business API, database migration, permission, menu, audit or i18n contract changes.

## Consumer Impact

`pantheon-ops` must lock and rebuild from the official `pantheon-base-v0.26.5` Foundation assets. Providers register only their own bounded route policies before startup; all other routes are unchanged.

## Upgrade Notes

- Run `npm run fetch:base-release -- --release pantheon-base-v0.26.5` and `npm run rebuild:from-base` in the consumer repository.
- No database migration is required.
- Keep consumer-owned business overlay, permission, menu, audit and i18n entries unchanged.
