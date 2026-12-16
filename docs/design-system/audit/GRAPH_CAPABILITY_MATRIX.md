---

title: P0-05 GraphStage 现状专项核验与能力矩阵
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P0-05
baseline: pantheon-base main d54c0412 (v0.24.2); pantheon-ops main 1af44e6e (consumes pantheon-base-v0.24.2)
scope: read-only verification, no code changed
---

# P0-05 GraphStage 现状专项核验与能力矩阵

## 1. 历史整改核实结论（先读历史，禁止重复实施）

| 历史项 | 证据 | 核实结论 |
|---|---|---|
| Base GraphStage Foundation（v0.24.0） | `frontend/src/components/graph/**`（GraphStage/GraphNode/GraphNodeContext/layout/types/graph-stage.css）、`components/index.ts` 导出、`package.json`：`@xyflow/react@13.1.0`、`@dagrejs/dagre@3.1.5`、`--graph-*` Token、task packet `2026-12-14-base-graphstage`、release notes v0.24.0、`.harness/evidence/2026-12-14-base-graphstage/`（commands/review/summary + 3 张浏览器证据 `graph-stage-light-1440.png`、`graph-stage-dark-1440.png`、`graph-stage-light-390.png`） | **已完成并发布**（实现与验收证据齐全）。task packet `status: Active` 属于生命周期标签未归档，不代表功能未完成 |
| Base GraphStage fitView 修复（v0.24.1） | `GraphStage.tsx`：`FIT_VIEW_OPTIONS = { padding: '5%', minZoom: 0.6 }`、`layoutSignature` 变化时自动 fitView、数据更新保持当前视口；`GraphStage.fit.test.tsx`（百分比 padding、位置变化 refit、data 变化不 refit、fitView=false 不自动 fit）；release notes v0.24.1、`.harness/evidence/2026-12-15-base-graphstage-fit-view/` | **已完成并发布**；summary 记录 3 个 graph 测试文件 / 9 用例通过、全量 44 文件 / 290 用例通过、build/build:lib 通过 |
| Ops Deploy 模板拖拽画布（2026-12-14） | `pantheon-ops/frontend/src/modules/business/deploy/template/{DeployTemplateList.tsx, DeployGraphAdapter.tsx, TemplateDagCanvas.tsx, dag.ts}`、task packet `2026-12-14-ops-deploy-template-drag-canvas`（Archived，Closeout `completed`）、`.harness/evidence/2026-12-14-ops-deploy-template-drag-canvas/`（多张 1440/1280/390 浅/深色与 200% 缩放、编辑/只读/错误/Inspector 截图；summary 记录 template-experience 10/10、deploy-pages + credential 19/19、单测与 shared-drift 通过） | **已完成验收**（Closeout 2026-12-15）；Base `GraphStage` 只负责通用画布，Ops 经 Adapter 消费，业务状态/校验/操作留在 Ops |
| Ops 消费 v0.24.1（移除 GraphStage workaround） | task packet `2026-12-15-ops-v0241-graphstage-fit`（Archived）、`.harness/evidence/2026-12-15-ops-v0241-graphstage-fit/`、summary 说明移除 DeployTemplateList 中因 padding 0.2 缺陷添加的 GraphStage 重挂载 workaround | **已完成** |
| Ops 消费 v0.24.2 | task packet `2026-12-15-ops-v0242-foundation-consumption`、`.harness/evidence/2026-12-15-ops-v0242-foundation-consumption/summary.md`（官方 release 资产校验、909 shared files / 899 identical / 10 allowlisted drift、61/61 overlay tests）、Ops `VERSION 0.24.2` 与 git log `1af44e6e feat(ops): consume pantheon-base-v0.24.2` | **已完成**；核对结果：Ops `frontend/src/components/graph/GraphStage.tsx` 与 Base HEAD 文件 SHA256 完全一致 |

结论：**历史 Deploy DAG GraphStage 改造已验收并发布，P5-01/P7-03 不得重复开发；仅做能力复核与真实缺口评估。**

## 2. 能力矩阵

| 能力 | Base GraphStage（`components/graph/*`） | Ops DeployGraphAdapter / Template 工作台 | Ops 只读兜底 `TemplateDagCanvas` | ArgoCD Resource Flow（`ArgoCDResourceFlowGraph.tsx`） |
|---|---|---|---|---|
| 底层技术 | `@xyflow/react` 13.1.0 + `@dagrejs/dagre` 3.1.5 | 透传 Base GraphStage props；Adapter 仅做数据映射 | 自绘 SVG 曲线 + 绝对定位 DOM（非 React Flow） | 自绘 SVG 曲线（`CurveSpec`）+ 绝对定位节点按钮；`ResizeObserver` 重算曲线 |
| 节点模型 | `GraphStageNode`（id、可选 position、data: title/subtitle/code/tags/status/statusLabel/error + 自定义 data、type、draggable、selectable）；`GraphStageStatus`：neutral/pending/running/success/warning/danger/skipped | `DeployGraphAdapter.buildDeployGraphNodes(steps, dagCheck, ...)` 将部署步骤映射为 `step-{index}` 节点，状态/错误/标签由业务提供 | `TemplateDagNode` + `TemplateDagCheck`，只读兜底 | 业务 `ArgoCDResourceTreeNode` → `FlowNode`（kind/name/namespace/health/syncStatus/depth/parentIds）；K8s 资源语义留在 Ops |
| 边模型 | `GraphStageEdge`（id、source、target、label、status: default/active/error/cycle、type、animated） | `buildDeployGraphEdges` 映射依赖边 `edge-{fromIndex}-{toIndex}`，cycle/error 用边状态标记 | `EdgeCurve`（isCycle/isActive） | 业务 `FlowEdge`（tone: healthy/warning/danger/progressing/neutral） |
| 布局 | `layout: 'none' \| 'layered'`；`layout.ts` dagre 分层（LR/TB、nodeWidth/Height、nodeSep/rankSep）；未知/重复边安全处理（`layout.test.ts` 覆盖分支/兄弟/空/重复边/空图） | 使用 `layered`；节点位置只作视图状态，不写回模板字段 | 旧版自算布局（仅作为懒加载/渲染异常 fallback） | 自定义 `buildArgoCDFlowLayout`（资源层级布局，非 DAG） |
| 画布 / 缩放 / 平移 | React Flow 画布；minZoom 0.35 / maxZoom 1.75；zoomIn/zoomOut 控件（`role="toolbar"`）、FitView 按钮、Pan、Background dots、MiniMap（`showMiniMap`） | 复用 Base；toolbar 插槽传入业务工具栏 | 只读展示，无缩放/平移控件 | **无滚轮缩放/拖拽/平移/搜索定位代码**（仅随容器 `ResizeObserver` 重算曲线，节点内按钮可选中/跳转） |
| FitView | 初始与布局签名变化自动 `fitView({ padding: '5%', minZoom: 0.6, duration })`；`fitView=false` 关闭；数据-only 更新保持视口 | 默认开启；连接/删除后因 dagre 位置变化自动重新 fit | N/A | N/A（无 fitView） |
| 节点拖拽 | `nodesDraggable={!readOnly}`；`handleNodeDragStop` 回传 `onNodesChange(nextNodes)`（仅在 readOnly=false）；节点 position 只在视图层 | `DeployTemplateList` 听 onNodesChange 传回并更新视图位置；业务字段不持久化位置 | 不可拖拽 | 节点不可拖拽 |
| 连线 | `nodesConnectable={!readOnly}`；`handleConnect` 调 `onConnect(source, target)`；readOnly 时忽略 | `onConnect={(source,target)=>addGraphDependency(source,target)}` 更新步骤 dependencies；非法/成环由业务校验阻止保存 | N/A | 无连线交互（拓扑只读） |
| 删除边 | `deleteKeyCode={null}`（不内置键盘删除）；React Flow `onEdgesDelete` → `handleEdgesDelete` → 逐条 `onEdgeDelete(edgeId)`；readOnly 时忽略 | 选中边后通过工具栏/Inspector 删除按钮或 Delete/Backspace（页面级 keydown，仅在非输入焦点时）调用 `removeGraphDependency`；`onEdgeDelete={removeGraphDependency}` | N/A | N/A |
| 节点/边选择 | 受控 `selectedNodeId`/`selectedEdgeId`；点击节点/边回调 `onNodeSelect`/`onEdgeSelect`；点击画布清空选择 | 选中节点打开 Inspector；选中边显示删除操作；`activeStepCode` 与 `selectedEdgeId` 受控 | 可点击定位步骤（`onFocusStep`/`onSelectStepCode`） | 点击节点按钮触发 `onSelectResource`；另有打开 Workload 按钮（`onOpenWorkload`） |
| Inspector / 插槽 | `toolbar`、`legend`、`inspector`、`empty`、`error`、`renderNode` 插槽；`labels` 包含 ariaLabel/empty/error/fitView/zoomIn/zoomOut/zoomLevel/legend/nodeAriaLabel/edgeAriaLabel | 自建 `aside#deploy-template-inspector`（模板设置/步骤设置）、Node Palette、Validation 展示、Toolbar | 自绘只读节点与问题列表 | 自绘节点卡片内动作按钮；无通用 Inspector 插槽 |
| 只读模式 | `readOnly` 禁止拖拽/连线/删除/节点变更；CSS `is-readonly` | `readOnly={!canSave || submitting}`；权限/提交中禁编辑 | 只读兜底 | 天然只读；
| 成环检测/防成环 | **GraphStage 不内置业务成环算法**（通用 `onConnect` 仅回传 source/target，由调用方决定是否接受） | `analyzeTemplateDag`：DFS 检测所有环上节点、自环、重复码、未知/悬空依赖、空码；环上节点 `danger` + 环边 `cycle`；保存阻断（`save blockers`）；编辑操作（添加依赖/连线）后校验并拒绝非法 DAG | 展示环问题（`is-cycle` 样式） | 无成环概念（资源拓扑） |
| 视口/缩放状态保留 | 数据-only 节点/边更新不触发 fit，保留当前 pan/zoom；分层布局位置变化（连接/删除导致重新布局）触发自动 fit（v0.24.1 行为，测试覆盖） | v0.24.1 起移除重挂载 workaround，直接依赖 Base 行为；视口不持久化到模板数据（Out of scope） | N/A | 无缩放状态 |
| 键盘/无障碍 | 节点卡片 `<article aria-label>`、缩放控件 `role="toolbar"`、节点/边 aria label 回调、pane 点击取消选择 | 节点/边 Enter/Space 选择、Inspector 焦点进入与关闭返回、Delete/Backspace 删除选中边（输入焦点保护）、可访问定位 | 按钮可聚焦 | 节点为 button；打开 Workload 按钮 |
| 空/加载/错误态 | `empty` / `error` 插槽 + `labels.empty/error`；测试覆盖“无业务依赖的空态/错误态” | 懒加载 `lazy(() => import(GraphStage))` + `<Suspense fallback={<PageLoading/>}>`；ErrorBoundary 失败时降级 `TemplateDagCanvas readOnly`；页面级 PageError/PageEmpty/PageLoading | 作为 fallback 展示 | 空态由父级 Drawer/页面处理 |
| 性能 / 大量节点 | 未见虚拟化/大规模节点专项优化；dagre 分层布局为全量计算；P5-04/P7-06 需对 ArgoCD 大量节点实测（如迁移） | 模板步骤规模通常较小；未见性能专项数据 | 自绘 SVG 绝对定位，性能未量化 | 自绘曲线全量重算；无性能基准；迁移评估需实测 |

## 3. Deploy DAG 最终架构（必须保持）

- **Base** 负责：画布、节点卡片原语、边/曲线渲染、通用布局（dagre）、视图操作（fit/zoom/pan/minimap）、受控选择/连线/删除/拖拽回调、插槽（toolbar/legend/inspector/empty/error/renderNode）、只读模式、`--graph-*` Token、通用键盘/ARIA 语义。
- **Ops** 负责：`DeployGraphAdapter`（业务步骤 → GraphStageNode/Edge）、部署节点语义、状态标签/映射、业务校验（`analyzeTemplateDag`/DAG 规则）、Inspector 表单与操作、执行策略与权限（`canSave`/`submitting`）、模板数据持久化（`stepCode + dependencies[]`，不持久化节点位置）。
- 禁止：将 Deploy Task 生命周期、步骤校验规则或业务状态机迁入 Base；在 Ops 另写第二套 React Flow 画布替换 GraphStage；重复实现已验收的拖拽/连线/删除/成环校验。

## 4. 待评估的公共扩展（P5-02，不预先实现）

| 候选 | 当前状态 | 评估原则 |
|---|---|---|
| Undo / Redo | 未实现 | 仅当至少两个真实业务场景需要且不与业务状态机冲突时再做 |
| Node Palette | Deploy 由 Ops 工作台工具栏自建（palette 在页面层） | 若其他业务（如 ArgoCD/K8s）不需要，不提升为 Base |
| Validation Panel | Deploy 由 Ops 校验文案/Alert/节点 error 展示 | Base 已有 error 插槽；是否再做统一面板待真实复用 |
| 布局持久化 | Base 明确不持久化位置；Ops 也不持久化（Out of scope） | 需产品/业务确认，当前不做 |
| Legend / Filters / View Presets | legend 插槽已有；filters/view presets 未实现 | 与 ArgoCD 评估结论联动；只在有证据时添加 |
| Editor Extensions（如自动布局切换、只读 View Preset） | 未实现 | P5-04 若迁移 ArgoCD 再评估只读 preset |

## 5. ArgoCD Resource Flow 差异（P5-04 输入，不在本任务定案）

- 现有实现完全自建：`buildArgoCDFlowLayout` + SVG 曲线 + 绝对定位节点 + `ResizeObserver`，无 GraphStage 依赖。
- 交互差异：Deploy DAG 是**编辑工作流**（拖拽/连线/删除/成环校验/Inspector/保存）；ArgoCD Flow 是**资源拓扑查看**（Sync/Health 语义、资源层级、节点点击选中、跳转 Workload，无缩放/检索/编辑）。
- 初步判断（待 P5-04 正式评估）：
  1. GraphStage 已有能力可覆盖“节点/边/只读/选择/插槽/FitView”的通用展示底座，但**没有内置资源树层级布局、无资源图标/状态语义、无搜索定位与可选的缩放/平移外设**；
  2. 迁移 ArgoCD 需要新增“只读 View Preset + 层级布局（或保留 ArgoCD 适配布局）+ 跳转/选中回调 + 大量节点性能验证”，可能增加维护成本；
  3. 若保留现有实现，必须明确其与 Base GraphStage 的边界：GraphStage Token/主题/可访问性基线应被对齐，避免重复维护通用画布能力（例如后续抽出只读拓扑原语）。
- **决定：P5-04 必须先产出独立 `ARGOCD_GRAPH_DECISION.md`，在此之前不迁移、不重写 ArgoCD Flow。**

## 6. 结论与后续任务输入

1. P0-05 核实历史 Deploy DAG 改造**已完成并通过验收**（Base v0.24.0/v0.24.1 + Ops 拖拽画布 + v0.24.1/v0.24.2 消费），无重复实施项。
2. GraphStage 公共契约稳定：节点/边/布局/FitView/缩放平移/MiniMap/选择/连线/删除回调/只读/插槽/主题 Token 均已具备；Undo/Redo、Node Palette、Validation Panel、布局持久化、Filters/View Presets 属于**待评估**，不得一次性实现。
3. P5-03 必须保持 Adapter 架构；P5-04 先出 ArgoCD 决策；P7-03 验证 Deploy 模板现有能力并仅修缺口；P7-06 按 P5-04 结论执行。
