---
title: Deferred general-admin capability completion backlog (non-refactoring)
doc_type: Acceptance
layer: system/config
status: Archived
updated_at: 2026-12-04
linked_contracts:
  - docs/contracts/SYSTEM_AUTH_CONTRACT.md
  - docs/contracts/SYSTEM_CONFIG_CONTRACT.md
  - docs/contracts/PLATFORM_CONTRACT.md
---

# Task Packet: 2026-12-04-base-general-admin-backlog

## Goal

Incrementally close the remaining general enterprise admin capability gaps identified in the 2026-12-04 Base review after the Ops Plan B cycle, without large-scale refactoring.

## Primary Layer

system/config

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `deferred`
- Release Requirement: `foundation-release`

## Dependency Layers

- `system/auth`
- `system/iam`
- `system/config`
- `platform`

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: auth-security
- Portable Failure Class: task-boundary-gap
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - maintainability
  - architecture-fitness
  - runtime-quality

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/SYSTEM_AUTH_CONTRACT.md`
- `docs/contracts/SYSTEM_CONFIG_CONTRACT.md`
- `docs/contracts/PLATFORM_CONTRACT.md`

## Scope

### In

- **Stage A (Security & Admin UX polish, low effort / high value)**:
  - `system/auth/mfa` & `SecurityCenter`: MFA self-service bind/unbind/rebind UI, admin MFA reset (with secondary verify & audit), recovery codes, and challenge failure limit.
  - `system/auth`: enforce `security.password_expire_days` in login/auth middleware; add "revoke all other sessions" action; optionally expose a lightweight in-process `UserStatusChangeHook` callback so downstream Ops RBAC sync can accelerate disabled-user grant revocation (while existing `OwnerLifecycleReader` periodic reconcile remains the zero-dependency baseline).
  - Shared Admin UX: pass `viewKey` to `AppTable` on core system lists (User/Role/Menu/Audit) to unlock existing column & density persistence; add `'system'` color mode with `matchMedia` and persist `colorMode`/`language` to backend preferences; make breadcrumbs clickable; add permission-gated PII masking display (email/phone); support optional timezone display in `dateTime.ts`; add remote search to `TenantList` member selector.
- **Stage B (Enterprise admin modules on demand)**:
  - In-app notifications / system announcements & SMTP/Webhook delivery channel (unlocking self-service forgot-password flow).
  - File metadata center built on `pkg/upload` (list, search, quota, orphan cleanup).
  - Async large-file import/export job center (overcoming synchronous 5000-row / 30s CSV cap + XLSX support).
  - API Key / Personal Access Token management (implementing `tenant_plans.max_api_keys`).
  - Generic Cron job scheduler management (`system/job`) with distributed lock.

### Out

- Large-scale refactoring of Base architecture or existing healthy modules.
- Blocking the `2026-12-04` Ops remediation batch or Plan B Foundation release.

## Expected Files

### Create

- Per-slice task packets and evidence directories upon maintainer activation.
- `.harness/evidence/2026-12-04-base-general-admin-backlog/summary.md`
- `.harness/evidence/2026-12-04-base-general-admin-backlog/review.md`

### Modify

- Deferred until Stage A / Stage B slices are activated individually.

### Do Not Touch

- Published Foundation releases, historical migrations, and Ops business overlay files.

## Implementation Notes

- Explicitly scheduled **after** `2026-12-04-base-security-and-tenant-hardening` and `2026-12-04-base-ops-workbench-extensions` per maintainer priority.
- Each Stage B item should be split into an independent L2 packet before coding to keep diffs small, reviewable, and reversible.

## Verification Plan

### Backend

- Per-slice Windows MinGW + CGO `go test -race ./...` upon activation.

### Frontend

- `npm run --prefix frontend type-check && npm run --prefix frontend lint && npm run --prefix frontend build`

### Browser / Smoke

- Affected `test:smoke:system:*` and `test:smoke:platform` suites.

### Runtime Evidence

- Isolated MySQL/Redis runtime logs and 1440×900/390px visual screenshots per activated slice.

## Linkage

- Task ID: 2026-12-04-base-general-admin-backlog
- Task Manifest: .harness/tasks/2026-12-04-base-general-admin-backlog/manifest.json
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: none
- Evidence Directory: .harness/evidence/2026-12-04-base-general-admin-backlog/
- Review File: .harness/evidence/2026-12-04-base-general-admin-backlog/review.md

## Evidence Required

- Slice-level command summaries, visual/runtime evidence, and review records once activated.

## Human Gates

- Maintainer selects which Stage A / Stage B slices to activate after Ops remediation completes.

## Sync expectation

- Deferred until slices ship in future Foundation releases.

## Foundation Release Handoff

- Shared change owner: `pantheon-base`
- Foundation release required: `deferred`
- Consumer sync status: `not-started`
- Downstream validation command: `none`
- Release/lock stop point: maintainer activation gate

## Completion Checklist

- [ ] Layer and boundary declared
- [ ] Contract anchors read
- [ ] Verification run or exception recorded
- [ ] Evidence saved or summarized
- [ ] Review completed
