## 变更摘要

- 改动层级：platform
- 改动模块：`frontend/src/core/theme/tokens/**`、`frontend/scripts/check-contrast.mjs`、token 单测、`theme-baseline` 登录快照、可访问性/治理文档与 v0.26.1 发布资料
- 目标问题：关闭 v0.26.0 治理验收中显式保留的 36 条状态色对比度 advisory 例外与过期 `theme-baseline` 登录快照例外
- 预期影响：Light/Dark 状态语义色映射到可访问 primitive，对比度门禁 15 组 × 4 主题 × Light/Dark 全部 hard blocking 且 0 advisory；登录主题基线快照按当前登录 UI 刷新并 4/4 通过；无后端/API/权限/菜单/i18n/主题运行时行为变更

## Harness 链路

- Task ID：2026-12-17-base-v0261-exception-closure
- Task Manifest：.harness/tasks/2026-12-17-base-v0261-exception-closure/manifest.json
- Evidence：.harness/evidence/2026-12-17-base-v0261-exception-closure/commands.json
- Verification evidence：.harness/evidence/2026-12-17-base-v0261-exception-closure/summary.md
- Review Artifact：.harness/evidence/2026-12-17-base-v0261-exception-closure/review.md
- OpenSpec change：none
- Trivial change：no
- Quality Profile：ci-workflow
- Ratchet Decision：gate-updated
- GitHub Signal：repo-quality-gate

## Harness adoption markers

- task id: 2026-12-17-base-v0261-exception-closure
- task manifest: .harness/tasks/2026-12-17-base-v0261-exception-closure/manifest.json
- evidence: .harness/evidence/2026-12-17-base-v0261-exception-closure/commands.json
- boundaries: platform shared tokens/contrast gate/visual snapshot/release metadata only; no backend/API/permission/menu/audit/i18n/theme-runtime changes
- backend response contract: unchanged
- backend DTO contract: unchanged
- permission contract: unchanged
- audit coverage: unchanged
- visual evidence: theme-baseline snapshots refreshed for current login UI, update run 4/4 pass and verification run 4/4 pass; contrast 120 hard checks PASS / 0 advisory
- inheritance contract: consumer consumption of v0.26.1 tracked separately in Ops follow-up PR; no Base lock edits in Base
- base drift: none (this PR is Base authority)
- Base/ops inheritance: Base-first; v0.26.1 will be published and consumed by Ops after Release Gate/Cut

## 边界说明

- [x] 本次改动仅涉及单一层级
- [ ] 本次改动涉及跨层，已说明边界与依赖

仅 Base platform 层共享设计 Token、对比度门禁、视觉快照与发布资料；未修改系统域/业务域运行代码。发布后 Ops 侧消费与既有 i18n 缺口收口在独立 Ops 任务/PR 跟踪。

## 验证记录

- [x] 后端测试：`go test ./...`（无后端源码变更；v0.26.0 Release Gate 已通过）
- [x] 前端构建：`cd frontend && npm run build`（prebuild + Vite PASS）
- [x] L0 静态契约：沿用既有门禁（本 PR 无新增前端页面/契约；prebuild 覆盖）
- [x] L1 关键路径 smoke（PR 必过）：无源码路径变化，由 CI required checks 验证
- [x] L2 命中模块 smoke：not-applicable（设计 Token/对比度/快照/文档变更，无模块业务逻辑）
- [x] 如涉及系统域深链路：not-applicable
- [x] 其他专项验证已补充：frontend `tokens:check`、`check:contrast`（120 hard PASS / 0 advisory）、strict `check:design-tokens`、`check:frontend-architecture`（673 files/306 TS/TSX）、token 单测 7/7、`type-check`/`lint`/`build` PASS；Playwright `theme-baseline` 更新 4/4 + 复验 4/4 PASS；root `check:docs-frontmatter`、`check:harness-docs`、`check:harness-inventory`、`check:harness-encoding`（3918 files/0 findings）、`check:structure`（5238 tracked files/0 findings）、`test:foundation-release`（126 pass/3 skipped/0 fail）、`check:task-packet`、`check:evidence`、`check:review --strict` PASS
- [x] CodeQL 结果已检查并解释：本 PR 改动由 CI Security Gates 验证
- [x] 是否有 open CodeQL alert：none expected（由 PR CI 验证）
- [x] Full Smoke 仅在必要时手动或预发布执行：本 PR 纯设计 Token/对比度/快照/发布资料变更；发布阶段由 Release Gate 验证
- [ ] GitHub required checks 通过（PR 创建后由 CI 验证）
- [x] Copilot review 已请求，或已说明不可用：unavailable（已由独立只读 reviewer subagent 审查并记录 `review.md`）
- [x] 已启用或确认将启用 squash auto-merge：not-enabled（CI 通过后由维护者/代理合并）

补充说明：

- 对比度硬门禁实测：Light panel status 5.42–5.58:1 / soft 4.76–4.87:1；Dark panel 6.04–6.75:1 / soft 4.77–4.96:1；所有 15 组 × 4 主题 × Light/Dark（120 项）PASS，`advisory` 分支已移除。
- 过期 `theme-baseline` 4 张登录快照（indigo/emerald/violet/slate）按当前登录 UI 刷新并复验通过；同时更新 `docs/architecture/ui-accessibility.md` 与 `design-token-governance.md`，移除 advisory 例外描述。
- 已准备 `VERSION=0.26.1`、CHANGELOG、`RELEASE_NOTES_v0.26.1.md`、双语发布索引与 cut notes；合并后执行 Release Gate、tag、Foundation Release Cut 与 Ops 同步（独立任务）。

## 审核留痕

- Copilot review：unavailable（独立只读 reviewer subagent `ses_d7f56fd11ffeRigNv7FlMaTJVw` 审查，结论 `approved_with_documented_follow_up`，P2 文档/收口事项已解决）
- CodeQL 结果：由 Security Gates/CI 验证
- GitHub checks 结果：PR 创建后由 required checks 验证
- Auto-merge：not-enabled
- Duplication Gate 结果：由 CI 验证
- 是否高风险改动：no（共享设计 Token 可访问性修正与门禁/fixture 刷新，无运行时/接口/权限变更）
- Residual risk / follow-up：v0.26.1 发布与 Ops 消费/既有 i18n 缺口收口在后续发布与 Ops PR 跟踪

## 检查清单

- [x] 已明确本次改动归属 `platform`
- [x] 未把认证、IAM、组织、配置等系统域职责混写
- [x] 前端新增展示文案已使用 i18n（无新增展示文案）
- [x] 菜单、页面授权、操作授权、接口授权边界保持清晰
- [x] 涉及数据库/权限/菜单/接口变更时，文档已同步（无此类变更）
- [x] 已确认不会泄露敏感配置、账号密码或 Token
- [x] 已确认本次 PR 由 GitHub required checks、CodeQL 和分支保护负责最终合并门禁
