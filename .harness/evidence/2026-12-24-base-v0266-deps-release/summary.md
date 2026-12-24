# Pantheon Base v0.26.6 dependency maintenance patch release

Date: 2026-12-24
Repository: `pantheon-base`
Task: `2026-12-24-base-v0266-deps-release`
Base release: `pantheon-base-v0.26.5` (`767ec3eb13ce33baafb31a30213b16977308039a`)

## Results (pre-publication)

- Prepared patch release metadata for `pantheon-base-v0.26.6`: `VERSION`, `CHANGELOG.md`, bilingual release-note index, `docs/release-notes/RELEASE_NOTES_v0.26.6.md` and cut notes under this evidence directory.
- Scope of the patch: dependency updates already merged on main after v0.26.5 (PRs #599 root dev tooling, #600 frontend dependencies, #601 GitHub Actions pins) plus v0.26.5 publication closure docs.
- No application behavior, business API, database migration, permission, menu, audit or i18n contract changes.

## Verification

- Harness/docs checks on the release candidate tree: frontmatter, encoding strict, structure, task-packet, evidence, review strict, `git diff --check`.
- Release Gate Summary, annotated tag and four checksum-valid assets are verified after publication.

## Remaining

- Ops must lock and rebuild `pantheon-base-v0.26.6` through official Foundation assets before consuming this release.
