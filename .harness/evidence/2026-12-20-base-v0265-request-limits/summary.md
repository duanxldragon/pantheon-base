# 2026-12-20-base-v0265-request-limits Summary

## Scope

Add a generic route-scoped request-limit contract to Base so upstream business routes can register bounded large-body or long-running limits without weakening global defaults, and publish `pantheon-base-v0.26.5` for Ops Phase 3.

## Implemented

- Added `backend/pkg/requestlimits` (`policy.go`, `policy_test.go`):
  - exact Gin method/template registration, no wildcards, max 1 GiB body and 30-minute timeout ceilings
  - duplicate identical declarations are idempotent; conflicting declarations and post-Seal registration fail closed
  - `ValidateRoutes`, `Seal`, `Match`, `Snapshot`
- Integrated `BodySizeLimit` to apply a registered route's `MaxBodyBytes` while keeping the 10 MiB default for unregistered routes and the existing unified upload exemption.
- Integrated `RequestContextMiddleware` to use a registered route's `Timeout` for both request context and server read/write deadlines while retaining the 30-second default.
- Wired `requestlimits.ValidateRoutes` and `requestlimits.Seal` into Base startup after route registration, and extended startup ordering tests.
- Added `operationLogWriter.Unwrap()` so downstream `http.ResponseController` chains are not truncated, and enabled WebSocket proxying (`ws: true`) in the Base Vite dev proxy for downstream browser verification.
- Documented that large-body or long-running routes must declare `Timeout` alongside `MaxBodyBytes` when they need to extend the server's 15s/30s timeouts.
- Prepared `VERSION=0.26.5`, changelog, bilingual release-note index entries, `RELEASE_NOTES_v0.26.5.md`, and release-cut notes.

## Verification

- `go test -race -count=1 ./pkg/requestlimits ./internal/middleware ./cmd/server` PASS.
- `golangci-lint run --new-from-rev=origin/main ./...` 0 issues.
- `frontmatter-check`, `check-encoding --strict`, `check:structure`, `check:task-packet` PASS.
- Review: see `review.md`.

## Remaining

- Merge PR, wait Release Gate Summary on merge commit, tag and publish official Foundation v0.26.5 assets; then Ops consumes the official asset.
