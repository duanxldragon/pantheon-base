# Task Packet: 2026-12-19-base-foundation-final-closure

Close the Foundation finalization items FINAL-01..07 on top of published `pantheon-base-v0.26.3`: refresh freeze/tenant/upload docs, archive the independent tenant code/arch review with dispositions, harden upload Content-Type handling, verify real RustFS 1.1.0 S3-compatible integration, and record accepted-risk/deferred verification items for maintainer sign-off.

## Goal

Produce truthful final Foundation closure evidence on top of `pantheon-base-v0.26.3` (`f6ed744c...`) without expanding Base features or marking unverified browser/S3-provider scope as PASS.

## Primary Layer

platform

## Dependency Layers

- `platform`: Base contracts, upload/S3 tests, freeze report, review record, task packet/evidence.
- `business/*`: downstream Ops O4 acceptance remains tracked in Ops independently.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: platform
- Coverage Dimensions:
  - behaviour
  - maintainability
  - runtime-quality
  - method-health

## Contract Anchors

- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/contracts/TENANT_CONTRACT_V1.md`
- `docs/contracts/SYSTEM_CONFIG_CONTRACT.md`
- `docs/designs/UPLOAD_AND_STORAGE_DESIGN.md`
- `docs/designs/MODULE_CONTRACT.md`

## Scope

### In

- FINAL-01: update `docs/releases/FOUNDATION_FREEZE_REPORT.md` with real v0.26.3 release/tag/asset and Ops lock facts.
- FINAL-02: split `TENANT_CONTRACT_V1` §2.7 into Base public capability delivered vs Ops O4 per-resource acceptance.
- FINAL-03: create `docs/reviews/TENANT-CODE-ARCH-REVIEW_2026-12-19.md` with independent review baseline, false-positive dispositions, real findings and verification.
- FINAL-04: record verified tenant `upload.*` override/global runtime setting boundary and objectKey download authorization risk.
- FINAL-05: add and run real RustFS 1.1.0 upload, platform proxied download and cross-tenant denial integration tests; fix Content-Type handling found by review.
- FINAL-06: run Base frontend type-check/lint/build, targeted unit tests and generator smoke; record browser interaction as not executed.
- FINAL-07: create task packet/evidence/review and accepted-risk/deferred list; run harness gates.

### Out

- Publishing a new Foundation release or rewriting immutable v0.26.3 tag/assets.
- New Base product features beyond closure fixes/tests.
- Browser Playwright execution or declaring unverified S3 providers/browser UI as PASS.
- Modifying pantheon-ops product source.

## Expected Files

### Create

- `docs/reviews/TENANT-CODE-ARCH-REVIEW_2026-12-19.md`
- `backend/modules/system/config/setting/upload_s3_real_integration_test.go`
- `.harness/tasks/2026-12-19-base-foundation-final-closure/manifest.json`
- `docs/harness/tasks/2026-12-19-base-foundation-final-closure.task.md`
- `.harness/evidence/2026-12-19-base-foundation-final-closure/{summary.md,commands.json,review.md}`

### Modify

- `docs/releases/FOUNDATION_FREEZE_REPORT.md`
- `docs/contracts/TENANT_CONTRACT_V1.md`, `docs/contracts/TENANT_CONTRACT_V1.en.md`
- `docs/designs/UPLOAD_AND_STORAGE_DESIGN.md`, `docs/designs/UPLOAD_AND_STORAGE_DESIGN.en.md`
- `docs/designs/BACKEND.md`, `docs/designs/FRONTEND.md`
- `backend/pkg/upload/service.go`, `backend/pkg/upload/service_test.go`
- `backend/modules/system/config/setting/setting_handler.go`, `upload_s3_download_authorization_test.go`

### Do Not Touch

- Published `pantheon-base-v0.26.3` tag, checksums and release assets.
- Existing tenant/upload security tests (must not be deleted or weakened).
- `pantheon-ops` source and Ops O4 acceptance records.

## Implementation Notes

- Independent read-only reviewer passed 1 (8 files) and pass 2 (9 files, `APPROVED WITH FINDINGS`). Real findings: hostile Content-Type replay on S3 download and setting audit payload using unbound tenant service. Both fixed and tested; false positives documented.
- Real RustFS 1.1.0 ran on `127.0.0.1:19000` using isolated `.tmp/rustfs/data`; stopped after tests.
- v0.26.3 immutable release assets do not include post-release Content-Type hardening; patch release decision remains with maintainer.

## Verification Plan

- Backend targeted: `go test -count=1 ./pkg/upload ./modules/system/config/setting ./internal/middleware`; real RustFS integration via `PANTHEON_TEST_S3_*`; `go build ./...`; `go vet`.
- Frontend: `npm run type-check && npm run lint && npm run build && npm run test:generator:smoke`; targeted `ProfileCenter` + `useUserList.joinTenant` vitest.
- Docs/harness: frontmatter, encoding strict, `check:structure`, `check:task-packet`, `check:evidence`, `check-review --strict`, `git diff --check`.

## Linkage

- Task Manifest: `.harness/tasks/2026-12-19-base-foundation-final-closure/manifest.json`
- Task ID: `2026-12-19-base-foundation-final-closure`
- OpenSpec Change: none
- Superpowers Plan: none
- Evidence Directory: `.harness/evidence/2026-12-19-base-foundation-final-closure/`
- Review File: `.harness/evidence/2026-12-19-base-foundation-final-closure/review.md`
- Plan References: `docs/contracts/TENANT_CONTRACT_V1.md`, `docs/designs/UPLOAD_AND_STORAGE_DESIGN.md`, `docs/releases/FOUNDATION_FREEZE_REPORT.md`

## Evidence Required

- Commands and results for backend/RustFS/frontend/harness checks; independent review record and dispositions; accepted-risk/deferred list; no unverified item marked PASS.

## Human Gates

- Maintainer final sign-off on accepted risks/deferred items and post-release Content-Type hardening patch release decision.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
