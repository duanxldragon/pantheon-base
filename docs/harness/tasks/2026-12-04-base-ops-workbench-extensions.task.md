---
title: Deliver Plan B shared workbench extensions and publish Foundation release
doc_type: Acceptance
layer: platform
status: Archived
updated_at: 2026-12-04
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
---

# Task Packet: 2026-12-04-base-ops-workbench-extensions

## Goal

Provide narrow, non-breaking Base extension points and visualization/editor primitives required by Ops Plan B without refactoring the Base shell, and publish the Foundation release for Ops consumption.

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform`
- `system/config`
- `system/iam`

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: ui-runtime
- Portable Failure Class: architecture-drift
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - maintainability
  - architecture-fitness
  - runtime-quality

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- **Backend graceful shutdown & dashboard hooks**: add `contracts.RegisterShutdownHook` invoked in reverse order during `cmd/server/main.go` graceful shutdown; add optional `contracts.DashboardSectionProvider` to `platform/dashboard` with per-provider error isolation.
- **Dashboard & shell extension points**: add optional `render` slot to `DashboardOperationalWidget` (fallback to list when omitted), support business-first Dashboard layout and business quick-action priority, de-hardcode `/dashboard` home tab and default landing path, and add "Refresh current tab" in `LayoutOpenedTabs`.
- **Shared visualization & editor primitives**: add tree-shaken `echarts/core` wrapped in a theme/dark-mode/ResizeObserver-aware `<ChartBox />`; add lazy-loaded CodeMirror 6 wrapper supporting YAML/JSON/Shell highlighting, validation, and line-level Unified/Split Diff (upgrading Base `CodePreview`, `SettingGroupForm` JSON, and `OperationLogList`).
- **Operational primitives & command palette hardening**: complete `TaskLogViewer` (`paused` freeze, follow-tail, level/source filter UI, copy/download), `ExecutionStepRail` (human-readable duration + subtitle slot), `ConditionBuilder` (non-HTTPS ID fallback), `TimeRangeFilter` (explicit `dayjs` dep + decoupled i18n keys + custom presets), and Command Palette `ArrowUp/ArrowDown` selection + external provider registration.
- **Foundation release**: cut and verify an official Foundation release for downstream `pantheon-ops` consumption (`2026-12-04-ops-base-plan-b-consumption`).

### Out

- Large-scale refactoring of `AppLayout`, router architecture, or Arco Design token system.
- Ops business pages/APIs (owned by `pantheon-ops`).
- Deferred general-admin backlog (tracked in `2026-12-04-base-general-admin-backlog`).

## Expected Files

### Create

- `backend/pkg/contracts/lifecycle.go`
- `frontend/src/components/data-display/ChartBox.tsx`
- `frontend/src/components/operational/CodeEditor.tsx`
- `frontend/src/components/operational/CodeDiffViewer.tsx`
- `.harness/evidence/2026-12-04-base-ops-workbench-extensions/summary.md`
- `.harness/evidence/2026-12-04-base-ops-workbench-extensions/review.md`

### Modify

- `backend/cmd/server/main.go`
- `backend/modules/platform/dashboard_service.go`
- `backend/modules/platform/dashboard_dto.go`
- `frontend/package.json`
- `frontend/src/core/router/types.ts`
- `frontend/src/core/router/defaultPath.ts`
- `frontend/src/core/layout/layoutTabs.ts`
- `frontend/src/core/layout/LayoutOpenedTabs.tsx`
- `frontend/src/core/layout/AppLayout.tsx`
- `frontend/src/modules/platform/Dashboard.tsx`
- `frontend/src/modules/platform/OperationalDashboardWidgets.tsx`
- `frontend/src/components/operational/TaskLogViewer.tsx`
- `frontend/src/components/operational/ExecutionStepRail.tsx`
- `frontend/src/components/operational/ConditionBuilder.tsx`
- `frontend/src/components/patterns/filters/TimeRangeFilter.tsx`
- `frontend/src/modules/lowcode/components/CodePreview.tsx`
- `frontend/src/modules/system/config/setting/SettingGroupForm.tsx`
- `frontend/src/modules/system/audit/OperationLogList.tsx`

### Do Not Touch

- Published tags/assets and historical migrations.

## Implementation Notes

- Depends on `2026-12-04-base-security-and-tenant-hardening` so the Foundation release delivers both security hardening and Plan B extensions together.
- Lazy-load `echarts/core` and CodeMirror 6 so initial login and light admin views keep fast load times.
- Follow `impeccable` and `DESIGN.md` for all new shared primitives; preserve full backward compatibility for existing consumers.

## Verification Plan

### Backend

- Configured Windows MinGW + CGO `go test -race ./...` covering shutdown hook ordering/timeout and DashboardSectionProvider isolation.

### Frontend

- `npm run --prefix frontend type-check && npm run --prefix frontend lint && npm run --prefix frontend build && npm run --prefix frontend test:unit`

### Browser / Smoke

- `npm run --prefix frontend test:smoke:platform && npm run --prefix frontend test:smoke:system`

### Runtime Evidence

- 1440×900 and 390px light/dark screenshots, bundle chunk report, and official release asset SHA256 verification.

## Linkage

- Task ID: 2026-12-04-base-ops-workbench-extensions
- Task Manifest: .harness/tasks/2026-12-04-base-ops-workbench-extensions/manifest.json
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: none
- Evidence Directory: .harness/evidence/2026-12-04-base-ops-workbench-extensions/
- Review File: .harness/evidence/2026-12-04-base-ops-workbench-extensions/review.md

## Evidence Required

- Command summary, light/dark + desktop/mobile screenshots, bundle diff, review summary, and Foundation release asset receipts.

## Human Gates

- Maintainer sign-off on new frontend dependencies (`echarts/core`, CodeMirror 6) and official Foundation release publication.

## Sync expectation

- Required `base -> ops` sync via official Foundation release (`pantheon-ops:2026-12-04-ops-base-plan-b-consumption`).

## Foundation Release Handoff

- Shared change owner: `pantheon-base`
- Foundation release required: `yes`
- Consumer sync status: `planned`
- Downstream validation command: `npm run fetch:base-release -- --release <tag> && npm run rebuild:from-base -- --target .tmp/clean-base-overlay && npm run check:business-foundation && npm run check:shared-drift`
- Release/lock stop point: immutable Foundation tag and Ops consumer lock update

## Completion Checklist

- [ ] Layer and boundary declared
- [ ] Contract anchors read
- [ ] Verification run or exception recorded
- [ ] Evidence saved or summarized
- [ ] Review completed
