---
title: Base 壳层表面层次、表格视图入口与移动端密度视觉打磨
doc_type: Remediation
layer: platform
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - DESIGN.md
  - docs/designs/OPERATIONAL_WORKBENCH_COMPONENTS_DESIGN.md
---

# Task Packet: 2026-12-15-base-ui-polish

## Goal

根据 `impeccable` 视觉审查结论，对 `pantheon-base` 共享后台壳层与列表页进行一轮克制的视觉质量打磨：恢复浅色主题侧栏/登录品牌区的表面层次与品牌锚点，消除表格页孤立的“表格视图”工具栏行，修复顶栏搜索占位截断，并改善移动端工作台 KPI 与列表工具栏密度，同时不改变任何业务契约、API、权限、菜单、i18n 或数据行为。

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`（下次 Foundation release 消费）
- Sync Expectation: `not-required`
- Release Requirement: `none`

## Dependency Layers

- `platform`（共享壳层、登录品牌区、Dashboard、AppTable 视图入口）

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: ui-runtime
- Coverage Dimensions:
  - behaviour
  - architecture-fitness
  - runtime-quality
  - maintainability

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/OPERATIONAL_WORKBENCH_COMPONENTS_DESIGN.md`

## Scope

### In

- 恢复浅色/深色通用的侧栏轻品牌 tint 与边界层次（`color-mix` 使用现有 `--panel-bg-solid`/`--brand-primary`/`--panel-border` token），并给登录品牌面板加入同源轻 tint。
- `AppTable` “表格视图”入口改为紧凑图标按钮（保留 Tooltip 与 aria-label），在列表卡片顶栏右侧与操作按钮并排，取消独立空行。
- 顶栏全局搜索触发器加宽到可完整展示中英文占位与快捷键；1200px 以下断点同步调整。
- 工作台移动端 KPI 改为两列，移动端列表工具栏次要操作（导出/下载模板/导入）压缩为同一行，新增保持主操作行。
- 工作台“待关注事项”零值卡片改用中性表面，图标按语义 tone 着色；保留成功信用例绿色语义。

### Out

- 不修改任何 API、数据库、权限、菜单、路由、i18n key、审计或业务逻辑。
- 不修改 `pantheon-ops` 仓库或未提交 `opsinit` 工作。
- 不更改 v0.24.2 发布材料、VERSION、release notes 或 release gate（由后续发布 PR 处理）。

## Expected Files

### Create

- `.harness/tasks/2026-12-15-base-ui-polish/manifest.json`
- `docs/harness/tasks/2026-12-15-base-ui-polish.task.md`
- `.harness/evidence/2026-12-15-base-ui-polish/summary.md`
- `.harness/evidence/2026-12-15-base-ui-polish/commands.json`
- `.harness/evidence/2026-12-15-base-ui-polish/review.md`
- `.harness/evidence/2026-12-15-base-ui-polish/runtime-verification.txt`
- `.harness/evidence/2026-12-15-base-ui-polish/screenshots/*.png`

### Modify

- `frontend/src/core/layout/index.css`
- `frontend/src/modules/auth/login/components/Login.css`
- `frontend/src/components/data-display/AppTable.tsx`
- `frontend/src/index.css`
- `frontend/src/assets/list-page.css`
- `frontend/src/modules/platform/Dashboard.tsx`
- `frontend/src/modules/platform/Dashboard.css`
- `.harness/TASK_INDEX.md`

### Do Not Touch

- 后端源码、数据库迁移、权限/菜单/i18n/审计契约
- `pantheon-ops` 仓库
- v0.24.2 发布材料/版本文件

## Implementation Notes

- 视觉审查发现：当前 v0.21 compact shell 将侧栏改为纯 `--panel-bg-solid`，同时 `--shell-sider-*` 深色 token 遗留未使用，造成浅色界面层次偏平；历史 2026-12-03 截图存在淡品牌 tint 侧栏。此次使用 6% brand mix 恢复温和品牌锚点，不改变菜单可读性。
- 列表卡片 `> .arco-card-body` 已为 grid；设置卡片 `position: relative`，仅对首子级为 `TableBatchActionBar` 或 `system-list__work-actions` 的卡片将 `.app-table__view-toolbar` 绝对定位到右上操作行，并为操作区预留按钮宽度，避免覆盖操作按钮。
- 移动端将 `ListHeaderActions` 的单个 Arco Space 包装内容改为 flex 行，使三个次要操作均分一行，主操作独立一行；修复 `GovernanceCleanupBar`（操作日志/登录日志）在移动端列布局下继承 `flex-basis: 420px` 造成的大段空白，使其操作行紧凑、无遮挡。
- 工作台 KPI 从 `xs={24}` 改为 `xs={12}`；待关注事项 `security-events` / `org-tasks` 零值 tone 调整为 `neutral`，图标背景随 tone 使用语义 token。

## Verification Plan

- `cd frontend && npm run type-check && npm run lint && npm run build`
- `cd frontend && VITEST_MAX_WORKERS=4 npm run test:unit`
- `cd frontend && npm run check:ui-contract && npm run check:shell-visual-contract && npm run check:contrast`
- Rendered Chromium verification: 1440×900 / 390×844, light/dark, login/dashboard/users/menus/roles/setting/permission; user list loading/empty/error/forbidden states; table settings popover at desktop/mobile; no horizontal overflow and console errors = 0.
- `npm run check:task-packet && npm run check:harness-evidence && npm run check:harness-review && npm run check:ui-quality-gate`

## Acceptance Criteria

- A1 浅色与深色主题下侧栏、登录品牌区具有可见但不喧宾夺主的品牌 tint 和表面层次；文字对比仍满足 WCAG AA 契约。
- A2 用户/角色/菜单等使用 `AppTable` 的列表页不再出现独立“表格视图”空行；紧凑图标按钮可点击、可访问且不与操作按钮重叠。
- A3 1440 宽度下顶栏搜索占位完整显示，无截断；390 宽度下工作台 KPI 为 2×2 且列表工具栏次要操作单行排布。
- A4 工作台待关注事项语义色更克制，零值卡片为中性表面，成功率为绿色语义；交互与数据逻辑不变。
- A5 type-check/lint/build/294 单测/ui contracts/渲染截图证据全部通过；不泄露凭据。

## Linkage

- Task ID: `2026-12-15-base-ui-polish`
- Task Manifest: `.harness/tasks/2026-12-15-base-ui-polish/manifest.json`
- Evidence Directory: `.harness/evidence/2026-12-15-base-ui-polish/`
- Review File: `.harness/evidence/2026-12-15-base-ui-polish/review.md`
- Plan References: `DESIGN.md`, `docs/designs/OPERATIONAL_WORKBENCH_COMPONENTS_DESIGN.md`
- OpenSpec Change: none
- Superpowers Plan: none

## Evidence Required

- commands.json（自动化检查与 browserEvidence 截图矩阵）
- summary.md（修改说明、前后观感差异、验证结果与剩余风险）
- review.md（独立只读评审）
- runtime-verification.txt（Playwright 渲染几何/控制台/主题结果）

## Human Gates

- 维护者已确认 UI 审查方案并要求实施。

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Visual evidence captured
- [x] Evidence saved or summarized
- [x] Review completed
- [x] Maintainer acceptance recorded 2026-12-19 in task closeout (completed)
