# Task Packet: 2026-12-25-base-v0268-i18n-contract-bridge

Add a cross-layer i18n contract bridge and publish `pantheon-base-v0.26.8`.

## Goal

Fix the boundary violation found in pantheon-ops PR #310 CI: business backend must not import `backend/modules/system/i18n`. Expose the i18n cache reload and built-in lookup through `backend/pkg/contracts`, register the system/i18n implementation there, and publish `pantheon-base-v0.26.8`.

## Primary Layer

platform

## Dependency Layers

- `platform`: contracts hook, system/i18n registration, release metadata and official assets.
- `business/*`: pantheon-ops switches to new contract bridge in its existing PR.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: platform
- Coverage Dimensions:
  - behaviour
  - maintainability
  - method-health

## Contract Anchors

- `docs/designs/FOUNDATION_RELEASE_MODEL.md`
- `docs/VERSION_MANAGEMENT_GUIDE.md`
- `docs/designs/REPOSITORY_LAYOUT.md` §8.2 cross-layer boundary rules

## Scope

### In

- Add `contracts.RegisterI18nHooks`, `ReloadI18nDefaultCache`, `BuiltinI18nLocaleValue`.
- Register `system/i18n` hooks in `init`; keep existing wrappers.
- Update `VERSION`, `CHANGELOG.md`, bilingual README/docs index/status and release notes.
- Publish annotated tag `pantheon-base-v0.26.8` and four checksum-valid assets after required gates.

### Out

- Editing published v0.26.7 tag/assets or frozen historical release notes.
- Database migrations or business API/permission/menu/audit/i18n data changes.

## Expected Files

### Create

- `backend/pkg/contracts/i18n_hooks.go`
- `backend/pkg/contracts/i18n_hooks_test.go`
- `docs/release-notes/RELEASE_NOTES_v0.26.8.md`
- `.harness/tasks/2026-12-25-base-v0268-i18n-contract-bridge/manifest.json`
- `docs/harness/tasks/2026-12-25-base-v0268-i18n-contract-bridge.task.md`
- `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/commands.json`
- `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/summary.md`
- `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/review.md`
- `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/notes/release-notes.md`
- `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/notes/upgrade-notes.md`
- `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/notes/consumer-impact.md`

### Modify

- `VERSION`
- `CHANGELOG.md`
- `README.md` / `README.en.md`
- `docs/README.md` / `docs/README.en.md`
- `docs/release-notes/README.md` / `README.en.md`
- `.harness/STATUS.md`
- `backend/modules/system/i18n/i18n_cache.go`

### Do Not Touch

- Published `pantheon-base-v0.26.7` tag, checksums and release assets.
- Frozen historical release notes.
- `pantheon-ops` source.

## Implementation Notes

- `backend/pkg/contracts` is an allowed dependency for business overlays; `backend/modules/system/i18n` is not.
- Registration is single-instance and rejects nil/duplicate wiring.
- Existing `i18n.ReloadDefaultCache` and `i18n.BuiltinLocaleValue` remain compatibility wrappers.

## Verification Plan

- `cd backend && go test ./pkg/contracts ./modules/system/i18n ./modules/system`
- Base harness checks: `frontmatter-check`, `check-encoding --strict`, `check-structure-contract --strict`, `check-task-packet`, `check-boundaries --strict --repo pantheon-base`, `check-evidence`, `check-review --strict`, `git diff --check`.
- Publication: `Release Gate Summary` success on exact release commit, annotated tag target commit, GitHub Release with four checksum-verified assets.

## Linkage

- Task ID: 2026-12-25-base-v0268-i18n-contract-bridge
- Task Manifest: `.harness/tasks/2026-12-25-base-v0268-i18n-contract-bridge/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/designs/FOUNDATION_RELEASE_MODEL.md`, `docs/VERSION_MANAGEMENT_GUIDE.md`
- Evidence Directory: `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/`
- Review File: `.harness/evidence/2026-12-25-base-v0268-i18n-contract-bridge/review.md`

## Evidence Required

- Go test output, harness/boundary check results, Release Gate Summary result, tag/asset checksum output.

## Human Gates

- Maintainer instruction: complete 5 tasks including Base release needed for Ops branding/i18n.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Cross-layer contract and tests implemented
- [x] Release materials prepared
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [ ] Tag and four official assets published
