# Task Packet: 2026-12-25-base-v0267-docs-i18n-release

Sync Base docs and shared i18n, then publish `pantheon-base-v0.26.7` patch release.

## Goal

Align current-facing Base docs with the v0.26.5/v0.26.6 facts, fix missing shared i18n keys and add business-overlay i18n helpers, then publish immutable `pantheon-base-v0.26.7` Foundation assets with truthful metadata.

## Primary Layer

platform

## Dependency Layers

- `platform`: docs, shared i18n resources/helpers, release materials, Release Gate and official assets.
- `business/*`: downstream Ops lock/rebuild stays in pantheon-ops after publication.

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

## Scope

### In

- Sync `README.md`, `README.en.md`, `docs/README.md`, `docs/README.en.md` and `.harness/STATUS.md` with v0.26.5/v0.26.6 facts and route-scoped request limits.
- Add `common.empty`, `common.error` and `common.skipToContent` to all five locale resources and regenerate `builtin_locale_resources.json`.
- Add `i18n.ReloadDefaultCache()` and `i18n.BuiltinLocaleValue()` for consumer business overlays.
- Prepare `VERSION` 0.26.7, `CHANGELOG.md`, bilingual release-note index, `RELEASE_NOTES_v0.26.7.md` and cut notes.
- Publish annotated tag `pantheon-base-v0.26.7` and four checksum-valid assets after merge and `Release Gate Summary` success.

### Out

- Editing already-published v0.26.6 tag/assets or rewriting frozen historical release notes.
- Database migrations, business API, permission, menu or audit contract changes.
- Ops lock/rebuild and Ops business acceptance.

## Expected Files

### Create

- `docs/release-notes/RELEASE_NOTES_v0.26.7.md`
- `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/notes/release-notes.md`
- `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/notes/upgrade-notes.md`
- `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/notes/consumer-impact.md`
- `.harness/tasks/2026-12-25-base-v0267-docs-i18n-release/manifest.json`
- `docs/harness/tasks/2026-12-25-base-v0267-docs-i18n-release.task.md`
- `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/summary.md`
- `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/commands.json`
- `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/review.md`

### Modify

- `VERSION`
- `CHANGELOG.md`
- `README.md` / `README.en.md`
- `docs/README.md` / `docs/README.en.md`
- `.harness/STATUS.md`
- `docs/release-notes/README.md` / `README.en.md`
- `frontend/src/i18n/resources/{zh-CN,en-US,ja-JP,ko-KR,fr-FR}.ts`
- `backend/modules/system/i18n/builtin_locale_resources.json`
- `backend/modules/system/i18n/i18n_cache.go` / `i18n_service.go`

### Do Not Touch

- Published `pantheon-base-v0.26.6` tag, checksums and release assets.
- Frozen historical release notes.
- `pantheon-ops` source and Ops business acceptance records.

## Implementation Notes

- Docs had remained at v0.26.4 after v0.26.5/v0.26.6 were published; this task updates current-facing version/release facts and documents route-scoped request limits.
- Frontend code used three shared keys that were absent from all locale resources and the built-in snapshot; adding them keeps i18n parity and runtime fallback coverage intact.
- Overlay helpers are generic hooks; Ops branding seeding remains consumer-owned.

## Verification Plan

- Frontend i18n locale audit and built-in snapshot export.
- Backend i18n package Go tests.
- Harness/docs checks: `frontmatter-check`, `check-encoding --strict`, `check:structure`, `check:task-packet`, `check-evidence`, `check-review --strict`, `git diff --check`.
- Publication: `Release Gate Summary` success on exact release commit, annotated tag target commit, GitHub Release with four checksum-verified assets and non-placeholder notes.

## Linkage

- Task ID: 2026-12-25-base-v0267-docs-i18n-release
- Task Manifest: `.harness/tasks/2026-12-25-base-v0267-docs-i18n-release/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/designs/FOUNDATION_RELEASE_MODEL.md`, `docs/VERSION_MANAGEMENT_GUIDE.md`
- Evidence Directory: `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/`
- Review File: `.harness/evidence/2026-12-25-base-v0267-docs-i18n-release/review.md`

## Evidence Required

- i18n audit output, Go package test result, harness/docs check results, Release Gate Summary result, tag/asset checksum output, release readiness review.

## Human Gates

- Maintainer instruction: complete Base docs sync and i18n missing-key audit across both repositories.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Docs and i18n changes implemented
- [x] Release materials prepared
- [ ] Verification run or exception recorded
- [ ] Evidence saved or summarized
- [ ] Review completed
- [ ] Tag and four official assets published
