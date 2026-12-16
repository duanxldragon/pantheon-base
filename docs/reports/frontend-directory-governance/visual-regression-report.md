---
title: 真实数据 UI 回归与视觉验收报告（Base v0.26.0 → Ops 消费）
doc_type: Acceptance
layer: platform
status: Active
linked_contracts:
  - docs/architecture/ui-regression-testing.md
  - docs/architecture/ui-accessibility.md
updated_at: 2026-12-17
task: 2026-12-17-ops-ui-regression
---

# 真实数据 UI 回归与视觉验收报告

## 1. 验证范围与原则

按任务书阶段 4 执行：目录收敛与 Token 迁移后，对 Base 核心页面与 Ops 六类核心业务页面进行真实数据或结构等价稳定 Mock 数据的 8 状态、Light/Dark、多视口视觉回归，并保留治理前后截图与可复现脚本，不用空状态截图代替正常态验收。

- 不修改业务 API、权限、路由、菜单、i18n、数据库与业务行为；不通过更新截图基线掩盖问题。
- 前后证据同时保留：治理前 Phase 7 截图（`pantheon-ops/.harness/evidence/2026-12-16-ops-design-system-phase7/screenshots`，48 张）与本次治理后截图（`pantheon-ops/.harness/evidence/2026-12-17-ops-ui-regression/screenshots`）。
- 本地后端具备真实数据的页面直接使用真实后端数据；本地缺少业务种子数据的页面按任务书允许使用覆盖真实 DTO 业务结构的稳定 route mock，并在 manifest 的 `dataSource` / `dataNote` 逐页标注。

## 2. 证据与矩阵

### 2.1 Base 渲染证据

`pantheon-base/.harness/evidence/2026-12-16-base-frontend-directory-governance/visual/`：

- 32 张 fresh Playwright 截图：登录页 4 品牌主题 × Light/Dark（1440×900）；布局/Modal/Drawer/Workbench Light/Dark 与 1440/1280/768/390 视口。
- 16 张运营 fixture 截图：Dashboard 部分失败隔离/重试、条件编辑器/步骤主题状态。
- 全部记录 `overflowX = 0`、0 页面错误、0 非网络 console error；`theme-baseline` 历史快照差异按已知例外记录，未盲改基线。

### 2.2 Ops 后治理回归矩阵

- 目录：`pantheon-ops/.harness/evidence/2026-12-17-ops-ui-regression/`（`screenshots/`、`manifest.json`、`capture.spec.ts`、`summary.md`、`commands.json`、`review.md`）。
- 页面（17）：`base-dashboard`、`base-user-list`、`base-user-detail`、`base-role-list`、`base-menu-list`、`base-dept-list`、`base-generic-list`、`ops-cmdb-host-list`、`ops-cmdb-host-detail`、`ops-service-catalog`、`ops-k8s-workload`、`ops-k8s-cluster-detail`、`ops-deploy-template`、`ops-deploy-task-detail`、`ops-argocd-flow`、`ops-observability-dashboard`、`ops-log-query`。
- 状态：Loading、Empty、Normal、Large Dataset、Long Text、Error、Forbidden、Partial Failure（8 种）；Light 1440×900 每页 8 状态；Normal 额外覆盖 Light 1920×1080 / 1024×768 / 390×844 与 Dark 1920×1080 / 1440×900 / 1024×768 / 390×844；每页 15 张，共 255 条记录 / 255 张 PNG（另含 `manifest.json` 与 `capture.spec.ts`）。
- 交互路径由 `capture.spec.ts` 驱动真实页面：Service Catalog 通过真实后端 API 创建应用/服务数据（采集后清理）；Deploy 任务详情使用真实任务记录；ArgoCD 进入详情并切换“资源树”拓扑流程图（真实 DAG/节点/边）；Observability 执行 Prometheus 指标查询并渲染 Range 趋势图；Log Explorer 执行 Loki 查询并渲染日志直方图与日志表格。

### 2.3 数据来源标注

- `real-backend`（真实本地后端数据）：`base-dashboard`、`base-user-list`、`base-user-detail`（user id 1）、`base-role-list`、`base-menu-list`、`base-dept-list`、`base-generic-list`、`ops-cmdb-host-list`、`ops-cmdb-host-detail`（host id 1）、`ops-deploy-template`、`ops-deploy-task-detail`（真实 running task id 86）。
- `real-backend-seeded`：`ops-service-catalog` 通过真实后端 API 创建应用“支付网关应用”与服务 `payment-api`（采集后按 id 清理，无残留）。
- `stable-route-mock`（真实 DTO 结构的稳定 route mock）：`ops-k8s-workload` 与 `ops-k8s-cluster-detail`（集群/节点/命名空间/ConfigMap/Secret/工作负载）、`ops-argocd-flow`（Server/Repository/Applications 与 7 节点 resource-tree DAG、diff/sync-status/history）、`ops-observability-dashboard`（datasources/targets/query-fields + Prometheus vector 与 3 系列 24 点 range 时序）、`ops-log-query`（Loki datasource/query-fields + 5 条日志流、20 条日志命中记录）。
- 每页来源与说明均写入 `manifest.json` 的 `dataSource` / `dataNote` / `matrix.pages`，未使用无结构的 `item-1` 占位数据。

## 3. 验收结果

- 采集命令：端到端 `npx playwright test tests/__ui_regression_capture_v2.spec.ts --config playwright.config.ts --reporter=line` **PASS**（1 passed，18.8m，exit 0）。
- 矩阵完整性：17 pages × 8 states × Light/Dark × 4 viewports，预期组合 255、实际记录 255、缺失组合 0、磁盘文件 255。
- 结果稳定性：`failures=[]`；`overflowX > 1` 记录 **0**；`pageErrors` 记录 **0**；`consoleErrors` 记录 **0**。
- 主题解析：Light 187 条记录解析为 `light/indigo`，Dark 68 条记录解析为 `dark/indigo`（4 品牌主题契约与 Base 一致；Ops 默认 indigo 主题；无主题/模式错配）。
- 状态计数：`loading=17`、`empty=17`、`normal=136`、`large=17`、`long=17`、`error=17`、`forbidden=17`、`partial=17`；每页 15 张（8 状态 Light 1440 + 额外 3 个 Light 视口 normal + 4 个 Dark 视口 normal）。
- 关键交互：ArgoCD 详情切换“资源树 (7)”渲染 7 节点拓扑流程图（Application → Deployment/Service/Ingress → ReplicaSet/ConfigMap → Pods，Healthy/Degraded 与 Synced/OutOfSync 节点态）；Prometheus `up` 查询成功并渲染 3 系列 Range 折线趋势图；Loki 查询返回 20 条命中并渲染日志量直方图 + 日志表格。

### 3.1 治理前后对照

对与治理前 Phase 7 证据重叠的 6 个 Ops 页面，在 1440×900 Light/Dark 下对比了 12 对截图（像素差阈值为亮度差 ≥12，`changed%` 为变化像素比例，`meanDiff%` 为平均绝对差比例）：

| 页面（前 → 后）        | Light changed% / meanDiff% | Dark changed% / meanDiff% | 说明                                                                                                   |
| ---------------------- | -------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------ |
| CMDB 主机列表          | 5.72 / 1.51                | 8.07 / 1.68               | 同一真实主机数据；表格/筛选/分页/操作布局与密度一致，差异来自时间/状态/标签页与数据微调                |
| Service Catalog        | 13.66 / 1.85               | 6.10 / 1.38               | 治理前截图处于加载骨架状态；治理后为真实 API 种子的应用/服务表格正常态（采集后清理种子数据，预期补齐） |
| Deploy 模板            | 12.59 / 3.36               | 14.18 / 3.85              | 真实模板列表；差异来自模板行数据/更新时间与操作列状态                                                  |
| Deploy 任务详情        | 13.20 / 2.97               | 21.69 / 5.42              | 同一任务 id 86 的真实执行详情；差异来自实时执行态刷新与日志/步骤时间变化                               |
| K8s 工作负载           | 6.79 / 2.23                | 21.55 / 3.35              | 治理前为“请选择集群”空提示；治理后稳定集群/工作负载数据结构正常态与多行表格                            |
| Observability 监控中心 | 7.85 / 3.32                | 19.59 / 4.82              | 治理前为 403 无权限态；治理后为 Prometheus 指标查询 + Range 趋势图正常态                               |

- 前后对比中所有页面的整体壳层结构、侧栏/顶部栏、间距、字体层级、表格密度、按钮位置与主题色语义保持一致；未发现因目录迁移或 Token 别名替换导致的非预期布局/颜色回归。
- 前后差异主要为数据时点/实时状态变化，以及本次治理针对性补齐 Service Catalog/Observability/K8s 正常态（治理前为空/403/加载骨架）与 ArgoCD 拓扑流程图；这些属于预期差异，已在报告中说明而非简单更新基线掩盖。
- 治理前 Phase 7 截图（48 张，6 页面 × 2 模式 × 4 视口）保持原样保留，未覆盖。

## 4. 交互 Smoke 验证

- `test:smoke:business:cmdb`（10/10 PASS，43.7s）、`test:smoke:business:service`（22/22 PASS，3.5m）、`test:smoke:business:observability`（5/5 PASS，42.7s）、`test:smoke:platform:contracts`（21/21 PASS，2.1m）覆盖筛选/分页/详情抽屉/表单弹窗/生命周期/移动端交互。
- `test:smoke:business:k8s` 7 passed / 13 failed，全部 13 例为同一既有断言 `expectNoVisibleK8sI18nKeys` 命中侧栏原始 key `operations.k8s.pod.menu`；该菜单 key 在迁移前 `e4ad51e1` 的 Ops zh-CN 资源中即缺失，亦出现在治理前 Phase 7 截图 `k8s-workload/light-1440.png` 侧栏中，属于与本次目录/Token 治理无关的既有 Ops i18n 缺口，已在视觉回归报告中显式登记；其余 7 项（K8s 列表移动端、只读 stale 退出、Service 编辑/创建/命名端口/多端口/读身份不完整等）通过。
- 另：Ops PR #278 CI `Smoke Sanity` job（run `49866295224` job `153664690137`）在合并前对同一提交执行核心业务 smoke 全部成功。

## 5. 已知例外与说明

- 本地 DB 无 K8s 集群、ArgoCD Server、Prometheus/Loki 时序/日志数据：这些页面使用结构等价的稳定 route mock（真实 DTO 字段、真实业务命名与关系），并在 Ops manifest 中逐页标注 `stable-route-mock`；未用随意拼凑的简单数据替代。CMDB、Deploy 模板/任务、Base 页面使用真实后端数据；Service Catalog 使用真实 API 写入后清理。
- Base 继承例外保持显式记录：`theme-baseline` 快照日期早于 2026-10-26 UI 文案变化未盲改；36 条 status 色对比度 advisory 按 2027-03-31 独立整改。
- 既有 Ops i18n 缺口：`test:smoke:business:k8s` 中 13 例失败均因侧栏菜单 seed key `operations.k8s.pod.menu` 在迁移前 `e4ad51e1` 的 Ops zh-CN 资源中已缺失（治理前 Phase 7 截图侧栏同样显示原始 key），不属于本次目录/Token 治理回归；未在本治理任务内越界修改 i18n，登记为既有后续清理项。其余 smoke 套件全部通过。
- 最终矩阵 255 条记录 `consoleErrors=[]` / `pageErrors=[]`，无遗留 console 告警；早期首次采集在 base-dashboard large 态出现过既有 React key warning，已因去除通用 `item-1` 合成数据并使用结构化数据扩展而不再出现。
- 其余历史例外仍按 Base 治理证据显式保留，本次未掩盖或豁免。

## 6. 结论

治理后真实/结构等价数据 UI 回归通过：17 个 Base/Ops 核心页面 × 8 状态 × Light/Dark × 4 视口共 255 张截图完整、0 overflow、0 page error、0 console error，ArgoCD 拓扑流程图、Prometheus Range 趋势图与 Loki 日志查询均以结构化数据验证；结合交互 smoke 与前后对照，没有发现目录收敛、Token 迁移或共享契约门禁引入的视觉/交互回归。本地缺少数据源页面的稳定 route mock 已在 manifest 与报告中显式标注，不构成隐藏 gap。

## 7. v0.26.1 例外关闭补注（2026-12-17）

本报告保留 v0.26.0 历史验收时点；其中保留了两项例外已在 `pantheon-base-v0.26.1` 关闭：4 张 `theme-baseline` 登录快照（indigo/emerald/violet/slate）按当前登录 UI 重新生成并通过 Playwright verify 4/4，`check:contrast` 120 项 hard PASS / 0 advisory；Ops 任务 `2026-12-17-ops-v0261-exception-closure-and-consume`（PR #280 合并为 `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`） 消费 v0.26.1 后，补齐 5 语言业务 `common.copy` 并仅清理本地 DB 中未合并分支 `codex/o06-k8s-workload` 遗留的过期 `system_menu` 行（id 349，`/business/k8s/pod`）及 1 条角色菜单关联（当前 main 无该路由/seed，未引入死路由或伪翻译），`test:smoke:business:k8s` 由 7 passed / 13 failed 变为 **20/20 PASS**。其余 smoke 套件结论保持不变，视觉回归证据与 manifest 保持原始 255 张截图完整。
