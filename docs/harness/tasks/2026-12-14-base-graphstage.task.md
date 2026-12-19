---
title: Base GraphStage 图基础设施与 React Flow 引入
doc_type: Remediation
layer: platform
status: Archived
updated_at: 2026-12-19
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
  - docs/designs/FRONTEND_COMPONENT_PLAN.md
---

# Task Packet: 2026-12-14-base-graphstage

## Goal

为 Pantheon 提供域无关的图基础设施：视口、节点/边原语、选择、连线、自动布局、工具栏、图例、Inspector 插槽、只读模式和主题 Token。业务模块只提供节点/边模型与 Inspector，不复制画布实现。

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`（部署模板、执行图、ArgoCD/K8s 只读拓扑）
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform`：共享组件、Token、Foundation Release。
- `business/*`：下游只消费 GraphStage，不把业务状态机放进 Base。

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
- `DESIGN.md` §7（UI/UX 设计约束）
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`
- `docs/designs/FRONTEND_COMPONENT_PLAN.md`

## Scope

### In

- 引入 `@xyflow/react@13.1.0` 与 `@dagrejs/dagre@3.1.5`（精确版本）。
- 新增 `GraphStage`：视口、节点/边、选择、连线、删除边、自动分层布局、工具栏、图例、Inspector 插槽、只读、空/错态、键盘焦点。
- 新增 `--graph-*` Token 家族，浅色/深色一致。
- 单元测试：布局、空态、错误态、非空挂载。
- 视觉验证：1440×900、390×844、浅色/深色，真实 Chromium。
- 导出契约与 Foundation Release 消费说明。

### Out

- 部署模板业务节点、步骤状态、条件/策略、Inspector 表单（属于 Ops）。
- 灰度批次、执行进度、节点级重试/跳过（后端能力缺口）。
- Ops 页面改造与 Foundation 发布执行（发布需维护者授权）。
- 自由布局持久化（后端无坐标字段）。

## Structural Scope

- Affected Subgraph: `components/graph` → `components/index.ts` → `src/index.ts` 公共导出。
- Boundary Crossings: Base 只接受 nodes/edges/labels/slots；不得 import `modules/business/*`。
- Risk Nodes: 新运行时依赖影响所有消费者；默认样式与 Arco/Token 冲突；键盘可达性；bundle 体积。
- Graph Focus: dependency-boundary

## Expected Files

### Create

- `frontend/src/components/graph/GraphStage.tsx`
- `frontend/src/components/graph/GraphNode.tsx`
- `frontend/src/components/graph/layout.ts`
- `frontend/src/components/graph/types.ts`
- `frontend/src/components/graph/graph-stage.css`
- `frontend/tests/unit/components/graph/layout.test.ts`
- `frontend/tests/unit/components/graph/GraphStage.test.tsx`
- `.harness/evidence/2026-12-14-base-graphstage/`

### Modify

- `frontend/package.json`
- `frontend/package-lock.json`
- `frontend/src/components/index.ts`
- `frontend/src/index.css`
- Foundation release notes / consumer impact（发布阶段）

### Do Not Touch

- `pantheon-ops` 业务源码与锁文件。
- `pantheon-base-ui` / `pantheon-ops-ui` 原型工作树。
- 已发布迁移、权限/租户/审计契约。

## Implementation Notes

- GraphStage 使用 React Flow 作为引擎，dagre 作为默认分层布局；不引入 ELK（体积/许可证不划算）。
- 位置只作为视图状态，不持久化；业务图每次从 `stepCode/edge` 重新推导。
- Base 不出现部署/K8s/ArgoCD 业务词；文案通过 `labels` 注入。
- Inspector 作为插槽由业务提供；节点配置不堆在卡片内。
- 只读模式关闭拖拽/连线，保留选择、缩放、适应与键盘焦点。

## Verification Plan

### Frontend

- `npm run type-check`
- `npx vitest run tests/unit/components/graph`
- `npm run build`
- `npm run build:lib`

### Browser / Visual

- 本地预览 `.tmp/graph-stage-preview/index.html`（不进入产品路由）。
- Chromium：1440×900 浅色/深色、390×844 浅色。
- 检查：节点状态色、选中态、边、工具栏、Inspector、空/错态、无 console error。

### Runtime Evidence

- 组件级视觉与构建证据；未连接真实后端/业务数据。真实部署场景验证在 Ops 任务中进行。

## Acceptance Criteria

- A1 GraphStage 可渲染节点/边/状态/工具栏/Inspector，浅色/深色一致。
- A2 支持选择节点、连线创建、删除边、缩放/平移/适应、只读模式。
- A3 dagre 分层对分支 DAG 稳定；空图/未知边不崩溃。
- A4 键盘焦点可见；空/错态可注入；无业务 i18n key。
- A5 单测、type-check、build、build:lib 通过；bundle 影响已记录。
- A6 Foundation Release 后 Ops 可零复制消费（待发布）。

## Linkage

- Task ID: `2026-12-14-base-graphstage`
- Task Manifest: `.harness/tasks/2026-12-14-base-graphstage/manifest.json`
- Evidence Directory: `.harness/evidence/2026-12-14-base-graphstage/`
- Review File: `.harness/evidence/2026-12-14-base-graphstage/review.md`
- Plan References: workspace docs/ui-ux-overhaul-phase0/04-graphstage-technology-selection.md; workspace docs/ui-ux-overhaul-phase0/07-decision-log.md
- OpenSpec Change: none
- Superpowers Plan: none

## Evidence Required

- commands.json：type-check、unit、build、build:lib、screenshot 命令与退出码。
- summary.md：改动、依赖、bundle 影响、视觉证据、剩余 gap。
- review.md：findings-first 自审；独立评审与维护者终验待完成。
- 浏览器截图：1440 浅色/深色、390 浅色。

## Human Gates

- 维护者确认共享依赖与 GraphStage 视觉/交互。
- 维护者授权 Foundation Release 与 Ops 基线切换。

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Implementation complete (component + tokens + tests)
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
- [x] Visual evidence captured
- [x] Foundation Release published
- [x] Ops consumption verified

Closeout (2026-12-19): independent read-only closeout review recorded in `.harness/evidence/2026-12-14-base-graphstage/review.md` (approved with documented P2 follow-up); release facts: pantheon-base-v0.24.0 (Ops PR #266 / f651726a) and fitView follow-up pantheon-base-v0.24.1 (Ops PR #268 / 732747b6).
