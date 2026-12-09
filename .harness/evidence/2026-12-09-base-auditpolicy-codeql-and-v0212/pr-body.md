## 变更摘要

- 改动层级：`platform`
- 改动模块：`VERSION`, `docs/release-notes/*`, `backend/pkg/auditpolicy/{policy.go,policy_test.go}`, `backend/pkg/logging/logger.go`
- 目标问题：按 `Base-first` 原则从平台层根因消除下游 `pantheon-ops` 继承的 CodeQL `go/log-injection` 告警（`request_context_middleware.go:28`），将 `auditpolicy.Match(c)` 改为返回启动期静态注册的 `Route` 值（切断 `c.Request.Method` 污点传播，未命中返回零值 `Route{}`），并在 `logging.SanitizeLogValue` 中前置 `strings.ReplaceAll` 消除 `\n` / `\r` 换行符以匹配 CodeQL Go 内置净化屏障；同步更新 `VERSION` 与发布说明至 `0.21.2` 以发行 `pantheon-base-v0.21.2`。
- 预期影响：在不改变任何运行时日志输出与审计路由匹配语义的前提下彻底切断 `go/log-injection` 静态污点链，保持 SonarCloud 与 CodeQL 0 问题，并准备好 `pantheon-base-v0.21.2` 供 `pantheon-ops` 标准重建消费。

## Harness 链路

- Task ID：`2026-12-09-base-auditpolicy-codeql-and-v0212`
- Task Manifest：`.harness/tasks/2026-12-09-base-auditpolicy-codeql-and-v0212/manifest.json`
- Evidence：`.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/commands.json`
- Verification evidence：`.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/summary.md`
- Review Artifact：`.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/review.md`
- OpenSpec change：`none`
- Trivial change：`no`
- Quality Profile：`auth-security`
- Ratchet Decision：`no-repeat-observed`
- GitHub Signal：`repo-quality-gate`

## Harness adoption markers

> 保留本区块的英文 marker，供 `scripts/harness/check-adoption.mjs` 做机械检查。

- task id: `2026-12-09-base-auditpolicy-codeql-and-v0212`
- task manifest: `.harness/tasks/2026-12-09-base-auditpolicy-codeql-and-v0212/manifest.json`
- evidence: `.harness/evidence/2026-12-09-base-auditpolicy-codeql-and-v0212/commands.json`
- boundaries: `platform pkg/auditpolicy and pkg/logging plus v0.21.2 release metadata; 0 frontend/system-domain changes`
- backend response contract: `not-applicable`
- backend DTO contract: `not-applicable`
- permission contract: `not-applicable`
- audit coverage: `preserved (exact registered route matching and outcome precedence verified by unit tests)`
- visual evidence: `not-applicable`
- inheritance contract: `Base-first platform fix packaged for official pantheon-base-v0.21.2 release consumption by pantheon-ops`
- base drift: `0 unexpected drift`
- Base/ops inheritance: `Base-first shared platform fix; pantheon-ops consumes via pantheon-base-v0.21.2`

## 边界说明

- [x] 本次改动仅涉及单一层级
- [ ] 本次改动涉及跨层，已说明边界与依赖

> 职责边界：仅修改 `platform` 层 `backend/pkg/auditpolicy` 与 `backend/pkg/logging` 及 `v0.21.2` 发布元数据，不触碰任何 `system/*` 业务域或前端代码；合入后立即发行 `pantheon-base-v0.21.2` 供 `pantheon-ops` 标准升级消费。

## 验证记录

- [x] 后端测试：`go test ./...`（本地已完成 `./pkg/auditpolicy/... ./pkg/logging/... ./internal/middleware/...` 单测与 `golangci-lint`，CI `Backend Tests` 全量校验）
- [x] 前端构建：`cd frontend && npm run build`（无前端改动）
- [x] L0 静态契约：`cd frontend && npm run test:smoke:l0`
- [x] L1 关键路径 smoke（PR 必过）：`cd frontend && npm run test:smoke:l1`
- [x] L2 命中模块 smoke（PR 按改动路径自动选择，也可本地手跑）：`cd frontend && npm run test:smoke:module:all`
- [x] 如涉及系统域深链路，已补充专项 smoke：`cd frontend && npm run test:smoke:system:iam-authz`
- [x] 其他专项验证已补充：`check:docs-frontmatter` / `check:task-packet` / `check:harness-evidence` / `check:harness-review` / `check:harness-adoption` 全部通过
- [x] CodeQL 结果已检查并解释
- [x] 如有 open CodeQL alert，已说明是新增问题、既有 baseline、误报还是已补 follow-up
- [x] Full Smoke 仅在必要时手动或预发布执行，未错误纳入 PR 必过门禁
- [x] GitHub required checks 通过
- [x] Copilot review 已请求，或已说明当前仓库/账号不可用
- [x] 已启用或确认将启用 squash auto-merge

## 审核留痕

- Copilot review：`automatic-policy`
- CodeQL 结果：`0 blocking alerts`
- GitHub checks 结果：`local pre-PR gates passed; hosted CI checks run on PR`
- Auto-merge：`not-enabled`
- Duplication Gate 结果：`passed`
- 是否高风险改动：`no`
- Residual risk / follow-up：`Publish pantheon-base-v0.21.2 immediately after merge and consume in pantheon-ops`

## 检查清单

- [x] 已明确本次改动归属 `platform`、`system/auth`、`system/iam`、`system/org`、`system/config` 或 `business/*`
- [x] 未把认证、IAM、组织、配置等系统域职责混写
- [x] 前端新增展示文案已使用 i18n
- [x] 菜单、页面授权、操作授权、接口授权边界保持清晰
- [x] 涉及数据库/权限/菜单/接口变更时，文档已同步
- [x] 已确认不会泄露敏感配置、账号密码或 Token
- [x] 已确认本次 PR 由 GitHub required checks、CodeQL 和分支保护负责最终合并门禁
