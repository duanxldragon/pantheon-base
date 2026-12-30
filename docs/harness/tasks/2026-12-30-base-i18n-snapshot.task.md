# Task Packet: 2026-12-30-base-i18n-snapshot

## Goal

Count explicitly supplied translations in the Base governance drawer, including imported extension resources. Keep display fallback independent.

## Primary Layer

system/config

## Dependency Layers

- system/config owns the i18n service and the snapshot exported from frontend resources.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: system/config
- Coverage Dimensions:
  - behaviour
  - maintainability
  - method-health

## Contract Anchors

- `docs/designs/I18N_MODULE_DESIGN.md` §3.2

## Scope

### In

- Locale-owned snapshot, Base translations, stale snapshot checks and coverage/detail parity.
- Ensure repeated placeholder fill creates no duplicates.

- Upgrade OpenTelemetry and minimatch, publish v0.26.11 after CI and Release Gate.

### Out

- Consumer implementation, schema, permissions, menus and historical database rewrites.

## Acceptance Criteria

- A1 All five Base locales supply all 3109 keys and preserve parameters.
- A2 An imported extension counts in its locale. English inheritance alone does not count.
- A3 Empty and placeholder rows remain visible as missing until translated. Fill is idempotent.
- A4 Governance drawer agrees with overview counts.

## Verification Plan

- `npm run verify:slice`

## Human Gates

Maintainer accepts the rendered coverage and functional evidence before a future Foundation release.

## Expected Files

### Create

- `frontend/scripts/export-i18n-builtin-snapshot.test.mjs`
- `.harness/tasks/2026-12-30-base-i18n-snapshot/manifest.json`

### Modify

- `frontend/scripts/export-i18n-builtin-snapshot.mjs`
- `frontend/package.json`
- `frontend/src/i18n/resources/overrides/`
- `backend/modules/system/i18n/`
- `frontend/tests/smoke/system/system-i18n.spec.ts`
- `docs/designs/I18N_MODULE_DESIGN.md`

### Do Not Touch

- `pantheon-ops`

## Implementation Notes

- Omit inherited values at export time. Read checks and insertion checks distinguish ineffective values from absent records.

## Linkage

- Task ID: 2026-12-30-base-i18n-snapshot
- Task Manifest: `.harness/tasks/2026-12-30-base-i18n-snapshot/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/designs/I18N_MODULE_DESIGN.md`
- Evidence Directory: `.harness/evidence/2026-12-30-base-i18n-snapshot/`
- Review File: `.harness/evidence/2026-12-30-base-i18n-snapshot/review.md`

## Evidence Required

- Snapshot parity and isolated stack results.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Snapshot regenerated and audited
- [x] Isolated tests and independent review
- [ ] Human acceptance
- [x] Contract anchors read
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [ ] Review completed
