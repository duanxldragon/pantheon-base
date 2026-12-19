# Task Packet: 2026-12-19-base-v0264-patch-release

Publish pantheon-base-v0.26.4 upload Content-Type hardening and Foundation final-closure patch release.

## Goal

Deliver the post-v0.26.3 upload Content-Type hardening, setting audit tenant binding fix, real RustFS 1.1.0 integration tests, final-closure docs and browser Playwright results as immutable `pantheon-base-v0.26.4` Foundation release with Release Gate Summary success, four checksum-valid assets and truthful metadata.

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
- `docs/releases/FOUNDATION_FREEZE_REPORT.md`

## Scope

### In

- Prepare `VERSION` 0.26.4, `CHANGELOG.md`, bilingual release-note index, `RELEASE_NOTES_v0.26.4.md` and cut notes for the post-v0.26.3 hardening patch.
- Record browser Playwright results (upload config/runtime 2/2, low-code generator wizard 5/5) and the MinIO/AWS S3/OSS not-verified status in the Foundation freeze report and closure evidence.
- After merge and `Release Gate Summary` success on the exact release commit, create annotated tag `pantheon-base-v0.26.4`, publish four checksum-valid assets through `foundation-release-cut.yml` and verify them.
- Complete task packet, evidence and review artifacts; run harness/docs checks.

### Out

- Editing already-published v0.26.3 tag/assets or rewriting frozen historical release notes.
- New Base product features beyond the already-merged closure hardening.
- Ops lock/rebuild and Ops O4 resource acceptance.
- Declaring AWS S3/MinIO/OSS or maintainer sign-off as verified/accepted.

## Expected Files

### Create

- `docs/release-notes/RELEASE_NOTES_v0.26.4.md`
- `.harness/evidence/2026-12-19-base-v0264-patch-release/notes/release-notes.md`
- `.harness/evidence/2026-12-19-base-v0264-patch-release/notes/upgrade-notes.md`
- `.harness/evidence/2026-12-19-base-v0264-patch-release/notes/consumer-impact.md`
- `.harness/tasks/2026-12-19-base-v0264-patch-release/manifest.json`
- `docs/harness/tasks/2026-12-19-base-v0264-patch-release.task.md`
- `.harness/evidence/2026-12-19-base-v0264-patch-release/summary.md`
- `.harness/evidence/2026-12-19-base-v0264-patch-release/commands.json`
- `.harness/evidence/2026-12-19-base-v0264-patch-release/review.md`

### Modify

- `VERSION`
- `CHANGELOG.md`
- `docs/release-notes/README.md` / `README.en.md`
- `docs/releases/FOUNDATION_FREEZE_REPORT.md`
- `.harness/evidence/2026-12-19-base-foundation-final-closure/summary.md`
- `.harness/evidence/2026-12-19-base-foundation-final-closure/commands.json`

### Do Not Touch

- Published `pantheon-base-v0.26.3` tag, checksums and release assets.
- Frozen historical release notes.
- `pantheon-ops` source and Ops O4 acceptance records.

## Implementation Notes

- Content-Type hardening, setting audit fix, RustFS tests and closure docs were merged on main in PR #593 after v0.26.3; this patch release packages them into immutable assets.
- Browser Playwright execution on 2026-12-19: upload cases 2/2 PASS against rebuilt preview backend + Vite frontend; low-code generator wizard 5/5 PASS with generator APIs mocked via `page.route`.
- MinIO/AWS S3/OSS remain NOT VERIFIED: MinIO download endpoint returned HTTP 410 and Docker daemon was not running; no AWS/OSS credentials on this host.
- Release materials are prepared in the candidate PR; publication facts are recorded in this evidence after the cut.

## Verification Plan

- Frontend Playwright browser smoke: `system-config.spec.ts -g upload` (2/2), `module-governance.spec.ts` (5/5).
- Docs/harness: `frontmatter-check`, `check-encoding --strict`, `check:structure`, `check:task-packet`, `check-evidence`, `check-review --strict`, `check:ui-quality-gate`, `git diff --check`.
- Publication: `Release Gate Summary` success on exact release commit, annotated tag target commit, GitHub Release with four checksum-verified assets and non-placeholder notes.

## Linkage

- Task ID: 2026-12-19-base-v0264-patch-release
- Task Manifest: `.harness/tasks/2026-12-19-base-v0264-patch-release/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/designs/FOUNDATION_RELEASE_MODEL.md`, `docs/VERSION_MANAGEMENT_GUIDE.md`, `docs/releases/FOUNDATION_FREEZE_REPORT.md`
- Evidence Directory: `.harness/evidence/2026-12-19-base-v0264-patch-release/`
- Review File: `.harness/evidence/2026-12-19-base-v0264-patch-release/review.md`

## Evidence Required

- Browser Playwright command results, harness/docs check results, Release Gate Summary result, tag/asset checksum output, release readiness review.

## Human Gates

- Maintainer instruction: complete remaining Foundation closure items including v0.26.4 patch release and browser acceptance.
- Maintainer final sign-off on accepted risks (S3 provider compatibility range, objectKey download authorization contract, legacy ModeLoader fail-safe compat) remains separate and pending.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Release materials prepared
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] Browser verification run and recorded
- [x] Tag and four official assets published
