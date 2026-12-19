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

## Remaining

- Ops must lock and rebuild `pantheon-base-v0.26.4` through official Foundation assets before consuming the hardening.
- Maintainer final sign-off on accepted risks (S3 provider compatibility range, objectKey download authorization contract, legacy ModeLoader fail-safe compat) remains pending.
