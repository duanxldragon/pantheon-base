---
title: Base SonarCloud 问题清零、PR 门禁对齐与 README 实态同步
doc_type: Remediation
layer: platform
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/QUALITY_AND_SECURITY_STRATEGY.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
---

# Task Packet: 2026-12-15-base-sonar-zero-dependabot-docs

## Goal

将 `pantheon-base` main 分支 SonarCloud 未解决 issue 清零（当前 7 个 CODE_SMELL），把 Release Gate 的 SonarCloud 检查收紧为 BUG/VULNERABILITY/CODE_SMELL 全零，补齐 Dependabot PR 的 SonarCloud secret/配置以处理遗留开放 PR，并同步更新 README、STATUS、质量策略等文档以反映当前真实发布与门禁状态。

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `not-required`
- Release Requirement: `none`

## Dependency Layers

- `platform`（共享 GraphStage/壳层 UI、发布门禁与文档）
- `system/iam`（仅角色成员统计测试可读性重构，无行为变化）

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: ui-runtime / ci-workflow
- Coverage Dimensions:
  - behaviour
  - architecture-fitness
  - maintainability

## Contract Anchors

- `AGENTS.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/QUALITY_AND_SECURITY_STRATEGY.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- 修复 SonarCloud main 上 7 个 issue：
  - `GraphNode.tsx` 两处 `role="group"` 改为语义 `<article>`；
  - `GraphStage.tsx` 缩放工具条 `role="group"` 改为 `role="toolbar"`，嵌套三元拆为显式分支；
  - `AppLayout.tsx` 工作区切换容器移除 `role="group"`，可访问名称移到 `Radio.Group`；
  - `workspace/registry.ts` 路径去尾斜杠正则改为循环；
  - `role_member_count_test.go` 拆分 setup/engine/assert helpers，降低认知复杂度。
- 增加 `colorMode.test.ts` 环境边界与系统媒体监听测试，确保前端覆盖阈值通过（解决 Dependabot 前端依赖 PR 的 Frontend Unit Tests 失败）。
- Release Gate 的 SonarCloud 检查从“BUG/VULNERABILITY 阻塞 + CODE_SMELL advisory”收紧为三类未解决 issue 均须为 0；SonarCloud 工作流为 `SONAR_HOST_URL` 添加默认 `https://sonarcloud.io`。
- 通过 GitHub Dependabot secrets 配置 `SONAR_TOKEN`/`SONAR_HOST_URL`，使 Dependabot PR 的 SonarCloud Code Analysis 可执行；随后更新/合并开放的 Dependabot PR（#556/#557/#558）。
- 更新 `README.md`、`README.en.md`、`docs/README.md`、`docs/README.en.md`、`.harness/STATUS.md`、`docs/designs/QUALITY_AND_SECURITY_STRATEGY(.en).md`，反映 v0.24.1 真实发行状态、GraphStage 能力、Go 1.26.11、实际 ruleset 必需检查、SonarCloud 零 issue 策略与 Dependabot 现状。

### Out

- 不修改后端业务逻辑、API、数据库迁移、权限、菜单、审计或 i18n 合同。
- 不改变 GraphStage 公开 API、设计 Token 或视觉布局。
- 不为 Sonar 规则添加 `NOSONAR`/eslint disable/ts-ignore 等抑制。
- 不合并或关闭与本次质量目标无关的维护者事项（历史 in-progress 任务验收等）。

## Expected Files

### Create

- `.harness/tasks/2026-12-15-base-sonar-zero-dependabot-docs/manifest.json`
- `docs/harness/tasks/2026-12-15-base-sonar-zero-dependabot-docs.task.md`
- `.harness/evidence/2026-12-15-base-sonar-zero-dependabot-docs/{summary.md,commands.json,review.md}`

### Modify

- `frontend/src/components/graph/GraphNode.tsx`
- `frontend/src/components/graph/GraphStage.tsx`
- `frontend/src/core/layout/AppLayout.tsx`
- `frontend/src/core/workspace/registry.ts`
- `frontend/tests/unit/core/theme/colorMode.test.ts`
- `frontend/tests/unit/core/workspace/registry.test.ts`
- `backend/modules/system/iam/role/role_member_count_test.go`
- `.github/workflows/sonarcloud.yml`
- `.github/workflows/release-gate.yml`
- `tests/scripts/release-gate-workflow.test.mjs`
- `README.md` / `README.en.md`
- `docs/README.md` / `docs/README.en.md`
- `docs/designs/QUALITY_AND_SECURITY_STRATEGY.md` / `.en.md`
- `docs/harness/tasks/2026-12-15-base-graphstage-fit-view.task.md`
- `.harness/STATUS.md`
- `.harness/TASK_INDEX.md`

### Do Not Touch

- 后端业务代码、迁移、权限/菜单/审计/i18n 契约
- 历史归档与已发布 release notes/assets
- `pantheon-ops` 仓库

## Implementation Notes

- 不通过 suppression 规避 Sonar；`role="group"` 改为更合适语义元素/角色，嵌套三元拆为 `if/else`，正则改为线性循环，Go 测试按 fixture/engine/assert helpers 拆分。
- `colorMode.ts` 覆盖率分支：覆盖无 document、无 matchMedia addEventListener、stored/ system/ unstored 媒体变化路径；当前本地 colorMode branch coverage 91.83%（阈值 70%）。
- GitHub `solo dev merge rules` 实际 required checks 为 `Quality Gates`、`Security Gates`、`Unit Tests`、`CI Summary`；SonarCloud Code Analysis 由 sonarcloud.yml 执行并作为 Release Gate 依据。
- Dependabot PR 不能读取普通 Actions secrets，需配置 `--app dependabot` secrets；配置后重跑/更新分支验证。

## Verification Plan

- Visual evidence exemption: `governance-only`（`noRenderedSurfaceChanged=true`；仅替换 ARIA 语义元素/角色与拆分渲染分支，className、DOM 视觉结构与样式均未变化；仍需维护者验收）。
- `cd frontend && npm run type-check && npm run lint && npm run test:unit:coverage && npm run build && npm run build:lib`
- `cd backend && go test ./modules/system/iam/role/...`
- `npm run check:docs-frontmatter && npm run test:docs-frontmatter && npm run check:doc-links && npm run check:doc-inventory`
- `npm run check:task-packet && npm run check:harness-evidence && npm run check:harness-review && npm run check:harness-runtime-evidence`
- GitHub PR checks（含 SonarCloud Code Analysis）+ main SonarCloud API 查询 unresolved issues = 0
- 处理并验证 Dependabot PR #556/#557/#558

## Acceptance Criteria

- A1 SonarCloud main 分支 unresolved BUG/VULNERABILITY/CODE_SMELL = 0，Quality Gate OK，且 Release Gate 强制零 issue。
- A2 前端 44 测试文件 / 293 用例与覆盖率阈值通过；type-check/lint/build/build:lib 通过。
- A3 角色成员统计测试行为保持不变，Go 测试通过。
- A4 Dependabot PR #556/#557/#558 的检查可正常通过并完成合并（或给出明确阻塞原因）；无遗留非 Dependabot 开放 PR。
- A5 README/STATUS/质量策略文档与当前版本、能力、Go 版本、ruleset 与 Sonar 策略一致。

## Linkage

- Task ID: `2026-12-15-base-sonar-zero-dependabot-docs`
- Task Manifest: `.harness/tasks/2026-12-15-base-sonar-zero-dependabot-docs/manifest.json`
- Evidence Directory: `.harness/evidence/2026-12-15-base-sonar-zero-dependabot-docs/`
- Review File: `.harness/evidence/2026-12-15-base-sonar-zero-dependabot-docs/review.md`
- Plan References: `docs/designs/QUALITY_AND_SECURITY_STRATEGY.md`, `docs/designs/FOUNDATION_RELEASE_MODEL.md`
- OpenSpec Change: none
- Superpowers Plan: none

## Evidence Required

- commands.json（Sonar API zero issue、coverage/build/lint、Go test、docs/harness checks、Dependabot PR 结果）
- summary.md（修复项、文档同步、PR 处理结果、剩余 gap）
- review.md（独立 findings-first L2 review）

## Human Gates

- 维护者确认 SonarCloud 零 issue 与文档同步结果。

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] Dependabot PRs handled
- [x] Maintainer acceptance recorded 2026-12-19 in task closeout (completed)
