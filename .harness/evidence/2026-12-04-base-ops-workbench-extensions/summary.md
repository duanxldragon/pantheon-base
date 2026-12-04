# Summary: 2026-12-04-base-ops-workbench-extensions

## Outcome
Delivered all Plan B shared operational workbench extension points and visualization/editor primitives on Base without refactoring the shell, ready for official Foundation Release `pantheon-base-v0.20.0`.

## Key Changes
- **Backend contracts (`backend/pkg/contracts/lifecycle.go`, `backend/modules/platform/dashboard_*.go`, `backend/cmd/server/main.go`)**:
  - Added `contracts.RegisterShutdownHook` / `RunShutdownHooks` (reverse-order panic-isolated drain on SIGTERM/SIGINT).
  - Added `contracts.DashboardSectionProvider` / `LoadDashboardSections` (3s per-provider timeout & panic isolation) wired into `DashboardService.GetSummaryForCaller` and removed write side-effect (`CleanupInactiveSessions`) from read path.
  - Added `contracts.RegisterUserStatusChangeHook` / `NotifyUserStatusChange` for cross-layer disabled-user revocation hooks.
- **Frontend visualization & editor primitives (`frontend/src/components/`)**:
  - Added `<ChartBox />` (tree-shaken `echarts/core`, theme/dark-mode/ResizeObserver-aware, accessible fallback summary).
  - Added lazy-loaded `<CodeEditor />` (CodeMirror 6 YAML/JSON/text with copy & syntax validation) and `<CodeDiffViewer />` (Unified/Split diff with sensitive masking); upgraded Base `CodePreview`, `SettingGroupForm` JSON field, and `OperationLogList`.
- **Operational primitives & shell narrow slots**:
  - Upgraded `TaskLogViewer` (pause freeze buffer, follow-tail, level/source filters, copy/download `.log`), `ExecutionStepRail` (human duration + subtitle/error), `ConditionBuilder` (non-HTTPS fallback ID), `TimeRangeFilter` (explicit `dayjs` + custom presets + `common.timeRange.*`).
  - Extended `DashboardOperationalWidget` with optional `render` slot, `ModuleConfig.dashboardConfig.businessFirst`, configurable `homePath`, `LayoutOpenedTabs` refresh-current-tab action, and `registerCommandPaletteProvider` + `ArrowUp`/`ArrowDown`/`Enter` keyboard navigation.

## Verification
- Backend: `go vet ./...`, `go test -race -count=1 ./...` against MySQL 8.0 (`pkg/contracts`, `modules/platform`, full suite).
- Frontend: `npm run type-check`, `npm run lint`, `npm run build` (all 13 prebuild contracts + Vite build; entry bundle `7.01 kB`), `npm run test:unit` (40 files / 264 tests pass).
- Foundation release scripts: `npm run test:foundation-release` (124 pass, 0 fail).
