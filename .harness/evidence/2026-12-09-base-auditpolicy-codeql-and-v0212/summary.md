# Summary: 2026-12-09-base-auditpolicy-codeql-and-v0212

## Background & Scope

Downstream `pantheon-ops` inherited an open CodeQL `go/log-injection` alert (`#65` at `backend/internal/middleware/request_context_middleware.go:28`) because `auditpolicy.Match(c)` returned a lookup `Route` struct populated directly from `c.Request.Method`, and CodeQL Go's `go/log-injection` query does not model custom `strings.Map` closures in `logging.SanitizeLogValue` without explicit `strings.ReplaceAll` CR/LF stripping. Per `Base-first` workspace governance, the root fix is applied in `pantheon-base` and packaged for `pantheon-base-v0.21.2`.

## Remediation Highlights

1. **`backend/pkg/auditpolicy/policy.go` & `policy_test.go`**:
   - Changed `registry.routes` from `map[Route]struct{}` to `map[Route]Route` so `Match(c)` returns the startup-registered `Route` declaration (`registered, ok := registry.routes[lookup]`) on match and zero `Route{}, false` on mismatch, eliminating all dataflow from `c.Request.Method`.
   - Added unit assertions verifying exact registered `Route` return on match and zero `Route{}` return on method mismatch.
2. **`backend/pkg/logging/logger.go`**:
   - Updated `SanitizeLogValue` to strip `\n` and `\r` via `strings.ReplaceAll` prior to `strings.Map` Unicode/control-character scrubbing, preserving byte-identical output while satisfying CodeQL Go's built-in `go/log-injection` sanitizer model.
3. **Release Metadata (`v0.21.2`)**:
   - Bumped `VERSION` to `0.21.2`, added `docs/release-notes/RELEASE_NOTES_v0.21.2.md`, and updated `docs/release-notes/README.md` and `README.en.md`.

## Key Verification

- `go test -v -count=1 ./pkg/auditpolicy/... ./pkg/logging/... ./internal/middleware/...`: PASS.
- `golangci-lint run --timeout=5m --new-from-rev=main ./pkg/auditpolicy/... ./pkg/logging/... ./internal/middleware/...`: `0 issues`.
- All L2 Harness governance gates (`check:docs-frontmatter`, `check:task-packet`, `check:harness-evidence`, `check:harness-review`, `check:harness-adoption`) and independent L2 review passed.

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: auditpolicy/logging CodeQL 污点消除已通过独立评审与定向测试，随 pantheon-base-v0.21.2 发布，pantheon-ops 通过 PR #259（9ccba40c）消费并清零相关 CodeQL/SonarCloud 问题；最终验收随 2026-12-19 维护者收口指令完成。
- Evidence: historical implementation, verification and review artifacts above remain preserved; this closeout updates task lifecycle disposition only.
