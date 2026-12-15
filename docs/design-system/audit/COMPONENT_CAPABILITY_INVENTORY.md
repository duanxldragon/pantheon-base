---

title: P0-03 公共组件能力盘点与能力矩阵
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P0-03
baseline_commit: d54c0412 (pantheon-base main, v0.24.2)
scope: read-only inventory, no business code changed
---

# P0-03 公共组件能力盘点与能力矩阵

> 使用位置与依赖的逐组件明细见 `BASE_DESIGN_INVENTORY.md` §6（组件统一出口盘点表）；本文件聚焦能力矩阵与缺失/改造判断。

## 1. 判断口径

- **EXISTING（已有）**：代码已实现、可从 `components/index.ts` 或约定路径导入。
- **OPTIMIZE（已有但需优化）**：存在实现，但状态/契约/Token/测试不完整。
- **MISSING（缺失）**：源码中未发现实现（不是“未在当前文件中发现”）。
- **评估待定**：需业务流程验证后再决定是否提升为公共能力（如 DataGrid、TreeTable）。
- 证据来自 `frontend/src/components/**`、`components/index.ts`、`frontend/tests/**` 与静态引用检索；未修改任何业务代码。

## 2. 总览能力矩阵

| 组件 | 已有能力（EXISTING） | 缺失/待验证（MISSING / 待验证） | 测试现状 | 是否需要改造 |
|---|---|---|---|---|
| AppTable | Arco Table 透传（排序、固定列、筛选、rowSelection）、分页增强（边界页、标准分页辅助）、跨页选择辅助、列显隐/排序/宽度偏好 localStorage（`viewKey`）、三档密度（compact/standard/comfortable）、列优先级/宽度/动作列辅助、响应式列隐藏类（`hide-lg<=1440`、`hide-md<=1280`，<=768 取消固定列以横向滚动）、空态（`emptyText`/PageEmpty）、加载态透传 `loading` | **虚拟化未实现**（未见 react-window/虚拟表格）；**服务端分页/排序/筛选为调用方职责**（无统一 remote 契约）；**错误态无内建**（依赖页面 PageError）；跨页保留选择需调用方组合 helper；列偏好仅 localStorage，无视图命名/共享 | `tablePreferences.test.ts`；无 AppTable 组件渲染/交互单测 | **是（OPTIMIZE，P4-01 复核；不重写）** |
| ChartBox | ECharts 懒加载运行时（`echartsRuntime.ts`）、Light/Dark/品牌主题 MutationObserver + `readCssToken`、ResizeObserver、loading、empty + emptyDescription、onChartReady、onNodeClick、aria-label/summary、notMerge | 无错误态/重试 UI（缺少 error prop）；无内建图例切换/时间范围/刷新/缩放工具栏（依靠 option/业务页）；无懒加载失败反馈（catch 静默） | `tests/unit/components/data-display/ChartBox.test.tsx` | **是（OPTIMIZE，P5-05）** |
| GraphStage | React Flow（`@xyflow/react`）画布、节点/边模型、DAG 分层布局（`layout.ts` LR/TB、node/edge 自定义）、FitView（含自动 FitView、`padding 5%`、`minZoom 0.6`）、zoomIn/zoomOut、minZoom 0.35 / maxZoom 1.75、Pan、MiniMap（可开关）、Node/Edge 传参（toolbar/legend/inspector/renderNode）、readOnly、节点/边受控选择、onConnect/onNodesChange/onEdgesChange/onNodeDragStop 类回调（以类型与实现为准）、aria label 回调、empty/error 插槽 | Undo/Redo、Node Palette、Validation Panel、布局持久化、View Presets、Filters 未实现（P5-02 按真实业务评估，禁止一次性全做） | `GraphStage.test.tsx`、`GraphStage.fit.test.tsx`、`layout.test.ts` | **是（已重点建设，P0-05/P5-01 只复核，不重复改造）** |
| CodeEditor | CodeMirror 6、只读切换 Compartment、暗色主题跟随、语言、行号、换行、复制按钮/复制反馈、ariaLabel、onChange、showCopy | 大文件性能策略/搜索定位需 P5-07 评估；无内建下载/错误态；无 diff 模式（由 CodeDiffViewer 承担） | `CodeEditor.test.tsx` | **复核为主（P5-07）** |
| CodeDiffViewer | 左右/统一等 diff 模式、CodeMirror 展示、标签、只读展示 | 大文件虚拟化、折叠上下文、搜索定位需 P5-07 评估 | `CodeDiffViewer.test.tsx` | **复核为主（P5-07）** |
| TaskLogViewer | 日志 chunk 合并/缓冲（`logBuffer`）、按序增量刷新、level/source 过滤、搜索、暂停/继续、自动跟随（followTail）、换行开关、复制、下载、缓冲计数、行数统计、aria 标签体系 | 虚拟化未确认（未见虚拟列表组件，需核对 `rowsContainer` 渲染方式后确认，P5-07）；大日志性能/搜索跳转位置保持需评估 | `TaskLogViewer.test.tsx` | **是（OPTIMIZE，P5-07）** |
| ExecutionStepRail | 执行步骤数据模型（pending/running/success/warning/failed/skipped/canceled）、durationMs、attempts、subtitle、errorSummary 等 | 无执行工作台组合布局/状态与日志联动（P2/P7-04 组合）；无独立组件单测（仅 `operationalPrimitives.test.tsx` 覆盖） | `operationalPrimitives.test.tsx`（覆盖情况待补强） | **是（配合 P2-07/P7-04）** |
| FormSection | 标题/描述/内容分节；垂直间距 12/2 | 缺统一 FormField（label/required/help/error/disabled/readonly/dependency/loading）、FormGrid、统一控件高度/错误态；无组件单测 | 无独立单测 | **是（P4-05/06）** |
| SubmitBar | 底部操作栏（用于表单/弹窗） | 缺 Sticky 行为/Change Summary 契约（P4-06） | `SubmitBar.test.tsx` | **是（OPTIMIZE）** |
| AppModal | Arco Modal 封装：`size`（appModalSizeWidthMap）、默认 `maskClosable=false`、默认 `unmountOnExit=true`、zIndex 2500、共享 className 合并；命令式 `showAppModalConfirm/Success/Error` | 移动端全宽/Drawer 转换未内建；关闭确认（未保存保护）、焦点恢复、Escape 行为需验证；无组件级单测（含焦点/键盘） | 无 AppModal 单测 | **是（P3-06）** |
| AppDrawer | Arco Drawer 封装：size sm(560)/md(720)/lg(860)/xl(1000)/detail(960)、默认 `maskClosable=false`、`unmountOnExit=true`、zIndex 2500 | 缺统一 Footer 规范（业务存在自组 Footer）、关闭确认、移动端全宽、焦点返回验证；无组件单测 | 无 AppDrawer 单测 | **是（P3-06）** |
| Modal Footer | `FormModalFooter` 封装（9 个源文件使用） | 业务仍有直接 Arco Modal/Drawer Footer 的用法需在 P3-06 盘点统一 | `SubmitBar.test.tsx`（间接） | **是（OPTIMIZE）** |
| Status | **未发现独立公共 Status/StatusBadge/StatusTag 组件**；业务使用 Arco Tag/自定义 class 展示状态 | 统一 success/warning/error/info/neutral/pending/running；Badge/Tag/Dot/Inline 状态；文字+颜色双编码；无公共组件 | 无 | **是（MISSING，P3-05 先盘点业务状态再实现）** |
| Feedback 族 | PageEmpty、PageLoading、PageSkeleton（table/form）、PageError（title/description/onRetry）、PageRequestError（按 timeout/server/network 分发）、PageNetworkError、PageServerError、PageForbidden(403)、PageNotFound(404)、RouteErrorBoundary、RouteContentFallback；Toast 由 Arco Message 承担 | Empty 未区分初始空/筛选空/权限不可见；Skeleton 使用少；缺少统一 Toast 封装约定（业务直接用 Arco message）；Async Task 受理/运行/成功/失败状态反馈无统一原语（P3-07） | 无反馈族组件级单测（路由/冒烟覆盖部分） | **是（P3-07）** |
| PageContainer | className 包装，28 个源文件使用 | 宽度模式 narrow/standard/wide/fluid/workbench 缺失（P2-02） | 无 | **是（OPTIMIZE，P2-02）** |
| PageSplitLayout | main + 可选 rail，两栏 | 三栏、折叠、拖拽宽度、min/max、显隐、状态恢复缺失（P2-06） | 无 | **是（OPTIMIZE，P2-06）** |
| SearchToolbar / FilterPanel / actions / rails / governance | 已盘点于 `BASE_DESIGN_INVENTORY.md` §6，均为 EXISTING 公共模式组件 | 部分缺单测 | 部分有合同脚本 | **按 P3 规则补状态矩阵与测试** |

## 3. 重点组件详细核对

### 3.1 AppTable

- 文件：`components/data-display/AppTable.tsx`、`tablePreferences.ts`、`components/table/crossPageSelection.ts`、`standardPagination.ts`、`patterns/table/*`。
- 已确认能力：
  1. 列显示：`column.hideable`、`defaultVisible`、`columnKey`，偏好写入 `pantheon:app-table:view:<viewKey>`。
  2. 列排序：偏好内保存 `order`；表头排序通过 Arco `TableProps` 透传。
  3. 列宽：偏好内保存 `width`；支持数字/字符串宽度；`needsHorizontalScroll` 自动处理 scroll。
  4. 密度：`AppTableDensity = 'compact' | 'standard' | 'comfortable'`，`defaultDensity` + 偏好持久化。
  5. 分页：`buildStandardPagination`、边界页增强（首页/末页/上一页/下一页 glyph）、分页位置规范化；跨页选择 helper `mergeCrossPageSelection`/`buildCrossPageRowSelection`/`getVisibleSelectedRowKeys`。
  6. 固定列：透传 Arco `fixed`；<=768 时自动取消固定避免遮挡。
  7. 响应式列隐藏：`.app-table__col--hide-lg`（<=1440）、`.app-table__col--hide-md`（<=1280）；列优先级 helper `withTableColumnPriority`。
  8. 空态：`emptyText` 默认 PageEmpty；加载态：Arco `loading` 透传。
  9. 服务端数据：调用方可传 `pagination`/`onChange` 手动处理 `paginate/sort/filter`，但组件不强制/不封装 remote 请求。
- 缺失/风险：
  - 无虚拟滚动；大数据量需 P4-03 评估 DataGrid。
  - 无错误态内建组件；无保存视图命名/切换 UI（仅有单 `viewKey` 本地偏好）。
  - “列偏好/密度/排序”均存 localStorage，无跨设备/重置入口（重置能力需 P4-01 验证）。

### 3.2 GraphStage

- 文件：`components/graph/GraphStage.tsx`、`GraphNode.tsx`、`GraphNodeContext.ts`、`layout.ts`、`types.ts`、`graph-stage.css`。
- 已确认：`layout: 'none' | 'layered'`、`readOnly`、`fitView`、`showMiniMap`、`selectedNodeId`/`selectedEdgeId`、`toolbar`/`legend`/`inspector`/`empty`/`error`/`renderNode` 插槽、`onNodeSelect`/`onEdgeSelect`/`onConnect`/`onNodesChange`/`onEdgesChange`、FitView 控件、zoom 控件、`FIT_VIEW_OPTIONS = { padding: '5%', minZoom: 0.6 }`、初始 minZoom 0.35/maxZoom 1.75。
- 历史：Base 有 task packet `2026-12-14-base-graphstage`、`2026-12-15-base-graphstage-fit-view`；Ops 有 `2026-12-14-ops-deploy-template-drag-canvas`、`2026-12-15-ops-v0241-graphstage-fit`，Ops `GraphStage.tsx` 与 Base HEAD 哈希一致。详细核实见 `GRAPH_CAPABILITY_MATRIX.md`（P0-05）。
- 结论：P5 不重写；仅按真实业务评估 Undo/Redo、Node Palette、Validation Panel 等扩展。ArgoCD Flow 迁移不在此任务决定，见 P5-04。

### 3.3 ChartBox

- 文件：`components/data-display/ChartBox.tsx`、`ChartBox.css`、`echartsRuntime.ts`。
- 已确认：lazy runtime 动态导入 ECharts；容器挂载 + ResizeObserver；监听 `data-color-mode`/`data-pantheon-theme`；loading/empty；click；主题 token 读取（回退 hex 存在）；`ariaLabel`/`summary`（视觉隐藏描述）。
- 缺失：错误态（渲染失败静默 catch）；类型化图表封装不在本组件；图例/时间范围/刷新由业务组合，P5-06 由真实业务（JVM/Druid/主机/告警）驱动。

### 3.4 代码/日志/执行工具

- CodeEditor：已具备暗色切换、只读切换、复制、ariaLabel。CodeDiffViewer：diff 展示与 Copy；TaskLogViewer：搜索/过滤/暂停恢复/自动跟随/复制/下载/CSV 辅助；ExecutionStepRail：步骤状态模型。ChangeDiff：`kind: added/removed/modified/unchanged/conflict` 与 `sensitive` 标记，支持敏感脱敏语义。SensitiveText：脱敏输出与测试。
- 待 P5-07 评估：大文件性能（虚拟化）、搜索定位、上下文保持、错误/加载态完整度。

### 3.5 Modal / Drawer / Feedback / Status

- AppModal / AppDrawer 是统一封装与出口；但业务仍可直接导入 Arco Modal/Drawer 与自写 Footer（P3-06 需盘点并统一规范/测试，非禁止性删除）。
- `Status` 公共组件缺失；业务状态色散落在页面/Arco Tag，存在同义色漂移风险（P3-05）。
- Feedback 族已有 403/404/网络/服务端/超时/重试；但 Empty 语义、Skeleton 使用、Toast/Notification 约定、异步任务反馈链未统一（P3-07）。

## 4. 自动化测试现状（与公共组件相关）

| 范围 | 已有测试 | 缺口 |
|---|---|---|
| GraphStage | `GraphStage.test.tsx`、`GraphStage.fit.test.tsx`、`layout.test.ts` | Undo/Redo 等未实现能力无测试 |
| ChartBox | `ChartBox.test.tsx` | 错误态、主题切换可视化 |
| Code/Log | `CodeEditor.test.tsx`、`CodeDiffViewer.test.tsx`、`TaskLogViewer.test.tsx`、`operationalPrimitives.test.tsx` | 大文件/虚拟化/搜索定位 |
| Form | `SubmitBar.test.tsx`、`PasswordInput.test.tsx` | FormSection、字段契约 |
| Table | `tablePreferences.test.ts` | AppTable 渲染/键盘/响应式/空/加载 |
| Dialog/Feedback | 无直接组件测试 | Modal/Drawer 焦点/Escape/移动端、PageEmpty/Error/Forbidden |
| 主题 | `colorMode.test.ts`、`tests/visual/theme-baseline.spec.ts`（登录页四主题） | 四主题组件级视觉、Dark 对比度 |

## 5. P0-03 结论

1. 重点组件 **AppTable / ChartBox / GraphStage / CodeEditor / CodeDiffViewer / TaskLogViewer / ExecutionStepRail / FormSection / SubmitBar / Modal / Drawer / Feedback** 均有实际实现，不是“文档规划组件”；禁止重写。
2. 任务书示例中“AppTable 保存视图待验证”经核实：**列/密度/排序/宽度本地偏好已实现**；“虚拟化”确实未实现，应由 P4-03 的 DataGrid 评估承载。
3. 公共缺口：**Status**、**FormField/FormGrid**、**MasterDetailLayout**、**FullscreenWorkbench**、**DataGrid/TreeTable**（后两者按 P4 评估后决定是否开发）。
4. 测试缺口集中在 AppTable、PageContainer、AppModal/AppDrawer、FormSection、Feedback 族；P3-09 需至少覆盖渲染、关键状态、键盘交互、Focus、Dark Mode、错误态、响应式。
