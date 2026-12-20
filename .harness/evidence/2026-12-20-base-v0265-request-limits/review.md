# Review: 2026-12-20-base-v0265-request-limits

Independent read-only reviewer subagent review of branch `feat/base-request-stream-limits` on top of `origin/main` `9d6d58ea7a4cc413e3e63727dc785667a2135180` (`pantheon-base-v0.26.4`). The reviewer inspected the full working-tree diff, ran read-only tests (`go test`, `go test -race`, `go vet`) and the Base harness/document checks, and returned no P0/P1 findings.

## Findings & Resolutions

1. **P2 (documented) — no real `net/http` server regression proving connection read/write deadlines; `ResponseController` deadline errors were ignored.**
   - The middleware path is valid: `RequestContextMiddleware` runs before `OperationLogMiddleware`; Gin's `responseWriter` implements `Unwrap` and the underlying `*http.response` supports `SetReadDeadline`/`SetWriteDeadline`. Deadline setup applies to every registered route that declares `Timeout`.
2. **P2 (resolved) — `operationLogWriter` did not implement `Unwrap()` and could truncate downstream `http.NewResponseController` chains.**
   - Added `Unwrap() http.ResponseWriter` returning the embedded writer; re-ran `go test -race` and `golangci-lint --new-from-rev` (0 issues).
3. **P2 (resolved) — `requestlimits` tests did not cover post-`Seal` registration rejection or `ValidateRoutes` rejection of a declaration missing from the real routes.**
   - Added `TestRegisterRejectsAfterSealAndValidateRoutesRejectsMissingRoute`; re-ran race-enabled tests (PASS).
4. **P2 (resolved) — large upload / long connection routes need an explicit `Timeout`; raising `MaxBodyBytes` alone does not extend the server's 15s ReadTimeout.**
   - Documented in `upgrade-notes.md`, `consumer-impact.md`, `RELEASE_NOTES_v0.26.5.md` and the task packet: Ops streaming routes must declare both `MaxBodyBytes` and `Timeout` where needed.
5. **P2 (resolved) — Base Vite dev proxy did not forward WebSocket upgrades, blocking browser verification of downstream WebSocket features.**
   - Added `ws: true` to the `/api` dev proxy in `frontend/vite.config.ts`; generic Base dev-server behavior only, no production contract change.

## Verified

- Default 10 MiB body cap and 30-second request context timeout remain unchanged for every unregistered route; route policy only relaxes caps up to explicit ceilings (1 GiB / 30 minutes).
- Registry rejects invalid methods/templates/caps/empty policies, duplicate conflicting declarations, post-seal registration, and declarations missing from actual Gin routes; matching uses exact method + route template with no wildcard/static-sibling expansion.
- Startup ordering validates routes and seals the registry alongside the other provider registries; `business_startup_test.go` pins the new ordering.
- No business/CMDB/SSH/SFTP implementation, database migration, permission, menu, audit or i18n contract changes entered Base.
- Release metadata (`VERSION=0.26.5`, CHANGELOG, bilingual release-note index, `RELEASE_NOTES_v0.26.5.md`, cut notes) is internally consistent and keeps publication as pending until verified.

## Verdict

**Approved with documented P2 follow-up** — no P0/P1 blockers; the actionable P2 items were fixed before merge and remaining P2 observation (real net/http connection-deadline regression) is documented as a follow-up.

## Post-Publication Addendum

- PR #597 merged as `767ec3eb13ce33baafb31a30213b16977308039a`; Release Gate run `50573026488` succeeded with `Release Gate Summary` on the release commit.
- Annotated tag `pantheon-base-v0.26.5` (tag object `bee051b41fbf9dc4182af13e1db12ef52e08562f`) points to `767ec3eb13ce33baafb31a30213b16977308039a`.
- GitHub Release published 2026-12-20T03:24:45Z as Latest with four checksum-valid assets: bundle SHA-256 `cac820be2132b3ac4fe466e0b9fdebb4a136c3760595e9b26df7660abdd92bdd`, `repo.tar` SHA-256 `b8da8b6370f784f660ce20aa3b94aa93459c1b60b305f5929b49c37d7ac88f9c`, matching local hashes and sidecars.

## Machine Readable

```json
{
  "taskId": "2026-12-20-base-v0265-request-limits",
  "reviewer": "Independent read-only reviewer subagent",
  "verdict": "approved with documented P2 follow-up",
  "tier": "L2",
  "reviewType": "independent-read-only-subagent",
  "reviewedAt": "2026-12-20",
  "baseCommit": "9d6d58ea7a4cc413e3e63727dc785667a2135180",
  "branch": "feat/base-request-stream-limits",
  "findings": [
    {
      "severity": "P2",
      "status": "documented",
      "summary": "Add a real net/http server regression for connection read/write deadline enforcement"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "operationLogWriter now implements Unwrap() so downstream ResponseController chains stay usable"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Tests added for post-Seal registration rejection and ValidateRoutes missing-route rejection"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Documented that long-running/large-body routes must declare Timeout alongside MaxBodyBytes"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Base Vite dev proxy now forwards WebSocket upgrades (ws: true) for downstream browser verification"
    }
  ],
  "verified": {
    "goTestRace": "CGO_ENABLED=1 go test -race -count=1 ./pkg/requestlimits ./internal/middleware ./cmd/server PASS",
    "golangciLint": "0 issues on changed code",
    "harnessChecks": "frontmatter-check, check-encoding --strict, check:structure, check:task-packet PASS",
    "defaultLimitsPreserved": true,
    "startupValidateAndSealOrdering": true,
    "noBusinessOrContractChanges": true
  },
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-20-base-v0265-request-limits/manifest.json",
    "taskDoc": "docs/harness/tasks/2026-12-20-base-v0265-request-limits.task.md",
    "evidence": ".harness/evidence/2026-12-20-base-v0265-request-limits/commands.json",
    "reviewFile": ".harness/evidence/2026-12-20-base-v0265-request-limits/review.md",
    "changeRef": "none",
    "planRefs": [
      ".harness/tasks/2026-12-20-base-v0265-request-limits/plan.md",
      ".harness/tasks/2026-12-20-base-v0265-request-limits/EXECUTION_QUEUE.md"
    ]
  }
}
```
