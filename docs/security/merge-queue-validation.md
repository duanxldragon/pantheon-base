---
title: CodeQL Merge Queue Validation
doc_type: Remediation
layer: platform
status: Active
updated_at: 2026-12-18
linked_contracts:
  - docs/security/codeql-pr-delta-policy.md
  - docs/security/security-gates-acceptance.md
---

# CodeQL Merge Queue Validation

## Scope

This record covers the Merge Queue compatibility work for `pantheon-base` and the current GitHub environment eligibility result. L4 workflow changes are merged in PR #586 (`f9d1ced032e38cc36270dae97efd0e7eb5f58957`). L5 real queue validation could not be executed because Merge Queue is unavailable to this repository's current owner type; the gap is recorded explicitly and is not reported as a pass.

## Required check matrix

| Required check | Workflow / job | `pull_request` | `merge_group` | Result |
|---|---|---|---|---|
| Security Gates | `.github/workflows/security.yml` / `security-gates` | yes | explicit `checks_requested` | compatible |
| Quality Gates | `.github/workflows/quality.yml` / `quality-gates` | yes | explicit `checks_requested` | compatible |
| Unit Tests | `.github/workflows/ci.yml` / `unit-tests` | yes | explicit `checks_requested` | compatible |
| CI Summary | `.github/workflows/ci.yml` / `ci-summary` | yes | explicit `checks_requested` | compatible |

The required check names above are the active rules from repository ruleset `17011510` (`solo dev merge rules`). Optional workflows such as SonarCloud, Branch Hygiene, and smoke/release workflows are not treated as required.

## L4 compatibility changes

- Added explicit `merge_group: types: [checks_requested]` to `ci.yml`, `quality.yml`, and `security.yml`.
- Changed concurrency grouping to include `workflow + event_name + (pull_request.number || github.sha)` and set `cancel-in-progress` to `github.event_name != 'merge_group'`, so queue candidates cannot cancel each other.
- Guarded `solo-override` summary evaluation to `pull_request` only, preventing a `merge_group` payload from entering the PR-label path.
- Added `tests/scripts/merge-queue-workflow.test.mjs` covering required check names, trigger syntax, and cancellation behavior.
- The compatibility PR passed all required checks and merged as `f9d1ced032e38cc36270dae97efd0e7eb5f58957`.

## CodeQL delta semantics on `merge_group`

The gate uses `github.event.merge_group.base_sha` and `github.event.merge_group.head_sha`, rejects a head SHA that differs from the checked-out commit, and compares full base/head SARIF produced with the same pinned CodeQL bundle/query configuration. Base SARIF is taken from a successful `main` Security Gates run for the exact base commit when available; otherwise it is produced by the isolated base snapshot job with `upload: never`. The trusted checker is executed from `base-policy/scripts/check-codeql-pr-delta.mjs`; only the initial rollout base commit has the narrow bootstrap fallback. A candidate therefore re-runs required checks, including the CodeQL delta gate, on every queue-created temporary merge commit.

## L5 eligibility result and decision

- Repository owner is personal account `duanxldragon` (`type: User`); the account has no organization memberships. Both `pantheon-base` and `pantheon-ops` are public repositories owned by that personal account.
- GitHub Merge Queue is available for public repositories owned by an organization, or private repositories owned by organizations on GitHub Enterprise Cloud.
- Attempts to create/update a repository ruleset containing a `merge_queue` rule using GitHub REST API version `2026-03-10` failed with HTTP 422 `Validation Failed: ["Invalid rule 'merge_queue': "]`.
- No repository ruleset, branch protection rule, or Merge Queue setting was changed by the rejected requests.
- On 2026-12-18 the maintainer decided not to create an organization or transfer the repositories solely for this validation; the L5 platform gap is recorded as accepted/deferred and no real `merge_group` result is claimed.

## Readiness and rollback

The workflow compatibility changes remain in `main`. If the repositories are later moved to an eligible organization, the remaining L5 steps are: add a `merge_queue` ruleset rule targeting `~DEFAULT_BRANCH`, create low-risk test PRs, verify required checks on a real temporary merge commit, verify a controlled merge-group failure blocks merging, fix the condition, and re-enqueue for recovery. Queue enablement can be rolled back by disabling/removing that ruleset; security required checks must not be lowered or removed as a rollback shortcut.
