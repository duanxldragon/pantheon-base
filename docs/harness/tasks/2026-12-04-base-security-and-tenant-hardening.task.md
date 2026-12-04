---
title: Harden multi-tenant isolation, DataScope, health probes and maintenance locks in Base
doc_type: Acceptance
layer: system/iam
status: Archived
updated_at: 2026-12-04
linked_contracts:
  - docs/contracts/SYSTEM_AUTH_CONTRACT.md
  - docs/contracts/SYSTEM_IAM_CONTRACT.md
  - docs/contracts/PLATFORM_CONTRACT.md
---

# Task Packet: 2026-12-04-base-security-and-tenant-hardening

## Goal

Fix the high-value multi-tenant, DataScope, health probe, session filter and distributed maintenance defects found during the 2026-12-04 global Base review without large-scale refactoring, ahead of the Plan B Foundation release.

## Primary Layer

system/iam

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `system/auth`
- `system/iam`
- `platform`
- `lowcode`

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: auth-security
- Portable Failure Class: security-boundary-gap
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - maintainability
  - architecture-fitness
  - runtime-quality

## Contract Anchors

- `AGENTS.md`
- `docs/contracts/SYSTEM_AUTH_CONTRACT.md`
- `docs/contracts/SYSTEM_IAM_CONTRACT.md`
- `docs/contracts/PLATFORM_CONTRACT.md`

## Scope

### In

- Mount `PlatformCapabilityMiddleware()` on `lowcode/generator` and `lowcode/dynamicmodule` routes.
- Propagate `tenant.FromGin(c)` and `s.Scoped(...)` in `CleanupLoginLogs` and `CleanupHistoricSessions`.
- Enforce DataScope checks on single-user and batch user endpoints (`GET/PUT/DELETE/reset-password/batch-*`).
- Scope the 4 platform `system_setting` queries (`platform.tenant_mode`, `audit.security_event_retention_*`) to `tenant_id = 0`.
- Split `/healthz` (liveness) and `/readyz` (readiness) while keeping `/api/v1/health`, and align `k8s/backend/deployment.yaml` probe paths.
- Fix admin session client filter query bug, `DataScopeMiddleware` multi-role `custom`+`dept` union & empty-role fail-closed default, add Redis distributed lock to `pkg/maintenance`, remove write side-effect from `DashboardService.GetSummary`, configure OTLP propagator/options, and close `database.RDB` during graceful shutdown.

### Out

- Large-scale Base refactoring or module re-architecture.
- General-admin feature backlog (tracked in `2026-12-04-base-general-admin-backlog`).

## Expected Files

### Create

- `.harness/evidence/2026-12-04-base-security-and-tenant-hardening/summary.md`
- `.harness/evidence/2026-12-04-base-security-and-tenant-hardening/review.md`

### Modify

- `backend/modules/lowcode/generator/module.go`
- `backend/modules/lowcode/dynamicmodule/module.go`
- `backend/modules/auth/login/login_handler.go`
- `backend/modules/auth/session/session_service.go`
- `backend/modules/auth/security/security_service.go`
- `backend/modules/system/system_modules.go`
- `backend/modules/system/iam/user/user_handler.go`
- `backend/internal/middleware/data_scope_middleware.go`
- `backend/modules/platform/routes.go`
- `backend/modules/platform/health.go`
- `backend/modules/platform/dashboard_service.go`
- `backend/pkg/maintenance/maintenance.go`
- `backend/pkg/telemetry/tracer.go`
- `backend/pkg/database/redis.go`
- `backend/cmd/server/main.go`
- `k8s/backend/deployment.yaml`

### Do Not Touch

- Published Foundation releases, historical migrations, and unrelated UI modules.

## Implementation Notes

- Minimal Complexity Rung: reuse existing `PlatformCapabilityMiddleware`, `tenant.FeatureFlagSettingKeyReader`, `s.Scoped`, and `DataScopeMiddleware` helpers.
- Changes feed into the next Foundation release consumed by `pantheon-ops:2026-12-04-ops-base-plan-b-consumption`.

## Verification Plan

### Backend

- Configured Windows MinGW + CGO `go test -race ./...` with multi-tenant regression tests for lowcode isolation, cleanup isolation, user DataScope IDOR prevention, session filters, and health probes.

### Frontend

- `npm run --prefix frontend type-check && npm run --prefix frontend build`

### Browser / Smoke

- `npm run --prefix frontend test:smoke:tenant && npm run --prefix frontend test:smoke:system`

### Runtime Evidence

- Isolated MySQL (`multi` mode) and Redis multi-tenant verification logs.

## Linkage

- Task ID: 2026-12-04-base-security-and-tenant-hardening
- Task Manifest: .harness/tasks/2026-12-04-base-security-and-tenant-hardening/manifest.json
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: none
- Evidence Directory: .harness/evidence/2026-12-04-base-security-and-tenant-hardening/
- Review File: .harness/evidence/2026-12-04-base-security-and-tenant-hardening/review.md

## Evidence Required

- Command summary with red/green regression tests, isolated multi-tenant runtime log, and security review summary.

## Human Gates

- Security and multi-tenant boundary review before merge; coordinate Foundation release with `2026-12-04-base-ops-workbench-extensions`.

## Sync expectation

- Modify `pantheon-base` first; sync to `pantheon-ops` via official Foundation release (`2026-12-04-ops-base-plan-b-consumption`).

## Foundation Release Handoff

- Shared change owner: `pantheon-base`
- Foundation release required: `yes`
- Consumer sync status: `planned`
- Downstream validation command: `npm run check:business-foundation && npm run check:shared-drift`
- Release/lock stop point: immutable Foundation tag and consumer lock update

## Completion Checklist

- [ ] Layer and boundary declared
- [ ] Contract anchors read
- [ ] Verification run or exception recorded
- [ ] Evidence saved or summarized
- [ ] Review completed
