# Consumer Impact

- `pantheon-ops` alert-center audit deep links (`/system/operation-log?keyword=...`) now work through the shared Base page without a consumer-local override, so `check:shared-drift` returns to 0 illegal drift.
- No database migration, business API, permission, menu or audit contract changes. `pantheon-ops` must lock `pantheon-base-v0.26.10`, rebuild from the official asset and run its compatibility verification. Immutable earlier Base release assets remain unchanged.
