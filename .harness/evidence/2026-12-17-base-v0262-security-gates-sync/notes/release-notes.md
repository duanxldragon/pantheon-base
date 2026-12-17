Pantheon Base v0.26.2 is the security-gates Base-first sync patch release.

- Port the strict Security Gates dependency-scan enforcement to Base: Dependency Vulnerabilities runs on pull_request, merge_group, push, schedule and workflow_dispatch; PR/merge_group are no longer report-only; the summary gate requires success from every required job and fails closed on failure/cancelled/skipped/neutral/missing results.
- Add the shared `scripts/check-security-reports.mjs` strict report gate (govulncheck findings even when the tool exits 0, npm audit high/critical and metadata consistency, OSV per-advisory explicit `called:false` proof; missing/malformed reports fail closed) plus shared workflow/script tests.
- Upgrade vulnerable shared dependencies without ignore rules: Go toolchain `1.26.12`, `golang.org/x/net v0.64.0`, `golang.org/x/crypto v0.60.0`, and frontend lockfile `semver 6.3.2 / 7.8.6` (GHSA-rfgr-cjwv-66j6).
- No business API, database migration, permission, menu, audit or i18n contract changes. Consumers must consume v0.26.2 through official Foundation assets and rebuild; keep Ops overlay `github.com/pkg/sftp` at v1.13.13.
