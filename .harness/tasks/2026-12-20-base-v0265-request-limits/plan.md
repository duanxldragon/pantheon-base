# 2026-12-20-base-v0265-request-limits Plan

## Goal

Add a generic, additive route-scoped request-limit contract to Base for streaming business routes and publish `pantheon-base-v0.26.5` for Ops Phase 3 consumption.

## Slices

1. Add `backend/pkg/requestlimits` with immutable startup-declared `MaxBodyBytes`/`Timeout` policies, hard ceilings, route validation, matching and sealing.
2. Integrate `BodySizeLimit` and `RequestContextMiddleware` so only registered routes raise caps and request/read/write deadlines; unregistered routes keep 10 MiB / 30s.
3. Validate and seal declarations at `cmd/server` startup; add regression tests for invalid/duplicate/conflicting policies and middleware behavior.
4. Prepare v0.26.5 release materials and publish a checksum-valid Foundation release; Ops consumes the official asset via foundation-release flow.

## Risk controls

- Hard ceilings prevent declaration mistakes from disabling limits or timeouts.
- Method/template exact matching and wildcard rejection prevent unintended route widening.
- Existing routes keep default limits unless explicitly declared.
- No business functionality or Ops-specific concepts enter Base.
