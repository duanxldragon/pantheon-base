---

title: P5-01 ~ P5-03 GraphStage 复核、公共契约与 Deploy Adapter 核验
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P5-01, P5-02, P5-03
---

# P5-01 ~ P5-03 GraphStage 复核与公共契约

## 1. 现状复核（P5-01，基于 P0-05 证据）

- React Flow 集成：`@xyflow/react@13.1.0` + `@dagrejs/dagre@3.1.5`；`GraphStage.tsx` / `GraphNode.tsx` / `GraphNodeContext.ts` / `layout.ts` / `types.ts` / `graph-stage.css`。
- 节点/边模型：`GraphStageNode`（title/subtitle/code/tags/status/statusLabel/error + 业务 data）、`GraphStageEdge`（source/target/label/status/type/animated）；状态域中立于业务。
- 布局：`layout: 'none' | 'layered'`，dagre LR/TB、node/edge 间距参数；节点位置为视图状态，不持久化。
- FitView：`FIT_VIEW_OPTIONS = { padding: '5%', minZoom: 0.6 }`；初始与布局位置签名变化自动 fit；数据-only 更新保持用户缩放/平移；`fitView=false` 关闭。
- Zoom/Pan：minZoom 0.35 / maxZoom 1.75、zoom 控件 `role="toolbar"`、Pan、Background dots、`showMiniMap`。
- Inspector/插槽：`toolbar`/`legend`/`inspector`/`empty`/`error`/`renderNode` 插槽；`labels` 完整 aria/文案接口。
- 选择/连线/删除/拖拽：受控 `selectedNodeId/EdgeId`、`onNodeSelect/onEdgeSelect/onConnect/onNodeDragStop→onNodesChange/onEdgesDelete→onEdgeDelete`；`readOnly` 禁止编辑。
- 错误处理：`error`/`empty` 插槽；Ops 懒加载 Suspense fallback + ErrorBoundary 降级只读 `TemplateDagCanvas`；Base `--graph-*` Token Light/Dark。
- 历史整改：Base v0.24.0/v0.24.1 + Ops 拖拽画布 + v0.24.1/v0.24.2 消费已验收（见 `GRAPH_CAPABILITY_MATRIX.md`）；**不重复实施**。
- 本轮验证：Base `components/graph/**` 未引入 `modules/business/*` 业务依赖；GraphStage 现有测试 `GraphStage.test.tsx`、`GraphStage.fit.test.tsx`、`layout.test.ts` 保持可用。

## 2. P5-02 公共扩展评估（不一次性实现）

| 候选能力 | 决策 | 理由 / 触发条件 |
|---|---|---|
| Node Palette | **不提升 Base（REJECTED for Base）** | Deploy 工作台已有业务 Palette（`DeployTemplateList` 页面层）；属于业务步骤模型；无跨业务复用证据 |
| Validation Panel | **DEFERRED** | Base 已有 `error` 插槽 + 节点 error/status；Deploy 业务校验文案由 Ops 负责；除非 >=2 业务需要同一面板 API |
| Undo / Redo | **DEFERRED** | 当前无真实业务需求证据；Deploy 使用离散依赖操作/表单保存；若未来需要需独立任务定义历史栈边界（Base 仅图视图/操作栈，不包含业务状态机） |
| 布局持久化 | **REJECTED（当前架构明确不持久化；需产品需求另行批准）** | Base 明确位置为 view state；Deploy 持久化 `stepCode + dependencies[]`，不持久化坐标 |
| Legend | **EXISTING** | `legend` 插槽与 `labels.legend` 已支持；Deploy 已使用 |
| Filters | **DEFERRED** | ArgoCD Flow 保持现有实现（见 P5-04）；无其他业务需求 |
| View Presets | **DEFERRED** | 若未来 ArgoCD 迁移或拓扑场景需要只读 preset，再基于真实需求评估；当前不添加 |
| Editor Extensions | **DEFERRED** | 无具体业务场景；保持契约稳定，避免过度设计 |

**契约结论**：GraphStage 公共 Props/类型保持稳定（本阶段无 breaking change）；扩展必须由真实业务场景驱动并单独任务评审；禁止为“能力齐全”一次性实现候选列表。

## 3. P5-03 Deploy DAG Adapter 架构核验

- 现状：`pantheon-ops/frontend/src/modules/business/deploy/template/DeployGraphAdapter.tsx` 将业务步骤映射为 `GraphStageNode`/`GraphStageEdge`；`DeployTemplateList.tsx` 负责 Palette、Inspector、Toolbar、保存、权限与校验；`TemplateDagCanvas.tsx` 仅作为懒加载/错误降级只读兜底；`dag.ts` 负责业务 DAG 校验（环、重复/空 stepCode、悬空依赖）。
- 边界确认：
  - **Base**：画布、节点/边原语、dagre 布局、视图操作、受控回调、插槽、只读模式、ARIA/Token。
  - **Ops**：部署节点语义、状态映射、业务校验、Inspector 表单、操作面板、执行策略、模板数据持久化。
- 结论：保持现有 Adapter 架构，不把 Deploy Task 生命周期/业务校验迁入 Base；不以新画布替换 GraphStage；后续 P7-03 仅验证并修补缺口。
