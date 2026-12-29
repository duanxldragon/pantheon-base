# Upgrade Notes

- Consume official `pantheon-base-v0.26.10` with `npm run fetch:base-release -- --release pantheon-base-v0.26.10` and rebuild via `npm run rebuild:from-base`.
- Remove any consumer-local override of `frontend/src/modules/system/audit/OperationLogList.tsx`; the shared page now honors the `keyword` query parameter.
- No database migration is required by this release.
- Keep consumer-owned business overlay, permissions, menus, audit and business i18n entries unchanged; update `foundation-release.lock.json` to the published v0.26.10 release artifact and run consumer compatibility checks.
