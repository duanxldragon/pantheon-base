# Pantheon Base 当前状态

本页保留当前工作重点；任务状态以 [TASK_INDEX](./TASK_INDEX.md) 和各包 manifest 为准，进度写目标任务 summary。

## 当前版本与任务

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
