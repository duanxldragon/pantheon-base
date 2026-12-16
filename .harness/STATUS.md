# Pantheon Base 当前状态

本页保留当前工作重点；任务状态以 [TASK_INDEX](./TASK_INDEX.md) 和各包 manifest 为准，进度写目标任务 summary。

## 当前版本与任务

- **2026-12-16 Design System 1.0 Phase 8 最终验收完成（P8-01 ~ P8-06）**：新增 `FINAL_ACCEPTANCE.md` 与 `PHASE8_COMPLETION_REPORT.md`，复核 Token 同步、4 主题 × Light/Dark AA 对比度、UI 合同/壳层视觉合同/UI Quality Gate、38 项定向设计体系单测与 Ops 继承闭环（shared drift 955/945/10、overlay 54、overlay 测试 61/61、inheritance 0 findings）及 Phase 7 48 张实景截图证据；按维护者 2026-12-16 指令删除原 Phase 6 Figma/Pencil 任务（DS-05 REMOVED，不保留任务行或恢复清单，Figma 需付费会员、Pencil 禁用）。 [任务](./tasks/2026-12-16-base-design-system-phase8/manifest.json) · [任务总结](./evidence/2026-12-16-base-design-system-phase8/summary.md) · [最终验收](./../docs/design-system/FINAL_ACCEPTANCE.md)
- **2026-12-16 v0.25.0 已发布并由 pantheon-ops 消费（Design System 1.0 Phase 0-5、SonarCloud/Full Smoke 门禁修复与发布资产补齐）**：合并 PR #571（三层 Token 与生成器/校验、Page Pattern/布局原语、统一组件与反馈、表单/表格 formatter、ChartBox/CodeDiffViewer 增强与决策记录）与 PR #572（清零 main 29 个 SonarCloud 问题、稳定 TreeSelect 视觉 smoke、Foundation manifest 纳入 `frontend/src/design-system`/`frontend/src/assets`/设计 Token 脚本）。发布 PR #573 合并为 `58caed65`，`Release Gate Summary`（run `49697749252`）通过，`Foundation Release Cut`（run `49700218667`）发布 4 个校验资产，SonarCloud main `Quality Gate OK` / unresolved 0；`pantheon-ops` 已通过 PR #271 消费 v0.25.0（shared drift 955/945/10、overlay 54、overlay 测试 61/61、CGO race 与 76 文件 532 单测通过，`opsinit` / `docs/design-system/` 未提交工作保留）。 [任务](./tasks/2026-12-16-base-v0250-release/manifest.json) · [任务总结](./evidence/2026-12-16-base-v0250-release/summary.md)
- **2026-12-15 v0.24.2 已发布并由 pantheon-ops 消费（质量收口、依赖更新、共享 UI 精修与文档同步）**：清零 main SonarCloud 7 个问题并将 Release Gate 收紧为 `BUG`/`VULNERABILITY`/`CODE_SMELL` 均须为 0，更新前端/根依赖与 GitHub Actions，修正共享前端无障碍语义并合入共享 UI 精修（#567/#568：侧栏/登录品牌色 tint、列表内联视图设置、搜索宽度、移动端 KPI/列表密度、仪表盘 attention 语义色，渲染证据见 `.harness/evidence/2026-12-15-base-ui-polish/`），同步 README / STATUS / 质量策略。发布 PR #569 合并为 `3f78ec03`，`Release Gate Summary`（run `49496826070`）通过，`Foundation Release Cut`（run `49499318049`）发布 4 个校验资产，SonarCloud main `Quality Gate OK` / unresolved 0；`pantheon-ops` 已通过 PR #270 消费 v0.24.2（shared drift 909/899/10、overlay 54、overlay 测试 61/61、前端 type-check/lint/build 与 532 单测通过，`opsinit` 未提交工作保留）。 [任务](./tasks/2026-12-15-base-v0242-release/manifest.json) · [任务总结](./evidence/2026-12-15-base-v0242-release/summary.md)
- **2026-12-15 v0.24.1 已发布（GraphStage fitView 补丁）**：`GraphStage` fitView padding 改为 React Flow v13 可识别的 `'5%'`，并在节点布局位置变化时自动 fit（数据更新与拖拽落点不触发），修复节点贴边与最外层 handle 裁切；`pantheon-ops` 已消费 v0.24.1 并移除临时重挂载 workaround。 [任务](./tasks/2026-12-15-base-graphstage-fit-view/manifest.json) · [Base PR #562](https://github.com/duanxldragon/pantheon-base/pull/562) · [Ops 消费 PR #268](https://github.com/duanxldragon/pantheon-ops/pull/268)
- **2026-12-14 v0.24.0 已发布（GraphStage 共享图形底座）**：新增 `frontend/src/components/graph/` 的领域无关图舞台（React Flow 13 + dagre 3）、`--graph-*` Token 与公开 types/layout 导出；`pantheon-ops` 通过 PR #266 消费，并在 PR #267 落地可拖拽部署模板画布。 [任务](./tasks/2026-12-14-base-graphstage/manifest.json) · [发布说明](./evidence/2026-12-14-base-graphstage/notes/release-notes.md)
- **2026-12-15 质量收口与文档同步（已完成）**：修复 SonarCloud main 分支 7 个未解决问题（无障碍 role、嵌套三元、正则回溯、测试认知复杂度），将 Release Gate 收紧为要求 SonarCloud Quality Gate OK 且 `BUG`/`VULNERABILITY`/`CODE_SMELL` 均清零，并同步 README / STATUS 当前真实状态；PR #563/#564 与 Dependabot #556/#557/#558 已合并，main SonarCloud 未解决问题为 0（Quality Gate OK），无开放 PR。 [任务](./tasks/2026-12-15-base-sonar-zero-dependabot-docs/manifest.json)
- **2026-12-14 v0.23.0 已发布（共享壳层工作区切换）**：共享壳层按授权在 `系统管理` 与消费方登记的工作区之间切换；工作区由 `ModuleConfig.workspace` 声明，激活工作区跟随 URL，登录落点取有授权的菜单路径；仅一个工作区时保持现有单工作区壳层。 [任务](./tasks/2026-12-14-base-shell-workspace-switcher/manifest.json)
- **2026-12-11 v0.22.0 已发布**。角色列表显示数据范围与权限、成员统计，用户列表支持窄屏批量操作。Base 发版后由 Ops 重建消费。 [任务清单](./tasks/2026-12-11-base-iam-ui-foundation/manifest.json)
- **2026-12-09 v0.21.2 交付（平台层 CodeQL 日志注入污点根因切断与 Foundation Release 准备）**：
  - [平台层 auditpolicy/logging CodeQL 日志注入污点消除与 v0.21.2 发行准备](./tasks/2026-12-09-base-auditpolicy-codeql-and-v0212/manifest.json)（P1 / `in-progress`）：将 `auditpolicy.Match(c)` 改为返回启动期静态注册的 `Route` 值（切断 `c.Request.Method` 污点，未命中返回零值 `Route{}`），并在 `logging.SanitizeLogValue` 中前置 `strings.ReplaceAll` 消除 `\n`/`\r` 匹配 CodeQL Go 净化屏障，同步 `VERSION` 与发布说明至 `0.21.2`。
- **2026-12-08 v0.21.0 交付（紧凑壳层、单行治理栏、全主题 WCAG AA 对比度与分包预取治理）**：
  - [共享侧栏父子菜单展开、键盘激活、直达高亮与可见子项边界修复](./tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json)（P1 / `in-progress`，待维护者 Touchpoint ③ 终验）：区分 `pantheon-base` 共享侧栏机制与 `pantheon-ops` 可路由父菜单配置（`业务域`、`服务目录`），修复可路由父菜单直达自动展开与唯一焦点高亮（`.app-shell__submenu--self-selected` + `aria-current="page"` 及多分组 `MenuNode.activeMenu` 递归匹配）、内嵌 `<button>` `Enter` 双次切换秒关并补齐 `Space` / `ArrowRight` / `ArrowLeft` 键盘交互、消除叶子点击双次 `navigate()` 历史入栈，并按 `isPathAccessible` 处理单授权子项回退与 0 可见子项（可路由 `C` 退化为无箭头叶子、空目录 `M` 隐藏）。9/9 单测、15 项 prebuild + `vite build`、真实 Chromium `1440×900` / `390×844` 明暗验证及独立 L2 评审（复审 `approved`）全部通过；下游 `pantheon-ops` 待 `v0.21.0` 正式发行同步。
  - [紧凑壳层、单行治理栏与共享图表/UI 契约升级](./tasks/2026-12-08-base-compact-shell-and-ui-contracts/manifest.json)（P1 / `completed`）：消除品牌区染色套框并与顶栏 `52px` 一字齐平，侧栏收敛为 `224px` 单叶子焦点与独立滚动，顶栏右侧改为无白边 Ghost 触发器并修复页签栏 ARIA 键盘导航；`GovernanceSummaryBar` 收敛为 `38px` 无框单行工作区页头并拍平权限/设置/字典/安全中心叠罗汉布局；补齐 `--brand-on-primary` / `--font-mono` 与 4 主题 × 明暗 56 组 WCAG AA 对比度门禁，扩展树摇版 `<ChartBox />`（`GraphChart` / `TreeChart` / `onNodeClick`）供下游退役 `OpsChartBox` 克隆，完成 `platform-builder` / `codemirror-vendor` 拆包与登录后空闲 API 预取风暴节流。
- **2026-12-04 v0.20.0 交付（已完工，准备正式 Foundation Release）**：
  - [Base 安全与多租户边界加固](./tasks/2026-12-04-base-security-and-tenant-hardening/manifest.json)（P1 / `completed`）：修复 Lowcode 缺 `PlatformCapabilityMiddleware`、登录日志/会话清理漏租户上下文、用户单条/批量缺 DataScope、4 处 `system_setting` 未限 `tenant_id=0`、拆分 `/healthz`/`/readyz` 并修 K8s 探针、会话筛选 bug 与维护任务 Redis 分布式锁。
  - [Ops 方案 B 共享工作台扩展与发行](./tasks/2026-12-04-base-ops-workbench-extensions/manifest.json)（P1 / `completed`）：新增后端 `RegisterShutdownHook` / `DashboardSectionProvider` / `RegisterUserStatusChangeHook`、前端 Dashboard 业务优先与自定义 `render` 插槽、默认首签去硬编码与刷新页签、`<ChartBox>`（`echarts/core` 按需）、懒加载 CodeMirror 6（YAML/JSON/行级 Diff）、运维原语补齐与命令面板注册口。
  - [Base 通用后台能力补齐清单](./tasks/2026-12-04-base-general-admin-backlog/manifest.json)（P2 / `completed`）：完成 Stage A（MFA 自助管理/恢复码/5 次锁定、管理员重置 MFA、一键注销其他设备、`AppTable viewKey`、系统跟随暗色与偏好同步、可点击面包屑、脱敏展示、可选时区与 `TenantList` 远程搜索）与 Stage B（迁移 `000050_base_v020_admin_extensions` 及租户隔离站内信/文件注册表/SHA-256 API Key/定时任务调度接口）。
- 工作树产品版本：[VERSION](../VERSION)；正式发行看 [GitHub Releases](https://github.com/duanxldragon/pantheon-base/releases/latest) 与对应发行证据。11/13 的发行/消费结论属于历史候选。
- v0.19.1 已正式发布，包含持久业务任务的多租户实时授权。Ops 已锁定该发行，T14 的文件分发集成由 Ops 任务跟踪。 [发行](https://github.com/duanxldragon/pantheon-base/releases/tag/pantheon-base-v0.19.1) · [Base 任务证据](./evidence/2026-11-27-tenant-business-job-authorization/summary.md) · [Ops 消费 PR](https://github.com/duanxldragon/pantheon-ops/pull/229)
- 验证须绑定实际候选，不能以旧发行测试代签；正式发行以 GitHub Release 和四个不可变资产为准。
- Ops 实际消费以其 foundation-release.lock.json 为准。共享产品修改仍需 Base 正式发行与 Ops 重建；方法 policy receipt 不改变该边界。

## 开放验收与后续

- 维护冻结未签署；真实 S3 provider 验证未完成且未获豁免。
- FR028 大审计存储、生产迁移、旧认证退役保留原范围与负责人，见 [failure registry](../docs/harness/failure-registry.md)。
- archive formatter protection 的正式发布/消费仍开放；新方法检查器与索引 helper 处于 Harness Unreleased。
- 本次工作机制改进已收口：Harness PR #13（`51fc783d`）、Base PR #526（merge `768c3708`）、Ops PR #209（merge `60bfdf98`）均合并；hosted 必过门禁为绿（Ops 的 Automate Solo PR / Vercel 为既有非必需外部红灯）。正式发行、消费重建与产品验收仍分开。

## 历史

- [完整原状态快照](./archive/2026-11/STATUS-before-workflow-improvement-20261124.md)：按原字节保留，不能作为当前任务索引。
- [月度归档](./ARCHIVE.md)：归档 completed 只表示原任务范围关闭。
