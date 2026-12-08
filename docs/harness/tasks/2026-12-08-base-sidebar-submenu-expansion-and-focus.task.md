---
title: Shared sidebar submenu expansion, keyboard activation, direct-landing highlight, and visibility boundary fixes
doc_type: Remediation
layer: platform
status: Archived
updated_at: 2026-12-08
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
  - docs/designs/ACCESSIBILITY.md
---

# Task Packet: 2026-12-08-base-sidebar-submenu-expansion-and-focus

## Goal

承接下游 `pantheon-ops`（`2026-12-07-ops-deploy-operator-workbench` Follow-up #2）暴露的共享侧栏交互问题：以可路由父菜单（`业务域` `/business/business-scope`、`服务目录` `/business/service-catalog`）与目录型父菜单（`type: 'M'`）为对照样本，修复共享侧栏在鼠标点击与键盘（`Enter` / `Space`）展开、子路由/父路由直达自动展开与单焦点高亮、单有权子项导航降级、无可见子项呈现以及叶子点击重复推栈上的平台层缺陷。

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `deferred`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform`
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
- `docs/designs/ACCESSIBILITY.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- **归属判定与版本差异记录**：确认 `pantheon-ops` 中 `业务域` 与 `服务目录` 的 `type: 'C'` 可路由父菜单 + 子菜单配置符合业务合同；问题根因全部位于 `pantheon-base` 共享侧栏（`v0.20.0` 中 `key="expanded-${menuOpenKeys}"` 导致跳转可路由父项时 `menuOpenKeys=[]` 整棵菜单重挂载瞬时收起；`v0.21.0` HEAD 仍存在可路由父项直达不自动展开/不高亮、嵌套 `<button>` 按 `Enter` 双次触发导致无法键盘展开、单有权子项未按 `pagePermission` 降级导航、空 `type: 'M'` 目录未剔除及叶子点击重复 `navigate` 推栈）。
- **`useLayoutMenu.tsx` / `LayoutSideMenu.tsx` / `AppLayout.tsx` / `index.css`（`platform`）**：
  1. 可路由父项直达或通过 `activeMenu` 命中时，若自身含可见子菜单则自动加入 `menuOpenKeys` 展开，并通过 `app-shell__submenu--self-selected` 与 `aria-current="page"` 提供唯一激活高亮（与子项激活时的单叶子焦点互不重叠）。
  2. 修复 `Menu.SubMenu` 与 `Menu.Item` 内嵌 `<button>` 的键盘 `Enter` 冒泡双触发与叶子点击双次 `navigate` 推栈；为 `.arco-menu-inline-header` / `.arco-menu-item` 补齐 `Space` 键激活支持；同路径无查询参数重复点击不重复推入浏览器历史。
  3. 接入 `isPathAccessible`（套餐权益 + `pagePermission`）：父项自身无权但存在单个或多个有权可见子项时，点击/键盘激活父项自动展开并导航至首个有权子项（不落入 403）；当无可见子项时，有权可路由 `C` 父项退化为无折叠箭头的普通叶子项，无权父项或空 `type: 'M'` 目录节点直接隐藏。
- **单测与真实浏览器验证**：扩充 `frontend/tests/unit/core/layout/useLayoutMenu.test.tsx` 覆盖全部 5 类侧栏行为矩阵，并在真实 Chromium 浏览器验证鼠标/键盘展开、`1440×900` 与 `390×844` 明暗渲染与零控制台错误。

### Out

- 不直接手抄或覆盖下游 `pantheon-ops` 的 `frontend/src/core/layout/*` 共享文件，也不在本次修改 `pantheon-ops/foundation-release.lock.json`（待正式发布下一版 Base Foundation Release 后按标准重建流程消费）。
- 登录页（`frontend/src/modules/auth/login/*`）与系统域后端权限模型。

## Expected Files

### Create

- `docs/harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus.task.md`
- `.harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json`
- `.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/summary.md`
- `.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/commands.json`
- `.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/review.md`

### Modify

- `frontend/src/core/layout/useLayoutMenu.tsx`
- `frontend/src/core/layout/LayoutSideMenu.tsx`
- `frontend/src/core/layout/AppLayout.tsx`
- `frontend/src/core/layout/index.css`
- `frontend/tests/unit/core/layout/useLayoutMenu.test.tsx`

### Do Not Touch

- `frontend/src/modules/auth/login/*`
- 已发布历史 Foundation Release tag 与下游 `pantheon-ops` 锁定共享快照文件。

## Implementation Notes

- 保持 `.app-shell__menu-entry` 按钮节点与计算样式契约（`border: 0`、`background: transparent`、`padding: 0`、`appearance: none`），确保 `check:shell-visual-contract` 与 `shell-visual-contract.spec.ts` 100% 兼容。
- `useLayoutMenu` 新增可选 `isPathAccessible?: (path: string) => boolean`（默认回退至 `isPathEntitled`），保持既有调用方向后兼容。

## Verification Plan

### Backend

- 后端代码零改动。

### Frontend

- `npm run --prefix frontend type-check && npm run --prefix frontend lint && npm run --prefix frontend build && npm run --prefix frontend test:unit`
- `npm run check:ui-quality-gate && npm run check:structure && npm run check:harness-encoding`

### Browser / Smoke

- 使用包含 `业务域` 与 `服务目录` 同构可路由父菜单模型的 Vitest 组件交互测试 + Base 生产构建真实 Chromium desktop（`1440×900` 明/暗）与 mobile（`390×844`）视口侧栏鼠标/键盘展开、loading/empty/error/permission（forbidden 单子项降级与零可见子项隐藏）状态检查及历史栈回退实测。

### Runtime Evidence

- 记录五类行为（鼠标点击展开、键盘 `Enter`/`Space` 展开、子路由与可路由父项直达展开与高亮、单有权子项导航、零可见子项退化/隐藏）及单次 `history` 推栈实测结果与浏览器截图。

## Linkage

- Task ID: 2026-12-08-base-sidebar-submenu-expansion-and-focus
- Task Manifest: .harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: none
- Evidence Directory: .harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/
- Review File: .harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/review.md

## Evidence Required

- 归属分析对比（Base `v0.20.0` 锁定快照 vs Base HEAD vs Ops 菜单配置）、单测输出、前端全套 prebuild 契约门禁、真实浏览器截图与独立评审记录。

## Human Gates

- 维护者最终确认共享侧栏交互体验，并决定何时发布下一版 Foundation Release 供 `pantheon-ops` 升级消费。

## Sync expectation

- Base-first 修复落于 `pantheon-base`；下游 `pantheon-ops` 当前锁定 `pantheon-base-v0.20.0`，待下一正式 Foundation Release 发布后通过 `fetch:base-release` + `rebuild:from-base` 同步消费（严禁跨仓手抄共享文件）。

## Foundation Release Handoff

- Shared change owner: `pantheon-base`
- Foundation release required: `yes`
- Consumer sync status: `deferred-pending-foundation-release`
- Downstream validation command: `npm run fetch:base-release -- --release <next-official-release-tag> && npm run rebuild:from-base -- --target .tmp/clean-base-overlay && npm run check:business-overlay -- --root .tmp/clean-base-overlay && npm run check:shared-drift -- --root .tmp/clean-base-overlay`
- Release/lock stop point: Maintainer authorization required before publishing a new immutable Foundation Release tag and updating `pantheon-ops/foundation-release.lock.json`.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
