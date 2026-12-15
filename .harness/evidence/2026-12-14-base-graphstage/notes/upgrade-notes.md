Upgrade notes for pantheon-base-v0.24.0:

- No database migration, API contract, permission code, menu, audit or i18n key change.
- `frontend/package.json` adds two runtime dependencies. Consumers must reinstall dependencies after rebuilding from the release.
- The public component barrel now exports `GraphStage`, `layoutGraph` and the graph types. Existing consumers that do not import them are unaffected by tree shaking.
- GraphStage expects React 19 (peer `>=18`) and the existing Arco/design tokens. It does not fetch data or read tenant/permission state.
- The stage never persists node positions. Consumers that need layout persistence must add a backend contract first.
- After rebuilding, run the consumer's shared-drift, overlay and frontend build checks before switching the baseline.
