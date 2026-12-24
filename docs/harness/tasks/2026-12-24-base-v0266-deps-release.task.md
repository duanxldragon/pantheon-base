# Task Packet: 2026-12-24-base-v0266-deps-release

Publish `pantheon-base-v0.26.6` dependency maintenance patch release.

## Goal

Package the dependency updates already merged on main after v0.26.5 as immutable `pantheon-base-v0.26.6` Foundation release with Release Gate Summary success, four checksum-valid assets and truthful metadata.

## Primary Layer

platform

## Dependency Layers

- `platform`: Base version/release materials, Release Gate, Foundation Release Cut and release assets.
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

- Prepare `VERSION` 0.26.6, `CHANGELOG.md`, bilingual release-note index, `RELEASE_NOTES_v0.26.6.md` and cut notes for the post-v0.26.5 dependency maintenance patch.
- After merge and `Release Gate Summary` success on the exact release commit, create annotated tag `pantheon-base-v0.26.6`, publish four checksum-valid assets through `foundation-release-cut.yml` and verify them.
- Complete task packet, evidence and review artifacts; run harness/docs checks.

### Out

- Editing already-published v0.26.5 tag/assets or rewriting frozen historical release notes.
- New Base product features or dependency bumps beyond the already-merged post-v0.26.5 commits.
- Ops lock/rebuild and Ops business acceptance.

## Expected Files

### Create

- `docs/release-notes/RELEASE_NOTES_v0.26.6.md`
- `.harness/evidence/2026-12-24-base-v0266-deps-release/notes/release-notes.md`
- `.harness/evidence/2026-12-24-base-v0266-deps-release/notes/upgrade-notes.md`
- `.harness/evidence/2026-12-24-base-v0266-deps-release/notes/consumer-impact.md`
- `.harness/tasks/2026-12-24-base-v0266-deps-release/manifest.json`
- `docs/harness/tasks/2026-12-24-base-v0266-deps-release.task.md`
- `.harness/evidence/2026-12-24-base-v0266-deps-release/summary.md`
- `.harness/evidence/2026-12-24-base-v0266-deps-release/commands.json`
- `.harness/evidence/2026-12-24-base-v0266-deps-release/review.md`

### Modify

- `VERSION`
- `CHANGELOG.md`
- `docs/release-notes/README.md` / `README.en.md`

### Do Not Touch

- Published `pantheon-base-v0.26.5` tag, checksums and release assets.
- Frozen historical release notes.
- `pantheon-ops` source and Ops business acceptance records.

## Implementation Notes

- Dependency updates were merged on main after v0.26.5 in PRs #599 (root dev tooling), #600 (frontend dependencies) and #601 (GitHub Actions pins); this patch release packages them into immutable assets.
- No application behavior, business API, database migration, permission, menu, audit or i18n contract changes.
- Release materials are prepared in the candidate PR; publication facts are recorded in this evidence after the cut.

## Verification Plan

- Docs/harness: `frontmatter-check`, `check-encoding --strict`, `check:structure`, `check:task-packet`, `check-evidence`, `check-review --strict`, `git diff --check`.
- Publication: `Release Gate Summary` success on exact release commit, annotated tag target commit, GitHub Release with four checksum-verified assets and non-placeholder notes.

## Linkage

- Task ID: 2026-12-24-base-v0266-deps-release
- Task Manifest: `.harness/tasks/2026-12-24-base-v0266-deps-release/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/designs/FOUNDATION_RELEASE_MODEL.md`, `docs/VERSION_MANAGEMENT_GUIDE.md`
- Evidence Directory: `.harness/evidence/2026-12-24-base-v0266-deps-release/`
- Review File: `.harness/evidence/2026-12-24-base-v0266-deps-release/review.md`

## Evidence Required

- Harness/docs check results, Release Gate Summary result, tag/asset checksum output, release readiness review.

## Human Gates

- Maintainer instruction: after completing pantheon-ops cleanup, publish a new pantheon-base version and make pantheon-ops consume it.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Release materials prepared
- [ ] Verification run or exception recorded
- [ ] Evidence saved or summarized
- [ ] Review completed
- [ ] Tag and four official assets published
