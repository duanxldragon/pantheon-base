Upgrade notes for pantheon-base-v0.24.1:

- Replace v0.24.0 with the immutable `pantheon-base-v0.24.1` Foundation assets and rebuild the consumer overlay. No database migration, API, permission, menu, audit or i18n change is required.
- No new runtime dependencies or public GraphStage type changes; existing calls to GraphStage keep the same props/contract.
- Consumers that added a temporary remount/fit workaround for the v0.24.0 fitView padding bug can remove it after upgrading: GraphStage now uses percentage padding and refits when layout positions change.
- Re-run the consumer's shared-drift, overlay, frontend type-check/lint/unit/build and real workbench smoke after rebuilding. Existing light/dark visual evidence should be refreshed to confirm handles and margins.
