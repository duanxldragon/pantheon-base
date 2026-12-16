## 变更摘要

- 改动层级：platform（基础治理与验收文档/证据收口）
- 改动模块：v0.26.0 发布/治理任务证据、README/docs 版本事实、最终交付报告（docs/reports/frontend-directory-governance/）
- 目标问题：记录 `pantheon-base-v0.26.0` 正式发布结果、`pantheon-ops` 消费事实与正/&负向门禁验证，补齐任务书要求的 6 份最终报告并关闭 Base 治理/发布任务。
- 预期影响：仅文档、任务状态与证据收口；无产品源码/运行行为变更。

## Harness 链路

- Task ID：2026-12-16-base-v0260-release
- Task Manifest：.harness/tasks/2026-12-16-base-v0260-release/manifest.json
- Evidence：.harness/evidence/2026-12-16-base-v0260-release/commands.json
- Verification evidence：.harness/evidence/2026-12-16-base-v0260-release/summary.md
- Review Artifact：.harness/evidence/2026-12-16-base-v0260-release/review.md
- OpenSpec change：none
- Trivial change：no
- Quality Profile：ci-workflow
- Ratchet Decision：gate-updated
- GitHub Signal：repo-quality-gate

## Harness adoption markers

- task id: 2026-12-16-base-v0260-release
- task manifest: .harness/tasks/2026-12-16-base-v0260-release/manifest.json
- evidence: .harness/evidence/2026-12-16-base-v0260-release/commands.json
- boundaries: docs/evidence/closure only; no runtime/source changes; Base owns Foundation release and shared governance, Ops consumes via lock
- backend response contract: unchanged (docs/evidence only)
- backend DTO contract: unchanged (docs/evidence only)
- permission contract: unchanged (docs/evidence only)
- audit coverage: unchanged (docs/evidence only)
- visual evidence: Base 32 fresh + 16 fixture PNG retained; Ops final 255 PNG + manifest at .harness/evidence/2026-12-17-ops-ui-regression/screenshots; pre-migration Phase7 48 PNG preserved
- inheritance contract: Ops PR #278 merged a0e6dceb required checks green; Ops UI regression PR #279
- base drift: `pantheon-base-v0.26.0` assets locked and Ops consumption verified; no Base source changes in this PR
- Base/ops inheritance: Base-first; v0.26.0 published (`0845e088...`) and consumed by Ops official fetch/rebuild

## 边界说明

- [x] 本次改动仅涉及单一层级
- [ ] 本次改动涉及跨层，已说明边界与依赖

本 PR 仅收口 Base 平台层文档/证据/任务状态，不修改前端/后端产品源码、菜单、权限、i18n 或审计。Ops 消费与 UI 回归记录分别位于 Ops PR #278（已合并）与 PR #279，本 PR 在 Base 侧登记最终跨仓库验收报告。

## 验证记录

- [x] 后端测试：`go test ./...`（本 PR 无后端源码变更；v0.26.0 Release Gate / Full Smoke 已在 `0845e088` 通过）
- [x] 前端构建：`cd frontend && npm run build`（本 PR 无前端源码变更；v0.26.0 Release Gate 已通过）
- [x] L0 静态契约：`cd frontend && npm run test:smoke:l0`（无源码变更，沿用 v0.26.0 发布证据）
- [x] L1 关键路径 smoke（PR 必过）：`cd frontend && npm run test:smoke:l1`（无源码变更）
- [x] L2 命中模块 smoke：无源码变更；Ops PR #278 CI Smoke Sanity 通过
- [x] 如涉及系统域深链路，已补充专项 smoke：not-applicable（无运行态源码变更）
- [x] 其他专项验证已补充：Base `check:docs-frontmatter`（567 docs）、`check:harness-docs`（0 findings）、`check:harness-inventory`（0 findings）、`check:harness-encoding`（3908 files/0 findings）、`check:structure`（5228 tracked files/0 findings）、`check:task-packet`、`check:evidence`、`check:review --strict` 全部通过
- [x] CodeQL 结果已检查并解释：v0.26.0 Release Gate CodeQL pass；本 PR docs-only
- [x] 如有 open CodeQL alert，已说明：none
- [x] Full Smoke 仅在必要时手动或预发布执行：v0.26.0 Full Smoke run 49838823339 已通过
- [ ] GitHub required checks 通过（PR 创建后由 CI 验证）
- [x] Copilot review 已请求，或已说明不可用：unavailable（Base 治理/发布与 Ops 任务均由独立只读 reviewer subagent 审查并记录）
- [x] 已启用或确认将启用 squash auto-merge：not-enabled（由维护者/CI 合并）

补充说明：

- Base v0.26.0 发布事实：PR #576 merge `0845e088589d51a555055302480b9f8f1e220be8`；annotated tag `pantheon-base-v0.26.0`（tag object `821bc6f09afcac8b5fadcaebf3d75dbc9ea6e044`）；Release Gate `49838823273`、Full Smoke `49838823339`、Foundation Release Cut `49843636146` 成功；SonarCloud main analysis `dde4e16a-d377-4781-b440-4ca7f049b0c7` revision `0845e088...` QG OK / unresolved 0；GitHub Release 四资产 bundle SHA-256 `df6c407c...bfca8`、repo.tar SHA-256 `560b24bb...466d2`。
- Ops 消费 PR #278 merge `a0e6dceb4cb572a322909ce6950963f3b50b5e87`；Ops UI 回归 PR #279（17 页×8 状态×Light/Dark×4 视口 = 255 PNG，0 overflow/page/console error；CMDB 10/10、Service 22/22、Observability 5/5、Platform Contracts 21/21 smoke 通过；K8s smoke 13 例既有 `operations.k8s.pod.menu` 缺失 key 已显式登记）。
- 新增 6 份最终交付报告：`docs/reports/frontend-directory-governance/{migration-report,token-audit-report,theme-compatibility-report,base-ops-drift-report,visual-regression-report,final-acceptance-report}.md`。
- 既有例外保持显式记录：Base 36 条 status 色对比度 advisory（截止 2027-03-31）、stale `theme-baseline` 快照（2026-09-24 vs 2026-10-26 UI copy），未盲改/掩盖。

## 审核留痕

- Copilot review：unavailable（独立只读 reviewer subagent 已完成治理/发布/消费/UI 回归审查）
- CodeQL 结果：v0.26.0 Release Gate CodeQL pass；本 PR docs-only
- GitHub checks 结果：PR 创建后由 CI 验证；本地 docs/task/evidence/review/structure 检查全绿
- Auto-merge：not-enabled
- Duplication Gate 结果：not-applicable（docs-only）
- 是否高风险改动：no（文档/证据收口）
- Residual risk / follow-up：Base 既有对比度 advisory 与 stale theme-baseline 保留；Ops 既有 K8s i18n key 缺口与外部 `Automate Solo PR` 非必需红灯显式登记。

## 检查清单

- [x] 已明确本次改动归属 `platform`
- [x] 未把认证、IAM、组织、配置等系统域职责混写
- [x] 前端新增展示文案已使用 i18n（无产品文案变更）
- [x] 菜单、页面授权、操作授权、接口授权边界保持清晰
- [x] 涉及数据库/权限/菜单/接口变更时，文档已同步（无此类变更）
- [x] 已确认不会泄露敏感配置、账号密码或 Token
- [x] 已确认本次 PR 由 GitHub required checks、CodeQL 和分支保护负责最终合并门禁
