---
title: CodeQL Baseline Registry
doc_type: Remediation
layer: platform
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/security/codeql-pr-delta-policy.md
---

# CodeQL Baseline Registry

## Current Baseline (Initial Rollout)

- Repository: `pantheon-base`
- Branch: `main`
- Baseline target commit: `be15c0750a9b67f95ffe5a4588104abbfd7c285b`
- Generated/seed date: `2026-12-18T00:00:00Z`
- Tool: CodeQL `2.27.7`
- Query suite: `security-extended`
- Languages: `go`, `typescript`
- SARIF category: `/language:go,typescript`
- Rules: 138; latest main analysis results: 9; open alerts: 0; dismissed high/critical: 8 (all `false positive`; no open High/Critical); fixed alerts: 79.
- Historical identity list: empty in the initial seed; existing findings are matched dynamically from the exact base SHA SARIF. Reintroduced identities can be added only through a separate maintainer-approved protected-branch/CODEOWNERS-reviewed commit; the refresh workflow preserves them unchanged.

The baseline file is `.github/codeql/baseline.json`; exceptions are `.github/codeql/exceptions.json` (currently empty).

## Update Policy

1. Baseline and exception updates are not allowed in ordinary pull requests; the delta gate compares base and head policy files and fails on unauthorized changes.
2. Use the separate `workflow_dispatch` baseline refresh workflow with the protected `codeql-baseline-approval` environment (`required_reviewers` with `prevent_self_review=true`, dispatcher must be an admin, dispatch ref main). The run records the approver, reason, issue reference, exact main SHA, CodeQL analysis counts/category, and updates only baseline metadata; exceptions and `historicalIdentities` are unchanged and require a separate maintainer-approved protected-branch/CODEOWNERS-reviewed commit.
3. Keep historical versions in git and workflow run logs; never store tokens, raw API responses or source snippets in baseline metadata. Admin branch protection must enforce CODEOWNERS/non-author review for `.github/**` and `scripts/**`.
4. If query pack/tool versions change, refresh the baseline/configuration only after review and rerun the PR delta checks.

## Operational Notes

- `main`/`schedule`/`workflow_dispatch` check open CodeQL alerts with complete pagination and fail on unreadable API data, unknown severity, or open High/Critical findings.
- `pull_request` and `merge_group` compare SARIF from the exact base/head SHAs; see `codeql-pr-delta-policy.md` for the matching algorithm and failure semantics.
