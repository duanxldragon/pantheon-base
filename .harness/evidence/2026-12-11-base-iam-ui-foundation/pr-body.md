## 变更摘要

- 改动层级：`system/iam`，以及平台层隔离验证入口与 Foundation 发版资料。
- 改动模块：角色列表、角色成员计数、用户列表窄屏批量操作、Playwright 启动器。
- 目标问题：在现有后台页面显示角色授权概况，并在选择用户后显示窄屏批量操作。
- 预期影响：下游通过 Foundation v0.22.0 接入相同功能。

## Harness 链路

- Task ID：`2026-12-11-base-iam-ui-foundation`
- Task Manifest：`.harness/tasks/2026-12-11-base-iam-ui-foundation/manifest.json`
- Evidence：`.harness/evidence/2026-12-11-base-iam-ui-foundation/commands.json`
- Verification evidence：`.harness/evidence/2026-12-11-base-iam-ui-foundation/summary.md`
- Review Artifact：`.harness/evidence/2026-12-11-base-iam-ui-foundation/review.md`
- OpenSpec change：`none`
- Trivial change：`no`
- Quality Profile：`permission-policy`
- Ratchet Decision：`sensor-added`
- GitHub Signal：`repo-quality-gate`

## Harness adoption markers

- task id: `2026-12-11-base-iam-ui-foundation`
- task manifest: `.harness/tasks/2026-12-11-base-iam-ui-foundation/manifest.json`
- evidence: `.harness/evidence/2026-12-11-base-iam-ui-foundation/commands.json`
- boundaries: `system/iam role and user lists, platform verification, official Base Foundation`
- backend response contract: `role list memberCount is an optional number`
- backend DTO contract: `RoleListResp.MemberCount is omitted without member-read authorization or data`
- permission contract: `current tenant and concrete GET role members policy`
- audit coverage: `existing role and user mutation routes retain their audit policy`
- visual evidence: `.harness/evidence/2026-12-11-base-iam-ui-foundation/screenshots/`
- inheritance contract: `verified v0.22.0 Foundation assets and overlay rebuild`
- base drift: `verify when Ops adopts the official v0.22.0 asset set`
- Base/ops inheritance: `Base-first; Ops consumes before business UI changes`

## 边界说明

IAM 负责成员读取授权和角色、用户列表。平台层验证入口启动隔离栈，沿用原 npm 烟测命令。Ops 通过正式发行消费共享变更。

## 验证记录

- Windows MinGW 与 CGO 全量 Go 竞态，真实 MySQL 与两套隔离 Redis。
- IAM 角色授权与系统路由 Chromium 烟测，角色计数含租户与受限权限反例。
- 前端 lint、类型检查、单测、生产构建及烟测脚本回归。
- `.harness/evidence/2026-12-11-base-iam-ui-foundation/commands.json` 记录通过项和截图。GitHub 的 CI、CodeQL、SonarCloud 与正式发行门禁以候选提交的实际结果为准。

## 审核留痕

- Copilot review：`automatic-policy`。两份独立审查记录附在任务证据中。
- CodeQL 结果：本地安全模式检查通过。候选提交由 GitHub CodeQL 扫描。
- GitHub checks 结果：本地发版前检查通过。PR 合并依照托管必过检查。
- Auto-merge：`not-enabled`。PR 创建后按仓库流程检查合并状态。
- Duplication Gate 结果：托管分析随候选提交执行。
- 是否高风险改动：`yes`。独立评审覆盖 IAM 成员统计授权与租户边界。
- Residual risk / follow-up：合并 SHA 通过 Release Gate Summary 后校验正式发行的 tag 和四个资产。Ops 消费验证锁和业务 overlay。

## 检查清单

- [x] 角色成员数按租户和现有成员读取权限返回
- [x] 前端文案接入五份语言资源
- [x] 记录桌面与窄屏渲染证据
- [x] Foundation 消费边界与升级说明已记录
