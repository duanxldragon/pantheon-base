---

title: P5-04 ArgoCD Resource Flow 差异评估与架构决策
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P5-04
---

# P5-04 ArgoCD Resource Flow 差异评估与架构决策

## 1. 评估对象

- Deploy DAG：`pantheon-base/frontend/src/components/graph/**` + Ops `modules/business/deploy/template/{DeployTemplateList.tsx,DeployGraphAdapter.tsx,dag.ts,TemplateDagCanvas.tsx}`。
- ArgoCD Flow：`pantheon-ops/frontend/src/modules/business/cicd/argocd/ArgoCDResourceFlowGraph.tsx`（388 行）+ `.css`（自建 `FlowNode/FlowEdge/CurveSpec`、绝对定位节点 + SVG 曲线、`ResizeObserver` 重算弯线、`onSelectResource`/`onOpenWorkload` 回调）。
- 证据来源：P0-04/P0-05 源码盘点；当前验证库无 ArgoCD 真实应用/资源数据（基线服务目录/K8s/可观测为 Empty 态），无法产出大量节点性能基准。

## 2. 差异对比

| 维度 | Deploy DAG（GraphStage） | ArgoCD Resource Flow（现状自建） |
|---|---|---|
| 目标 | 编辑工作流（DAG） | 资源拓扑查看（应用 → 资源层级） |
| 主要交互 | 拖拽/连线/删除/节点选择/Inspector 编辑 | 只读节点按钮选中资源、打开 Workload 跳转；无拖拽/连线 |
| 布局 | dagre 分层 DAG（LR/TB） | 自定义资源层级布局（`buildArgoCDFlowLayout`），绝对定位 + SVG 曲线 |
| 节点语义 | 部署步骤（stepCode/status/dependencies） | Kubernetes 资源（kind/name/namespace/health/syncStatus/depth/parentIds） |
| 状态 | 执行状态（GraphStageStatus neutral/pending/running/success/warning/danger/skipped） | Sync/Health 业务语义（healthy/warning/danger/progressing/neutral） |
| 缩放/平移 | FitView、zoom±、Pan、MiniMap、min/max zoom | **无**滚轮缩放/平移预览/搜索定位（当前仅 ResizeObserver 重算） |
| 性能证据 | 模板步骤规模小（测试覆盖拖拽/连线/删除/成环） | **无**大量节点性能基准；自建 SVG 全量重算，未量化 |
| 维护边界 | Base 通用画布 + Ops Adapter/校验/Inspector | Ops 业务模块内自建图（388 行 TSX + CSS） |

## 3. 五个验证问题

1. **GraphStage 是否覆盖现有展示**：部分覆盖（节点/边/只读/选择/插槽/FitView/ARIA），但**不直接覆盖**资源层级布局、资源图标/健康色语义、节点跳转按钮交互、ArgoCD 专用弯线样式；需新增只读 View Preset + 层级布局适配 + 业务节点 renderer。
2. **是否需要只读 View Preset**：若要迁移，需要；当前 GraphStage `readOnly` 可复用，但需要隐藏编辑工具与增加拓扑只读 preset 契约（P5-02 暂缓）。
3. **是否需要保留特殊布局算法**：需要保留/移植 `buildArgoCDFlowLayout` 或其等价资源层级布局策略；GraphStage 的 dagre 布局不等价于 ArgoCD 资源树布局。
4. **性能差异**：无真实数据/基准，**无法证明迁移不会引入性能退化**；需要真实/构造 >=1000 节点基准后才可评估。
5. **迁移维护成本**：迁入 GraphStage 需新增 Base 通用能力（只读 preset/资源层级布局/图标语义适配）或 Ops 复杂 Adapter，且改变已运行交互，维护成本短期显著增加。

## 4. 决策

**P5-04 决策：保留现有 `ArgoCDResourceFlowGraph` Ops 实现，不在本阶段迁移到 GraphStage。**

理由：
- 目标交互与布局语义差异大（资源层级只读 vs 业务 DAG 编辑）；
- 缺乏大量节点性能基准与真实数据验证；
- 强迁会增加 Base 通用能力面或 Ops Adapter 复杂度，并引入回归风险；
- 当前 Ops 自建实现可满足现有 Sync/Health 语义与资源跳转。

**边界约定（避免重复维护通用基础能力）**：
- Base GraphStage 继续负责通用 DAG 画布能力（节点/边/布局/视图操作/选择/插槽/只读/ARIA/Token/Graph 主题变量）；
- Ops `ArgoCDResourceFlowGraph` 仅保留 ArgoCD 特有部分：资源层级布局、SVG 曲线呈现、Sync/Health 语义映射、资源选中/Workload 跳转；
- ArgoCD Flow 当前 CSS 使用 legacy Token（如 `--space-xs`、`--brand-primary`、`--radius-xs`），**P7-06 迁移/核对至 `--ds-*`/`--graph-*`**，不新增第二套主题变量；
- 不将 ArgoCD 业务状态/资源模型迁入 Base。

**重新评估触发条件**：真实 ArgoCD 数据下出现性能瓶颈；或需要统一图形交互（缩放/搜索/定位/只读筛选）且 >=2 业务共享；或 GraphStage 引入稳定的只读拓扑 View Preset 并有性能基准证明。
