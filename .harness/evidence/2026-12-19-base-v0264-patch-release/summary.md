# Pantheon Base v0.26.4 patch release

Date: 2026-12-19
Repository: `pantheon-base`
Task: `2026-12-19-base-v0264-patch-release`
Base release: `pantheon-base-v0.26.3` (`f6ed744cf7ea2a067e894e6f1c6a5f0a96229498`)

## Results (pre-publication)

- Prepared patch release metadata for `pantheon-base-v0.26.4`: `VERSION`, `CHANGELOG.md`, bilingual release-note index, `docs/release-notes/RELEASE_NOTES_v0.26.4.md` and cut notes under this evidence directory.
- Scope of the patch: upload Content-Type hardening merged to main in PR #593, setting audit tenant-bound payload fix, RustFS 1.1.0 S3 integration and Content-Type regression tests, Foundation final-closure docs/review/evidence, and browser Playwright results recorded for upload config/runtime (2/2) and low-code generator wizard (5/5).
- Freeze report updated: browser UI verification is recorded as executed; MinIO/AWS S3/OSS remain NOT VERIFIED with the attempted local MinIO result recorded honestly.

## Verification

- Browser Playwright on 2026-12-19: `system-config.spec.ts -g upload` 2/2 PASS against rebuilt local preview backend and Vite frontend; `module-governance.spec.ts` 5/5 PASS (generator APIs mocked via `page.route`).
- Harness/docs checks on the release candidate tree: frontmatter, encoding strict, structure, task-packet, evidence, review strict, ui-quality-gate, `git diff --check`.

## Post-Publication Verification (2026-12-19)

- Release PR #594 squashed to main as `f665212343bf95f3d3b72666f327406f05eecf04`; PR required checks green.
- Release Gate run `50449761322` completed `success`, including `Release Gate Summary` on the exact release commit.
- Annotated tag `pantheon-base-v0.26.4` points to `f665212343bf95f3d3b72666f327406f05eecf04` (tag object `7124b9d5c34e76a855c50cfcf352fb07f80a4641`).
- Foundation publish created GitHub Release `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.4` (published 2026-12-19T06:00:21Z, non-draft, non-prerelease, Latest = v0.26.4) with four assets:
  - `foundation-release-pantheon-base-v0.26.4.tgz` — 49,806,447 bytes, SHA-256 `c901011a303222484f0eb116dcdd4029f09c874488bb1d9fd8a5d3c376e408e4` (local `sha256sum` and sidecar match remote digest)
  - `foundation-release-pantheon-base-v0.26.4.tgz.sha256` — 111 bytes
  - `repo.tar` — 82,821,120 bytes, SHA-256 `4f39cbdeca856c9bf86e970e3568db1bcd5eddf4b74e3eb48a5fe17fba414143` (local `sha256sum` and sidecar match remote digest)
  - `repo.tar.sha256` — 75 bytes
- `publish-foundation-release.mjs --dry-run` passed before real publication; `check-release-assets.mjs --local-only` passed for the local asset set.
- Note: the first local cut invocation through `npm.cmd` truncated multiline notes on Windows; the bundle was removed and rebuilt by invoking the cut script directly with full notes (verified note file sizes: release-notes 1136 B, upgrade-notes 639 B, consumer-impact 732 B) before publication.

## Remaining

- Ops must lock and rebuild `pantheon-base-v0.26.4` through official Foundation assets before consuming the hardening.
- Maintainer final sign-off on accepted risks (S3 provider compatibility range, objectKey download authorization contract, legacy ModeLoader fail-safe compat) remains pending.
