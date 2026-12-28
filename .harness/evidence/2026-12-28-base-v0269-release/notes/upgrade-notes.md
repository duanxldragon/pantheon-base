# Upgrade Notes

- Consume official `pantheon-base-v0.26.9` with `npm run fetch:base-release -- --release pantheon-base-v0.26.9` and rebuild via `npm run rebuild:from-base`.
- No database migration is required by this release.
- Keep consumer-owned business overlay, permissions, menus, audit and business i18n entries unchanged; update `foundation-release.lock.json` to the published v0.26.9 release artifact and run consumer compatibility checks.
