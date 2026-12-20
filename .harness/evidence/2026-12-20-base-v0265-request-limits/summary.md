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

- Ops must lock and rebuild `pantheon-base-v0.26.5` through official Foundation assets before consuming the requestlimits contract (tracked by Ops task `2026-12-20-ops-v0265-foundation-consume`).

## Post-Publication Verification (2026-12-20)

- Release PR #597 merged to `main` as `767ec3eb13ce33baafb31a30213b16977308039a`; required checks green.
- Release Gate run `50573026488` completed `success` including `Release Gate Summary` on the release commit.
- Annotated tag `pantheon-base-v0.26.5` points to `767ec3eb13ce33baafb31a30213b16977308039a` (tag object `bee051b41fbf9dc4182af13e1db12ef52e08562f`).
- GitHub Release `https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.26.5` published 2026-12-20T03:24:45Z, non-draft, non-prerelease, Latest, with four checksum-valid assets:
  - `foundation-release-pantheon-base-v0.26.5.tgz` — 49,834,942 bytes, SHA-256 `cac820be2132b3ac4fe466e0b9fdebb4a136c3760595e9b26df7660abdd92bdd` (matches local hash and sidecar)
  - `foundation-release-pantheon-base-v0.26.5.tgz.sha256` — 111 bytes
  - `repo.tar` — 82,944,000 bytes, SHA-256 `b8da8b6370f784f660ce20aa3b94aa93459c1b60b305f5929b49c37d7ac88f9c` (matches local hash and sidecar)
  - `repo.tar.sha256` — 75 bytes
