Pantheon Base v0.26.8 fixes the cross-layer i18n boundary for business overlays.

- Add `contracts.RegisterI18nHooks`, `ReloadI18nDefaultCache` and `BuiltinI18nLocaleValue` in `backend/pkg/contracts`.
- Register the `system/i18n` implementation at init so business overlays refresh language cache and inspect built-in defaults without importing system module internals.
- Keep `i18n.ReloadDefaultCache()` and `i18n.BuiltinLocaleValue()` compatibility wrappers; no database migration, business API, permission, menu, audit or i18n data contract changes.
- Consumers must lock and rebuild v0.26.8 through official Foundation assets.
