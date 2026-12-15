---
title: Base GraphStage fitView padding 与布局变化自动适配修复
doc_type: Remediation
layer: platform
status: In Progress
updated_at: 2026-12-15
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
  - docs/designs/FRONTEND_COMPONENT_PLAN.md
---

# Task Packet: 2026-12-15-base-graphstage-fit-view

## Goal

修复共享 `GraphStage` 的两个视口适配问题：`fitView` 使用 React Flow v13 可识别的百分比 padding（`'5%'`），并在 dagre 分层位置变化时自动重新 fit，避免 Ops 模板画布节点贴边、最右 source handle 被裁切及依赖变更后节点出视口；随后发布 `pantheon-base-v0.24.1` 供 Ops 消费并移除临时重挂载 workaround。

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`（部署模板拖拽画布）
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform`（共享 GraphStage / Foundation Release）
- `business/*`（下游 Ops 消费，不在本仓修改）

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: ui-runtime
- Coverage Dimensions:
  - behaviour
  - architecture-fitness
  - maintainability

## Contract Anchors

- `AGENTS.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`
- `docs/designs/FRONTEND_COMPONENT_PLAN.md`
- `docs/VERSION_MANAGEMENT_GUIDE.md`

## Scope

### In

- `FIT_VIEW_OPTIONS.padding` 从数值 `0.2` 改为百分比字符串 `'5%'`（React Flow v13 数字 padding 按像素解析，`0.2` 被 floor 为 `0px`）。
- `GraphStage` 增加布局位置签名；当 dagre/外部提供的节点位置变化时自动执行 fitView，数据文案变化不重置视口。
- 单测覆盖百分比 padding、位置变化重新 fit、数据变化不 fit、`fitView=false` 禁用自动 fit。
- 版本与发布材料：`VERSION`、`CHANGELOG.md`、`docs/release-notes/RELEASE_NOTES_v0.24.1.md`、release notes/upgrade notes/consumer impact 与 L2 任务证据。

### Out

- 不改变 GraphStage 公开类型/导出、不新增依赖。
- 不修改 Ops 业务源码；Ops 消费与移除 workaround 在 pantheon-ops 侧完成。
- 不改后端、数据库、权限、菜单、i18n、审计或既有图交易契约。
- 不处理本任务之外的节点尺寸/布局持久化/缩略图等增强。

## Expected Files

### Create

- `frontend/tests/unit/components/graph/GraphStage.fit.test.tsx`
- `docs/release-notes/RELEASE_NOTES_v0.24.1.md`
- `docs/harness/tasks/2026-12-15-base-graphstage-fit-view.task.md`
- `.harness/tasks/2026-12-15-base-graphstage-fit-view/manifest.json`
- `.harness/evidence/2026-12-15-base-graphstage-fit-view/{summary.md,commands.json,review.md}`
- `.harness/evidence/2026-12-15-base-graphstage-fit-view/notes/{release-notes.md,upgrade-notes.md,consumer-impact.md}`

### Modify

- `frontend/src/components/graph/GraphStage.tsx`
- `VERSION`
- `CHANGELOG.md`
- `docs/release-notes/README.md`
- `docs/release-notes/README.en.md`
- `.harness/TASK_INDEX.md`

### Do Not Touch

- `pantheon-ops` repository sources and lock files (handled in Ops PR)
- published historical release notes/assets/tags
- backend business/auth/migration contracts

## Implementation Notes

- `@xyflow/react@13.1.0` / `@xyflow/system` 的 `parsePadding` 对 number 使用 `Math.floor(padding)` 作为像素值，对百分比字符串按视口尺寸计算；默认值为 `"5%"`。
- 布局签名只包含节点 id 与 x/y，不包含 data，避免节点名称/标签/选择状态变化导致重新 fit；首次 ready 与位置变化触发 fit 动画，ResizeObserver 尺寸变化继续保持 duration 0 的适配。
- 保持 Base/Ops 边界：Base 修复行为并向 Ops 发布不可变资产，不在 Base 复制业务逻辑。

## Verification Plan

### Frontend

- `npm run type-check`
- `npm run lint`
- `npx vitest run tests/unit/components/graph`
- `npm run test:unit`
- `npm run build`
- `npm run build:lib`

### Governance / Release

- `node ../pantheon-harness/scripts/harness/check-method-consumption.mjs --root . --source ../pantheon-harness`
- `npm run check:harness-evidence && npm run check:harness-review && npm run check:harness-runtime-evidence`
- `npm run test:foundation-release`
- PR required checks + Release Gate before Foundation tag/publish
- `release:foundation:cut` / `release:foundation:publish` 通过 Foundation Release Cut workflow 执行并产出 4 个校验资产（bundle/checksum/repo.tar/checksum）

## Acceptance Criteria

- A1 `fitView` 使用 `'5%'` padding，节点与 source/target handle 在 fit 后不贴边/不被裁切。
- A2 布局位置变化（含连线导致的分层移动）触发重新 fit；仅节点 data 变化不触发重新 fit。
- A3 `fitView=false` 不执行自动 fit；现有布局、空/错误态、只读和拖拽行为不回归。
- A4 `type-check`、`lint`、GraphStage 单测、全量单测、`build`、`build:lib` 通过。
- A5 发布 `pantheon-base-v0.24.1`（4 个官方资产 + Release Gate Summary），Ops 可消费并移除 workaround。

## Linkage

- Task ID: `2026-12-15-base-graphstage-fit-view`
- Task Manifest: `.harness/tasks/2026-12-15-base-graphstage-fit-view/manifest.json`
- Evidence Directory: `.harness/evidence/2026-12-15-base-graphstage-fit-view/`
- Review File: `.harness/evidence/2026-12-15-base-graphstage-fit-view/review.md`
- Plan References: workspace docs/ui-ux-overhaul-phase0/04-graphstage-technology-selection.md; workspace docs/ui-ux-overhaul-phase0/07-decision-log.md
- OpenSpec Change: none
- Superpowers Plan: none

## Evidence Required

- commands.json（type-check/lint/graph tests/full unit/build/build:lib/harness checks）
- summary.md（修复说明、验证、release 结果、剩余 gap）
- review.md（独立只读 reviewer findings-first，L2 双视角）
- release notes/upgrade notes/consumer impact（供 release:foundation:cut 使用）

## Human Gates

- 维护者确认 Foundation patch release v0.24.1 发布及 Ops 消费。

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [ ] Foundation Release published
- [ ] Ops consumption verified
