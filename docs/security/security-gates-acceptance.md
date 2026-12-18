---
title: Security Gates Acceptance Report
doc_type: Remediation
layer: platform
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/security/codeql-pr-delta-policy.md
  - docs/security/codeql-baseline.md
  - docs/security/merge-queue-validation.md
---

# Security Gates Acceptance Report

## Repositories and final main

- `pantheon-base`: main `f9d1ced032e38cc36270dae97efd0e7eb5f58957` (PR #586).
  - CodeQL delta implementation: PR #581 / #582 (`bc38501f...`, `a2adbbad...`).
  - Main push checks: Security Gates `50204588186` success; Code Quality Gates `50204588041` success; CI `50204588016` success.
- `pantheon-ops`: main `4002dcbf3c3d33b1d147c4c1fc3eda2069e02858` (PR #288).
  - CodeQL delta implementation: PR #284 (`1ed2330f...`).
  - Main push checks: Security Gates `50206399609` success; Code Quality Gates `50206399639` success.

## Final acceptance matrix

Status values: **通过** (evidence present), **未通过** (failed), **环境不适用** (platform limitation; not executed, not claimed as pass).

| Acceptance item | pantheon-base | pantheon-ops | Evidence |
|---|---|---|---|
| PR new Critical blocked | 通过 | 通过 | Base PR #585 run `50201584026`: Delta `154827944933` / Security Gates `154828166596` failed (`newCritical=2`); Ops PR #287 run `50200883617`: Delta `154823906730` / Security Gates `154824492219` failed (`newCritical=2`). |
| PR new High blocked | 通过 | 通过 | Base PR #584 run `50202870226`: Delta `154829769921` / Security Gates `154829873632` failed (`newHigh=2`); Ops PR #286 run `50202975709`: Delta `154830575545` / Security Gates `154830778666` failed (`newHigh=2`). |
| Historical findings do not block all PRs | 通过 | 通过 | Base PR #583 run `50201476287` passed with 9 existing results; Ops PR #285 run `50200746065` passed with 11 existing results including 1 existing High (`existingHighCritical=1`). |
| Fixed/remediation path | 通过 | 通过 | Base PR #584 recovery run `50204279048` and Ops PR #286 recovery run `50204320674` passed after removing vulnerable fixture helpers; automated tests also cover fixed historical alerts. |
| Reintroduced finding blocked | 通过（自动测试） | 通过（自动测试） | `tests/scripts/codeql-pr-delta.test.mjs`: fixed historical alert passes and baseline `historicalIdentities` reintroduction fails with `reintroducedHigh=1`; no current main baseline identity to exercise in a live PR without changing policy. |
| API failure Fail Closed | 通过（自动测试） | 通过（自动测试） | Both repositories' 15/15 test suite covers HTTP 403, 429 exhaustion, 5xx exhaustion, retry bounds, and complete/incomplete pagination. |
| Missing/invalid report data Fail Closed | 通过（自动测试） | 通过（自动测试） | Test suite covers missing/malformed/empty/non-CodeQL SARIF, missing base/head/pr-head SHA, unknown severity, and unmatchable fingerprints. |
| Baseline protection | 通过 | 通过 | Base/head policy diff rejects ordinary PR baseline/exception changes; bootstrap only allows valid baseline plus empty exceptions; test fixture verifies unauthorized changes fail. |
| Exception audit and expiry | 通过 | 通过 | Test suite verifies exact unexpired exception matches only its alert; expired, wildcard, duplicate, and malformed exceptions fail closed. |
| PR Required Check behavior | 通过 | 通过 | Base active ruleset `17011510` requires Quality Gates, Security Gates, Unit Tests, CI Summary; Ops protection requires Quality Gates/Security Gates and ruleset `17011516` requires Docs Governance/Frontend Contract/Backend Tests. L3/L4 runs show failed gates fail the required Security Gates summary. |
| Real `merge_group` trigger | 环境不适用（未验证） | 环境不适用（未验证） | Both repositories are owned by personal account `duanxldragon`; GitHub API rejects `merge_queue` ruleset rules with HTTP 422; no real queue event could be created. See `docs/security/merge-queue-validation.md`. |
| All required checks on `merge_group` | 环境不适用（未验证） | 环境不适用（未验证） | Static compatibility and tests pass, but no real `merge_group` run exists; not claimed as a live pass. |
| Merge Queue positive merge | 环境不适用（未验证） | 环境不适用（未验证） | Queue cannot be enabled on personal-owned public repositories. |
| Merge Queue negative block | 环境不适用（未验证） | 环境不适用（未验证） | Queue cannot be enabled on personal-owned public repositories. |
| Post-fix recovery in queue | 环境不适用（未验证） | 环境不适用（未验证） | L3 PR recovery for the CodeQL gate passed; queue recovery remains unexecuted because L5 is unavailable. |

## Unfinished items and risk acceptance record

1. **L5 platform gap (accepted/deferred):** On 2026-12-18 the maintainer explicitly chose not to create a GitHub organization or transfer the repositories because of management overhead. L5 real Merge Queue validation therefore remains unexecuted and the overall special-project closure is not claimed as fully passed; L6 must retain the `环境不适用` status for queue items until an organization-owned eligible repository is used.
2. **Admin prerequisite / residual risk:** CODEOWNERS/non-author review enforcement for `.github/**` and `scripts/**` is documented in the policy but not configured on these personal repositories. Under the solo-maintainer model, this is retained as an explicit administrator-side residual risk; if collaborators are added, configure protected CODEOWNERS/non-author review so a candidate PR cannot alter gate workflows/checker code.
3. **No security downgrade or bypass:** No gate was removed, no scan was suppressed, no `continue-on-error` gate bypass was added, and the rejected Merge Queue API attempts did not modify rulesets or branch protection settings.

## Evidence locations

- L3 PR reports and closed-test-PR metadata: workspace `.tmp/l3-evidence/`.
- Consolidated execution report: workspace `.tmp/L3-L5-execution-report.md`.
- Live PR/Check evidence: Base PRs #581–#586 and Ops PRs #284–#288 (all #583–#585, #285–#287 closed without merge; #586 and #288 merged as the L4 compatibility PRs).
