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


## Post-Publication Verification (2026-12-25)

- Release PR #603 merged to `main` as `bacc62af86b44d0973001529f23f885342642659`; required checks green.
- Release Gate run `51710701431` completed `success` including `Release Gate Summary` on the release commit.
- Annotated tag `pantheon-base-v0.26.7` (tag object `26cb38c7cc4663c0f22306321ef4f587d43282b8`) points to `bacc62af86b44d0973001529f23f885342642659`.
- GitHub Release `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.7` published 2026-12-25T03:02:55Z, non-draft, non-prerelease, with four checksum-valid assets:
  - `foundation-release-pantheon-base-v0.26.7.tgz` — 49,895,336 bytes, SHA-256 `79d66d246bdaee622c4628183efd894d816acd631b6b07b0b5361bf2ae4ac76c` (matches local hash and sidecar)
  - `foundation-release-pantheon-base-v0.26.7.tgz.sha256` — 111 bytes
  - `repo.tar` — 83,107,840 bytes, SHA-256 `4d8c2faeaa8d82c9767b3628ef2179debd8ec38b8417cc014702fc560d7ad095` (matches local hash and sidecar)
  - `repo.tar.sha256` — 75 bytes
