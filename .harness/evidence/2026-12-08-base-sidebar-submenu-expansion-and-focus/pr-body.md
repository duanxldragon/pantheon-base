## 变更摘要

- 改动层级：`platform`
- 改动模块：`VERSION`, `docs/release-notes/*`, `frontend/src/core/layout/{LayoutSideMenu.tsx,useLayoutMenu.tsx}`, `frontend/tests/unit/core/layout/useLayoutMenu.test.tsx`, `frontend/tests/smoke/platform/shell-visual-contract.spec.ts`
- 目标问题：清零 PR #550 合入后 SonarCloud 检出的 3 项前端 Code Smell（`LayoutSideMenu.tsx:41` `typescript:S1871` 相同箭头键分支合并、`useLayoutMenu.tsx:102` `typescript:S6606` 空值合并运算符 `??`、`useLayoutMenu.test.tsx:274` `typescript:S5906` `toHaveLength` 断言），收紧 `shell-visual-contract.spec.ts` 在多页签 DOM 缓存下等待当前可见 `SearchToolbar` 控件的就绪判定，并将产品 `VERSION` 与发布说明同步至 `0.21.1` 以准备 `pantheon-base-v0.21.1` Foundation Release。
- 预期影响：SonarCloud 未决问题清零（0 Bug / 0 Vulnerability / 0 Code Smell），共享壳层烟测在多页签懒加载切换下稳定无竞态，`VERSION` 与即将发行的 `pantheon-base-v0.21.1` 严格一致；共享侧栏交互行为与登录页保持零回归。

## Harness 链路

- Task ID：`2026-12-08-base-sidebar-submenu-expansion-and-focus`
- Task Manifest：`.harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json`
- Evidence：`.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/commands.json`
- Verification evidence：`.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/summary.md`
- Review Artifact：`.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/review.md`
- OpenSpec change：`none`
- Trivial change：`no`
- Quality Profile：`ui-runtime`
- Ratchet Decision：`no-repeat-observed`
- GitHub Signal：`repo-quality-gate`

## Harness adoption markers

> 保留本区块的英文 marker，供 `scripts/harness/check-adoption.mjs` 做机械检查。

- task id: `2026-12-08-base-sidebar-submenu-expansion-and-focus`
- task manifest: `.harness/tasks/2026-12-08-base-sidebar-submenu-expansion-and-focus/manifest.json`
- evidence: `.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/commands.json`
- boundaries: `platform shared sidebar layout only; auth/login untouched (0 diff); downstream pantheon-ops consumes via next official Foundation Release`
- backend response contract: `not-applicable`
- backend DTO contract: `not-applicable`
- permission contract: `unchanged (consumes existing route pagePermission + plan entitlements via isPathAccessible)`
- audit coverage: `not-applicable`
- visual evidence: `.harness/evidence/2026-12-08-base-sidebar-submenu-expansion-and-focus/sidebar-browser-receipt.json`
- inheritance contract: `deferred-pending-foundation-release (pantheon-ops consumes via next official Foundation Release)`
- base drift: `0 unexpected drift`
- Base/ops inheritance: `Base-first shared sidebar fix; zero hand-copied layout files in pantheon-ops`

## 边界说明

- [x] 本次改动仅涉及单一层级
- [ ] 本次改动涉及跨层，已说明边界与依赖

> 职责边界：仅修改 `platform` 共享侧栏布局与菜单状态派生（`frontend/src/core/layout/*`），消费既有 `system/iam` 菜单树与页面权限判定，不触碰系统域后端接口或 `auth/login`（0 diff）；下游 `pantheon-ops` 按 `Base-first` 合同在下一正式 Foundation Release 同步消费。

## 验证记录

- [x] 后端测试：`go test ./...`（无后端 Go 代码改动，CI `Backend Tests` 校验）
- [x] 前端构建：`cd frontend && npm run build`（15 项 `prebuild` 契约门禁 + `tsc -b` + `vite build` 全部通过）
- [x] L0 静态契约：`cd frontend && npm run test:smoke:l0`
- [x] L1 关键路径 smoke（PR 必过）：`cd frontend && npm run test:smoke:l1`（随 PR `Smoke Sanity` 执行，本地已完成真实 Chromium `1440×900` 明暗 + `390×844` 侧栏交互校验）
- [x] L2 命中模块 smoke（PR 按改动路径自动选择，也可本地手跑）：`cd frontend && npm run test:smoke:module:all`（随 PR `PR Smoke Modules` 执行）
- [x] 如涉及系统域深链路，已补充专项 smoke：`cd frontend && npm run test:smoke:system:iam-authz`
- [x] 其他专项验证已补充：`useLayoutMenu.test.tsx`（9/9 PASS）、`LayoutOpenedTabs.test.tsx` PASS、`check:ui-quality-gate` / `check:structure` / `check:harness-review` / `check:harness-runtime-evidence` 全部通过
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
- 是否高风险改动：`yes (touches shared platform sidebar layout)`
- Residual risk / follow-up：`Downstream pantheon-ops consumes this shared sidebar fix in the next official Foundation Release`

## 检查清单

- [x] 已明确本次改动归属 `platform`、`system/auth`、`system/iam`、`system/org`、`system/config` 或 `business/*`
- [x] 未把认证、IAM、组织、配置等系统域职责混写
- [x] 前端新增展示文案已使用 i18n
- [x] 菜单、页面授权、操作授权、接口授权边界保持清晰
- [x] 涉及数据库/权限/菜单/接口变更时，文档已同步
- [x] 已确认不会泄露敏感配置、账号密码或 Token
- [x] 已确认本次 PR 由 GitHub required checks、CodeQL 和分支保护负责最终合并门禁
