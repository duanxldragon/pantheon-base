# Pantheon Base v0.26.7 docs and i18n patch release

Date: 2026-12-25
Repository: `pantheon-base`
Task: `2026-12-25-base-v0267-docs-i18n-release`
Base release: `pantheon-base-v0.26.6` (`8f6bfda1032663550a76d6ff4b51a0a66e88c6cc`)

## Results (pre-publication)

- Synced current-facing docs (`README.md`, `README.en.md`, `docs/README.md`, `docs/README.en.md`, `.harness/STATUS.md`) to the v0.26.5/v0.26.6 facts and documented route-scoped request limits.
- Added missing shared i18n keys `common.empty`, `common.error` and `common.skipToContent` to all five locale sources; regenerated `builtin_locale_resources.json`.
- Added `i18n.ReloadDefaultCache()` and `i18n.BuiltinLocaleValue()` helpers for consumer business overlays; no schema or business-contract changes.
- Prepared patch release metadata for `pantheon-base-v0.26.7`: `VERSION`, `CHANGELOG.md`, bilingual release-note index, `docs/release-notes/RELEASE_NOTES_v0.26.7.md` and cut notes.

## Verification

- Frontend i18n locale audit: all five locales keys=3109 with missing=0 extra=0 empty=0.
- Go package test: `go test ./modules/system/i18n` passed.
- Harness/docs checks on the release candidate tree: frontmatter, encoding strict, structure, task-packet, evidence, review strict, `git diff --check`.
- Release Gate Summary, annotated tag and four checksum-valid assets are verified after publication.

## Remaining

- Ops must lock and rebuild `pantheon-base-v0.26.7` through official Foundation assets before consuming this release.
