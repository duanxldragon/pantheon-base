# Task Packet: 2026-12-20-base-v0265-request-limits

## Goal

Add a generic provider-declared route request-limit contract to Base for streaming business routes and publish `pantheon-base-v0.26.5` for Ops Phase 3 consumption.

## Primary Layer

platform

## Dependency Layers

- `platform`: generic request-limit policy, middleware integration, startup validation and Foundation release publication.

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: platform
- Coverage Dimensions:
  - behaviour
  - architecture-fitness
  - maintainability
  - method-health

## Contract Anchors

- `docs/designs/FOUNDATION_RELEASE_MODEL.md`
- `docs/VERSION_MANAGEMENT_GUIDE.md`

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Scope

### In

- Add `backend/pkg/requestlimits` with bounded, validated and sealed route policies.
- Integrate policies into `BodySizeLimit` and `RequestContextMiddleware` while preserving unregistered-route defaults.
- Validate and seal declarations at Base startup and add tests.
- Prepare v0.26.5 release materials and publish official Foundation assets.

### Out

- Changing defaults for unregistered routes.
- Business/CMDB/SSH/SFTP implementation, database migrations, permissions, menus, audit or i18n changes.

## Expected Files

### Create

- `backend/pkg/requestlimits/policy.go`
- `backend/pkg/requestlimits/policy_test.go`
- `docs/release-notes/RELEASE_NOTES_v0.26.5.md`
- `.harness/evidence/2026-12-20-base-v0265-request-limits/notes/release-notes.md`
- `.harness/evidence/2026-12-20-base-v0265-request-limits/notes/upgrade-notes.md`
- `.harness/evidence/2026-12-20-base-v0265-request-limits/notes/consumer-impact.md`
- `.harness/evidence/2026-12-20-base-v0265-request-limits/commands.json`
- `.harness/evidence/2026-12-20-base-v0265-request-limits/summary.md`
- `.harness/evidence/2026-12-20-base-v0265-request-limits/review.md`

### Modify

- `backend/internal/middleware/operation_log_middleware.go`
- `backend/internal/middleware/body_limit_middleware.go`
- `backend/internal/middleware/body_limit_middleware_test.go`
- `backend/internal/middleware/request_context_middleware.go`
- `backend/internal/middleware/request_context_middleware_test.go`
- `backend/cmd/server/main.go`
- `frontend/vite.config.ts`
- `VERSION`
- `CHANGELOG.md`
- `docs/release-notes/README.md`
- `docs/release-notes/README.en.md`

### Do Not Touch

- Published earlier Foundation tags and release assets.
- Ops business overlay or implementations.
- Migrations, permissions, menus, audit and i18n resources.

## Implementation Notes

- `requestlimits` uses exact Gin method/template matching and rejects wildcards, invalid methods, negative/oversized values and empty policies; hard ceilings are 1 GiB body and 30 minutes timeout.
- Base startup validates every declaration against actual Gin routes and seals the registry.
- `BodySizeLimit` uses a registered route's `MaxBodyBytes`; `RequestContextMiddleware` uses its `Timeout` for both context deadline and server read/write deadlines. Unregistered routes keep 10 MiB and 30 seconds.

## Verification Plan

- `cd backend && go test -count=1 ./pkg/requestlimits ./internal/middleware ./cmd/server`
- `cd backend && golangci-lint run --new-from-rev=origin/main ./...`
- `node scripts/frontmatter-check.mjs && node scripts/harness/check-encoding.mjs --root . --strict && npm run check:structure && npm run check:task-packet`

## Linkage

- Task ID: `2026-12-20-base-v0265-request-limits`
- Task Manifest: `.harness/tasks/2026-12-20-base-v0265-request-limits/manifest.json`
- Evidence Directory: `.harness/evidence/2026-12-20-base-v0265-request-limits/`
- Review File: `.harness/evidence/2026-12-20-base-v0265-request-limits/review.md`
- Plan References: `.harness/tasks/2026-12-20-base-v0265-request-limits/plan.md`, `.harness/tasks/2026-12-20-base-v0265-request-limits/EXECUTION_QUEUE.md`

## Evidence Required

- Targeted Go test, lint, startup-order check and harness/document checks.
- Release materials and published Foundation asset verification.

## Human Gates

- Maintainer confirmed Ops Phase 3 plan may modify `pantheon-base` and requested a Base task when needed.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] Release published and downstream lock recorded
