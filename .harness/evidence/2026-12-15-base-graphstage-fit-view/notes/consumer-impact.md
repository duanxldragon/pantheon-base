Consumer impact for pantheon-base-v0.24.1:

- Shared frontend behavior change in `frontend/src/components/graph/GraphStage.tsx`: fitView now uses `padding: '5%'` and automatically refits when node layout positions change; data-only node updates no longer trigger a refit.
- No new exports, dependencies, tokens, backend routes, migrations, permissions, menu entries, audit rules or i18n keys. No breaking API contract change.
- Consumer action: after rebuilding from the official v0.24.1 bundle, remove any temporary Ops-level GraphStage remount workaround used for the v0.24.0 fitView padding issue and confirm drag-to-connect handles are fully visible after fit/relayout in real deploy-template Playwright smoke and visual screenshots.
- Expected validation in pantheon-ops: `check:shared-drift`, `test:business-overlay`, frontend type-check/lint/unit/build, deploy template Playwright smoke, and refreshed 1440/1280/390 light/dark evidence.
