Pantheon Base v0.26.7 is a documentation and shared i18n patch release.

- Sync README, docs index and task status with the v0.26.5/v0.26.6 release facts and the route-scoped request-limit capability.
- Add missing shared i18n keys `common.empty`, `common.error` and `common.skipToContent` to all five locales and regenerate the built-in locale snapshot.
- Add `i18n.ReloadDefaultCache()` and `i18n.BuiltinLocaleValue()` helpers for business overlays that seed brand or i18n rows at startup.
- No database migration, business API, permission, menu or audit contract changes. Consumers must lock and rebuild v0.26.7 through official Foundation assets.
