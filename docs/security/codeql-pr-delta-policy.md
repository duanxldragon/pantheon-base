---
title: CodeQL PR Delta Gate Policy
doc_type: Remediation
layer: platform
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/security/codeql-baseline.md
---

# CodeQL PR Delta Gate Policy

## Purpose

The Security Gates workflow blocks pull requests and Merge Queue candidates that introduce or reintroduce new **Critical** or **High** CodeQL findings, while historical findings present in the base branch are compared as existing evidence instead of blocking every PR. Missing, malformed or unreadable data fails closed.

## Fact Source and Identity Matching

- **Base/head:** `pull_request` uses `github.event.pull_request.base.sha` as the base and the PR merge commit analyzed by `codeql-security` (`github.sha`) as head; `merge_group` uses `github.event.merge_group.base_sha` and `github.event.merge_group.head_sha` (and rejects a head SHA that differs from the checked-out commit).
- **SARIF:** `codeql-security` saves the SARIF directory emitted by the pinned `github/codeql-action/analyze` step as the `codeql-sarif` artifact. Both scan jobs set `CODEQL_ACTION_DIFF_INFORMED_QUERIES=false` so base and head are full-repository analyses rather than PR-diff-filtered SARIF. For PR/merge_group candidates, the base SARIF comes from a successful `main` Security Gates run at the exact base commit when available; otherwise an isolated base snapshot job checks out the exact base commit, runs the same pinned CodeQL action/languages/query suite with `upload: never`, and uploads `codeql-base-sarif`. A missing or failed base snapshot fails the gate; it never falls back to an unrelated or newer main commit.
- **Same tool/configuration:** both scan steps pin the CodeQL bundle `v2.27.7` via the action `tools` input, and base/head SARIF must report non-empty matching CodeQL tool versions, query pack/extension versions, rule metadata digest and SARIF category. Missing or mismatched metadata fails closed and requires an approved baseline/config alignment.
- **Alert identity:** primary identity is `ruleId` plus a canonical SHA-256 digest of the sorted SARIF `fingerprints`/`partialFingerprints` entries, which keeps line-number and location shifts from creating false new alerts. A head result without a fingerprint is matched only by an exact normalized path + location + message key; if no unique match exists, the gate fails closed rather than silently exempting the result. Results without a primary location or malformed schema fail closed.
- **Classification:** `existing` (base and head match), `new` (head only), `fixed` (base only), `reintroduced` (new identity present in the approved baseline's `historicalIdentities`), and `unknown` (unmatchable). Both new and reintroduced Critical/High findings block.

## Severity Rules

- Canonical security severity is the numeric SARIF rule property `properties["security-severity"]` (falling back to the result property only when the rule property is absent): `>= 9.0` Critical, `>= 7.0` High, `>= 4.0` Medium, `> 0` Low. Non-numeric labels in SARIF are rejected as `unknown`; the main open-alert API mode accepts only GitHub's normalized `security_severity_level` labels (`critical`/`high`/`medium`/`low`).
- SARIF `defaultConfiguration.level` (`error`/`warning`/`note`) is informational only and never downgrades security severity.
- Missing, non-numeric, or unmappable security severity is `unknown` and fails closed; blocking severity is never downgraded implicitly.
- Critical and High block; Medium and Low are reported without blocking.

## Baseline and Exceptions

- `.github/codeql/baseline.json` records the audited baseline metadata (`generatedAt`, target branch/SHA, CodeQL tool version, query suite, category, languages, rule/result counts, and historical identities). `.github/codeql/exceptions.json` holds exact, time-bound exceptions with `id`, `ruleId`, exact 64-hex `fingerprint`, normalized `path`, `reason`, `owner`, `approver`, `issueUrl`, `createdAt`, and `expiresAt`.
- Exceptions must be exact and audited; wildcards, duplicate ids, missing fields, invalid timestamps, and expired exceptions fail closed. Exceptions cannot mask API failures, missing/invalid SARIF, missing SHAs, config mismatches, unknown severity, or unmatched fingerprints. PR Delta Gate and Main Alert Gate call the same exact exception matcher: main/schedule/dispatch resolves each open alert's SARIF fingerprint from the same run's `codeql-sarif` artifact and applies the same `ruleId + fingerprint + path` match; configured exceptions without an evaluable SARIF artifact fail closed.
- PR/merge_group candidates cannot silently change the baseline or exceptions: the gate checks out the base commit's policy files and fails if the head differs. The first rollout may create the valid baseline and an empty exceptions file as an explicit bootstrap. After that, baseline metadata refresh uses the approved `workflow_dispatch` flow (environment `codeql-baseline-approval` must have `required_reviewers` and `prevent_self_review=true`, approver must be an admin); it does not add exceptions or historical identities. Exact exceptions and `historicalIdentities` additions require a separate maintainer-approved protected-branch/CODEOWNERS-reviewed commit (ordinary PRs remain blocked by the base/head policy diff).
- Each repository owns its own baseline and exceptions; Base and Ops are validated independently.

## Workflow and Failure Handling

- `CodeQL Delta Gate` runs after `codeql-security` on `pull_request`, `merge_group`, `push`, `schedule`, and `workflow_dispatch`. PR/merge_group uses `pr-delta` mode and executes the trusted checker from `base-policy/scripts/check-codeql-pr-delta.mjs`; only the initial approved rollout base commit has a narrowly scoped bootstrap fallback to the candidate checker (subsequent missing base checkers fail closed). main/schedule/dispatch uses `main` mode, which reads open CodeQL alerts through the GitHub API with complete Link-header pagination, bounded retries/timeouts, and fail-closed HTTP/schema handling. Admin branch protection must enforce CODEOWNERS/non-author review for `.github/**` and `scripts/**` so candidates cannot alter gate workflow or checker code.
- `Security Gates` requires successful conclusions from `Dependency Vulnerabilities`, `Secret Scan`, `Workflow Posture`, `CodeQL Security Scan`, and `CodeQL Delta Gate`. No required job may pass through `skipped`, `cancelled`, `timed_out`, `neutral`, or missing results.
- Permissions stay minimal: the delta job reads `contents`, `actions`, and `security-events`; it uses no secrets. `CodeQL Security Scan` keeps `security-events: write` only to upload SARIF to Code Scanning. Fork PRs run under GitHub's read-only PR token boundary and never use `pull_request_target`; API failure on a fork is a fail-closed outcome, not a pass.
- Reports are written as JSON artifacts (`security-codeql-delta-report`) and include repository, event/PR, base/head SHA, tool/rule metadata, counts, exception application, outcome, and sanitized failure reasons. Raw API responses and source snippets are not printed.

## Rollback

Do not delete the gate or make it permanently succeed. Preserve failed reports/evidence; fix matching, API compatibility, or policy configuration first. Any temporary recovery requires explicit maintainer approval, a stated expiry, and a remediation plan; it must not hide API errors or real new Critical/High findings.
