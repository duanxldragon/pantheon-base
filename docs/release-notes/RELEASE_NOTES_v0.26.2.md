# Pantheon Base v0.26.2

Pantheon Base v0.26.2 is the Security Gates Base-first synchronization patch release.

- Port the strict Security Gates dependency-scan enforcement to Base: Dependency Vulnerabilities runs on every trigger (`pull_request`, `merge_group`, `push`, `schedule`, `workflow_dispatch`); PR/merge_group are no longer report-only; the summary job requires success from every required job and blocks failure/cancelled/skipped/neutral/missing results.
- Add the shared `scripts/check-security-reports.mjs` strict report gate (govulncheck findings even when the tool exits 0, npm audit high/critical and metadata consistency, OSV per-advisory explicit `called:false` proof; missing or malformed reports fail closed) and shared workflow/script tests.
- Upgrade vulnerable shared dependencies without ignore rules: Go toolchain `1.26.12`, `golang.org/x/net v0.64.0`, `golang.org/x/crypto v0.60.0`; frontend lockfile `semver 6.3.2 / 7.8.6`.
- No business API, database migration, permission, menu, audit or i18n contract changes. Consumers must lock and rebuild v0.26.2 through official Foundation assets and keep Ops overlay `github.com/pkg/sftp` at `v1.13.13`.

Upgrade through the verified Foundation assets. See the [release notes](../../.harness/evidence/2026-12-17-base-v0262-security-gates-sync/notes/release-notes.md), [upgrade notes](../../.harness/evidence/2026-12-17-base-v0262-security-gates-sync/notes/upgrade-notes.md) and [consumer impact](../../.harness/evidence/2026-12-17-base-v0262-security-gates-sync/notes/consumer-impact.md).
