---

title: P5-08 专业工作台整合核验矩阵
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P5-08
---

# P5-08 专业工作台整合核验

> 本阶段只核验 Base 公共工作台能力与 Ops 业务工作台的映射/缺口，不直接修改 Ops；实际整合与实景验收在 Phase 7（P7-03/04/06/07/08/10）。

## 1. 能力归属

- **Base 公共布局/原语**：`FullscreenWorkbench`（P2-07）、`SplitWorkspace`（P2-06）、`PageHeader`/`DetailPage`、`ExecutionStepRail`、`TaskLogViewer`、`CodeEditor`/`CodeDiffViewer`/`ChangeDiff`、`GraphStage`、`ChartBox`、`Status`、`AppButton`、`FormField`/`FormGrid`/`FormChangeSummary`/`SubmitBar`/`FormModalFooter`。
- **Ops 业务层**：部署节点语义/状态机/校验/Inspector/执行策略、日志查询语言与数据源、K8s 资源操作语义、ArgoCD Sync/Health、可观测领域查询/告警模型。

## 2. 工作台映射矩阵

| 工作台 | Ops 现有实现 | Base 可复用能力 | 已具备 | 缺口 / P7 动作 |
|---|---|---|---|---|
| Deploy Editor（部署模板） | `DeployTemplateList.tsx` 自建 `.deploy-template-workbench`（Palette + GraphStage + Inspector aside + Toolbar + Validation） | `GraphStage`、`FullscreenWorkbench`、`SplitWorkspace`、`AppButton`/`Status`、`FormField`、`FormModalFooter` | GraphStage 改造与拖拽/连线/删除/成环校验已验收；Adapter 架构保留 | P7-03：验证并逐步用 `FullscreenWorkbench`/`SplitWorkspace` 承载工作台壳（保留业务状态/Adapter）；不重做画布 |
| Deploy Execution（部署执行） | `DeployExecutionWorkbench.tsx` 自建 `section.deploy-execution-workbench` + `ExecutionStepRail` + `OperationalLogPanel`（TaskLogViewer） | `FullscreenWorkbench` / `SplitWorkspace`、`ExecutionStepRail`、`TaskLogViewer`、`Status`/`AsyncTaskFeedback`、`AppButton` | 步骤轨/日志/失败定位/重试/取消/状态机已有 | P7-04：接入统一 Workbench Shell；用 `AsyncTaskFeedback` 语义区分受理/运行/成功/失败；保留 Ops 状态机与接口 |
| Log Explorer（日志/可观测） | `LogExplorer.tsx` + `MonitoringCenter.tsx` + `AlertCenter.tsx`（PageContainer + Tabs + SearchToolbar + TimeRangeFilter + ChartBox + AppTable） | `PageContainer`、`SearchToolbar`、`TimeRangeFilter`、`ChartBox`（已补 error/onRetry）、`AppTable`、`SplitWorkspace`/`FullscreenWorkbench`（可选 Analysis 布局） | 查询区/时间范围/直方图/结果表格已运行 | P7-07/08：统一 Analysis Workbench 布局（时间范围/查询/趋势/图例/刷新/指标详情/日志联动/错误态）；真实 JVM/Druid/主机指标验证 |
| Code / Config Diff | `ArgoCDAppDetailDrawer.tsx`、`WorkloadDetailDrawer.tsx`、`DeployTaskPreview.tsx` 使用 `CodeDiffViewer`/`ChangeDiff`/`CodeEditor` | `CodeDiffViewer`（已补 loading/error/onRetry）、`CodeEditor`、`ChangeDiff`、`SensitiveText`、`AppDrawer` | 脱敏、模式切换、onlyChanges、复制/下载（日志）已有 | P7-08：统一日志/配置 Diff 的 loading/error/复制/下载/搜索定位/脱敏；大文件虚拟化按真实基准再评估 |
| Graph / Topology | Deploy 模板 DAG 用 GraphStage；ArgoCD Flow 保留自建（P5-04 决策） | `GraphStage`（DAG）、`FullscreenWorkbench`/`SplitWorkspace` 壳 | Deploy 已统一；ArgoCD 决策保留实现并明确边界 | P7-03 保持 GraphStage；P7-06 按 `ARGOCD_GRAPH_DECISION.md` 保留 ArgoCD 自建并核对 Token/ARIA/边界，不强制迁移 |

## 3. 结论

- Base 已具备承载专业工作台所需公共布局与工具原语；Phase 5 不修改 Ops，不迁移业务状态机。
- P7 的整合原则：公共壳/布局/状态/按钮/表单/日志可视化在 Base；业务数据适配、状态机、校验与操作规则在 Ops；Base 改动通过 foundation release 流程到 Ops。
- 当前环境无真实 ArgoCD/可观测数据，相关性能与有数据态视觉验收作为 P7 显式验证项。
