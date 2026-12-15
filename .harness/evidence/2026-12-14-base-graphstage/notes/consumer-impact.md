Consumer impact for pantheon-base-v0.24.0:

- New shared frontend capability under `frontend/src/components/graph/`, exported from `frontend/src/components/index.ts`.
- New runtime dependencies in `frontend/package.json`: `@xyflow/react@13.1.0` and `@dagrejs/dagre@3.1.5`.
- Bundle impact: React Flow is approximately 89.6 KB gzip and dagre approximately 16.2 KB gzip (Bundlephobia). The imports are tree-shaken until a consumer route renders GraphStage.
- New theme tokens: `--graph-*` in `frontend/src/index.css`. No existing token semantics changed.
- No backend, database, permission, menu, audit or i18n contract changes.
- Consumers must rebuild from the official Foundation assets; do not copy Base source into a consumer repository.
- Verification expected in the consumer: `check:shared-drift`, `test:business-overlay`, frontend type-check/lint/unit/build, and the consumer's real workbench smoke.
