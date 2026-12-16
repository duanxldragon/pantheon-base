# Task Packet: 2026-12-16-base-design-system-phase8

Pantheon Design System 1.0 Phase 8 final acceptance, report and Phase 6 removal.

## Goal

Complete Design System 1.0 Phase 8: remove the Phase 6 Figma/Pencil task per maintainer instruction, produce the final acceptance matrix and completion report, re-verify token/contrast/UI quality evidence and record Ops inheritance closure without changing product source.

## Primary Layer

platform

## Dependency Layers

- `platform`：Base 设计体系文档、验收矩阵与最终报告。
- `business/*`：Ops Phase 7 业务页面验证证据与继承机制（只读引用）。

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Owner Layer: platform
- Coverage Dimensions:
  - behaviour
  - maintainability
  - method-health

## Contract Anchors

- `AGENTS.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/design-system/audit/TASK_PLAN_REVISION.md`

## Scope

### In

- P8-01 最终验收矩阵（DS-01 ~ DS-06、Phase 0 ~ 8）。
- P8-02 全量 UI/响应式证据最终核验（引用 Ops Phase 7 48 张截图与 manifest）。
- P8-03 Token/对比度/可访问性/UI 质量门禁复核。
- P8-04 Phase 8 完成报告与文档/STATUS 同步。
- P8-05 Ops 真实继承闭环验证（lock / shared-drift / overlay / inheritance contract）。
- P8-06 按维护者指令删除原 Phase 6 Figma/Pencil 任务（DS-05 REMOVED），不保留恢复清单。

### Out

- 产品源码、API、数据库、权限、菜单、i18n、审计、依赖、构建/工作流改动。
- 创建 Figma/Pencil 资产或维护第二套 Token。
- 新 Foundation Release（本阶段为文档验收，不改共享运行时源码）。
- 修改 Ops 业务 WIP。

## Expected Files

### Create

- `docs/design-system/FINAL_ACCEPTANCE.md`
- `docs/design-system/PHASE8_COMPLETION_REPORT.md`
- `.harness/tasks/2026-12-16-base-design-system-phase8/manifest.json`
- `docs/harness/tasks/2026-12-16-base-design-system-phase8.task.md`
- `.harness/evidence/2026-12-16-base-design-system-phase8/{summary.md,commands.json,review.md}`

### Modify

- `docs/design-system/audit/TASK_PLAN_REVISION.md`
- `docs/design-system/audit/TASK_DECOMPOSITION_REVIEW.md`
- `docs/design-system/PHASE7_PREREQUISITE_STATUS.md`
- `.harness/STATUS.md`
- `.harness/TASK_INDEX.md`

### Do Not Touch

- `frontend/**`
- `backend/**`
- Ops product source and uncommitted WIP

## Implementation Notes

- 维护者 2026-12-16 明确删除 Phase 6：Figma 需要付费会员，Pencil 禁用以避免 token 消耗；DS-05 标记 REMOVED，不计入成功/失败项，无恢复任务。
- Phase 7 实景证据位于 `pantheon-ops/.harness/evidence/2026-12-16-ops-design-system-phase7/`，本阶段只读核验并引用。
- Base 为文档验收变更；不改变共享前端/后端源码，因此不产生新的 Foundation Release。

## Verification Plan

- Base：`tokens:check`、`check:design-tokens`、`check:contrast`、`check:ui-contract`、`check:shell-visual-contract`、`check:ui-quality-gate`、定向 Vitest（tokens/layout/ChartBox/CodeDiffViewer/forms/columnFormatters）、`check:docs-frontmatter`、`check:task-packet`。
- Ops：`check:shared-drift`、`check:business-overlay`、`test:business-overlay`、`check:inheritance-contract`、`check:ui-quality-gate`、`check:structure`。

### Acceptance Criteria

- A1 DS-01 ~ DS-04、DS-06 PASS；DS-05 / Phase 6 REMOVED 且无剩余任务行或恢复清单。
- A2 `FINAL_ACCEPTANCE.md` 与 `PHASE8_COMPLETION_REPORT.md` 覆盖 P8-01 ~ P8-06、视觉证据、非阻断说明与继承闭环。
- A3 Base 设计体系 Token/对比度/UI 合同/定向单测通过。
- A4 Ops 继承/overlay/drift/UI quality/structure 复核通过，Phase 7 证据只读引用。
- A5 无产品源码、依赖、后端或 Ops WIP 改动；无凭据；独立评审记录完成。

## Linkage

- Task ID: 2026-12-16-base-design-system-phase8
- Task Manifest: `.harness/tasks/2026-12-16-base-design-system-phase8/manifest.json`
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: `docs/design-system/audit/TASK_PLAN_REVISION.md`
- Evidence Directory: `.harness/evidence/2026-12-16-base-design-system-phase8/`
- Review File: `.harness/evidence/2026-12-16-base-design-system-phase8/review.md`

## Evidence Required

- Base/Ops 命令结果记录与 `FINAL_ACCEPTANCE.md` / `PHASE8_COMPLETION_REPORT.md`。
- Phase 7 48 张截图 manifest 核验摘要。
- 独立只读评审结论。

## Human Gates

- Maintainer instruction 2026-12-16: remove Phase 6 Figma/Pencil task and complete Phase 8 sequentially.

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] STATUS/TASK_INDEX refreshed
