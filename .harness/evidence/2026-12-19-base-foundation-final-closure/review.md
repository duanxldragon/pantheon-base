# Review: 2026-12-19-base-foundation-final-closure

Independent read-only review of `pantheon-base` v0.26.3 (`f6ed744cf7ea2a067e894e6f1c6a5f0a96229498`) plus the post-release closure changes. The independent reviewer was a Claude Code headless read-only CLI process (`--model sonnet`, gateway model `deepseek-v4.1-flash`) run twice: pass 1 over 8 files, pass 2 over 9 full files. The primary agent then verified every finding against the complete implementation and added fixes/tests. Detailed archive: `docs/reviews/TENANT-CODE-ARCH-REVIEW_2026-12-19.md`.

## Findings & Resolutions

### P0 / P1

- None remaining.

### P2

1. **Resolved — hostile `Content-Type` replay on S3/local download.** Pass 1 found upload trusted multipart `Content-Type` and S3 proxy replayed object metadata. Fixed with `ContentTypeForExtension` canonical types server-side for upload metadata and local/S3 download headers; non-image downloads force `attachment`; tests `TestServiceStoreIgnoresClientSuppliedContentType`, `TestServeUploadedFileS3_IgnoresHostileObjectContentType` pass.
2. **Resolved — setting audit payload used unbound service.** Pass 2 found `UpdateSettingGroup` called `h.service.BuildAuditPayload` while update used `h.boundService(c)`. Fixed to `h.boundService(c).BuildAuditPayload`; setting package tests pass.
3. **Documented follow-up — legacy `ModeLoader` fail-safe compat.** Business strict routes use `NewStrictSettingModeReader` and fail closed; legacy cached `ModeLoader` still falls back compat on read failure. Recorded as residual risk for maintainer decision in freeze report.
4. **Confirmed architecture condition — `SystemAuthGroup` always mounts `PlatformScopeTenantContextMiddleware`.** Verified `backend/pkg/contracts/route_groups.go`; upload/download routes cannot reach nil tenant context in multi mode. `OpenS3Object` comment corrected to require caller `EnforceTenantObjectScope` and not trust metadata contentType.
5. **Confirmed false positive — `system_user_role` soft delete.** Table columns are `tenant_id/user_id/role_id`; no `deleted_at`/`status`.

### Confirmations

- Business mode read / `Reauthorize` / `Authorize` refresh subject and claim ownership; scope traversal blocked by `normalizeScope` + `NormalizeObjectKey` + `secureJoin` + `filepath.IsLocal`.
- `/system/upload` no Casbin is the locked existing "authenticated is capability" contract; documented as accepted-risk candidate.
- Real RustFS 1.1.0 integration test passes upload, platform proxy download and cross-tenant denial.
- Unverified scope is explicit: browser Playwright interaction, AWS S3/MinIO/OSS real e2e, legacy ModeLoader tightening, post-release patch publication and maintainer sign-off.

## Verdict

**Approved with documented P2 follow-up.** The real code findings are fixed and verified; remaining items are documented P2 follow-up/deferred verification and require maintainer sign-off, not hidden as PASS.

## Machine Readable

```json
{
  "taskId": "2026-12-19-base-foundation-final-closure",
  "reviewer": "independent-read-only-claude-code-cli (pass 2, 9 full files)",
  "verdict": "approved with documented P2 follow-up",
  "tier": "L2",
  "reviewType": "independent-read-only",
  "baseCommit": "f6ed744cf7ea2a067e894e6f1c6a5f0a96229498",
  "branch": "main",
  "findings": [
    {"severity": "P2", "status": "resolved", "summary": "Canonical server-side Content-Type for uploads and local/S3 downloads; hostile Content-Type regression tests pass"},
    {"severity": "P2", "status": "resolved", "summary": "Setting audit payload now uses bound tenant service; setting tests pass"},
    {"severity": "P2", "status": "follow-up", "summary": "Legacy ModeLoader fail-safe compat remains; business strict routes fail closed; maintainer decision documented"},
    {"severity": "P2", "status": "documented", "summary": "Browser Playwright interaction and AWS S3/MinIO/OSS real e2e not executed; recorded as known gaps"},
    {"severity": "P2", "status": "documented", "summary": "Post-release hardening not in immutable v0.26.3 assets; patch release decision pending maintainer"}
  ],
  "verified": {
    "backendUploadSettingMiddlewareTests": "passed",
    "realRustfsUploadProxyDownloadCrossTenantDeny": "passed",
    "frontendTypeCheckLintBuild": "passed",
    "frontendTargetedUnitTests": "11/11 passed",
    "generatorSmoke": "passed",
    "browserPlaywrightExecuted": false
  },
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-19-base-foundation-final-closure/manifest.json",
    "evidence": ".harness/evidence/2026-12-19-base-foundation-final-closure/commands.json",
    "reviewFile": ".harness/evidence/2026-12-19-base-foundation-final-closure/review.md",
    "changeRef": "none",
    "planRefs": [
      "docs/contracts/TENANT_CONTRACT_V1.md",
      "docs/designs/UPLOAD_AND_STORAGE_DESIGN.md",
      "docs/releases/FOUNDATION_FREEZE_REPORT.md"
    ]
  }
}
```
