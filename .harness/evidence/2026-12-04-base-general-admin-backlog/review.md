# Review: 2026-12-04-base-general-admin-backlog

## Self-review & Boundary Verification
- MFA recovery codes and personal API keys are stored strictly as SHA-256 hashes; plaintext is returned once on generation/creation.
- Migration version `000050_base_v020_admin_extensions` intentionally avoids collisions with downstream `pantheon-ops` migrations (`000032..000047`).
- Self-service notification reads & personal API key endpoints run under `SystemAuthGroup` scoped to `common.GetUserID(c)` + tenant; admin broadcast/files/scheduled jobs run under `SystemProtectedGroup` with Casbin RBAC + audit metadata.
- All 5 frontend locale files stay synchronized and pass `check:i18n-hardcode`, `check:ui-contract`, and 264 unit tests.

## Residual Risk
- Hosted CI smoke and CodeQL gates remain required prior to merge.

## Machine Readable

```json
{
  "taskId": "2026-12-04-base-general-admin-backlog",
  "reviewer": "Primary agent + Base frontend implementer review with MySQL 8.0 CGO race and frontend contract verification",
  "verdict": "approved",
  "decision": "approved",
  "scope": "Stage A security/UX admin enhancements and Stage B tenant-isolated notifications, file assets, API keys, and scheduled jobs",
  "taskManifest": ".harness/tasks/2026-12-04-base-general-admin-backlog/manifest.json",
  "evidenceDir": ".harness/evidence/2026-12-04-base-general-admin-backlog/",
  "summaryFile": ".harness/evidence/2026-12-04-base-general-admin-backlog/summary.md",
  "reviewFile": ".harness/evidence/2026-12-04-base-general-admin-backlog/review.md",
  "changeRef": "none",
  "planRefs": [],
  "findings": [],
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-04-base-general-admin-backlog/manifest.json",
    "evidence": ".harness/evidence/2026-12-04-base-general-admin-backlog/commands.json",
    "evidenceDir": ".harness/evidence/2026-12-04-base-general-admin-backlog/",
    "summaryFile": ".harness/evidence/2026-12-04-base-general-admin-backlog/summary.md",
    "reviewFile": ".harness/evidence/2026-12-04-base-general-admin-backlog/review.md",
    "changeRef": "none",
    "planRefs": []
  }
}
```
