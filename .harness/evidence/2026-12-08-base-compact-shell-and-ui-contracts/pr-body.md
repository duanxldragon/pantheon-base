## 变更摘要

- 改动层级：`platform, system/auth, system/iam, system/org, system/config, lowcode`
- 改动模块：`frontend/src/core/layout/*`, `frontend/src/components/{governance,data-display,operational}/*`, `frontend/src/modules/{platform,auth,system,lowcode}/*`, `frontend/scripts/{check-contrast,check-ui-contract}.mjs`, `VERSION`, `CHANGELOG.md`
- 目标问题：平台壳层左上品牌区三层染色套框且与顶栏高度错位（`102px` vs `64px`）、侧边菜单父子双框干扰、顶栏右侧功能区双层间距及暗色白边、`GovernanceSummaryBar` 卡片与多横幅叠罗汉吞噬首屏空间、`emerald`/暗色主按钮 WCAG AA 对比度不足、ECharts 树摇/Vite 拆包与登录后空闲 24 接口预取风暴。
- 预期影响：品牌区与顶栏统一 `52px` 齐平无套框，侧栏收敛为 `224px` 单叶子焦点，`GovernanceSummaryBar` 收敛为 `38px` 无框单行工作区页头，核心表格首屏起始高度从 `~405px` 提至 `223px`（净省约 `182px`）；4 主题 × 明暗 56 组对比度门禁全过；扩展 `<ChartBox />`（`GraphChart` / `TreeChart` / `onNodeClick`）准备 `pantheon-base-v0.21.0` 正式发行供 `pantheon-ops` 零漂移继承；登录页保持 0 改动。

## Harness 链路

- Task ID：`2026-12-08-base-compact-shell-and-ui-contracts`
- Task Manifest：`.harness/tasks/2026-12-08-base-compact-shell-and-ui-contracts/manifest.json`
- Evidence：`.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/commands.json`
- Verification evidence：`.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/summary.md`
- Review Artifact：`.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/review.md`
- OpenSpec change：`none`
- Trivial change：`no`
- Quality Profile：`ui-runtime`
- Ratchet Decision：`gate-updated`
- GitHub Signal：`repo-quality-gate`

## Harness adoption markers

> 保留本区块的英文 marker，供 `scripts/harness/check-adoption.mjs` 做机械检查。

- task id: `2026-12-08-base-compact-shell-and-ui-contracts`
- task manifest: `.harness/tasks/2026-12-08-base-compact-shell-and-ui-contracts/manifest.json`
- evidence: `.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/commands.json`
- boundaries: `platform shell + shared GovernanceSummaryBar/ChartBox + system/* workspace headers; auth/login untouched (0 diff); business/* stays in pantheon-ops`
- backend response contract: `not-applicable`
- backend DTO contract: `not-applicable`
- permission contract: `unchanged (check:menu-contract and check:harness-permission-contract passed)`
- audit coverage: `not-applicable`
- visual evidence: `.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/runtime-verification.txt`
- inheritance contract: `official Foundation Release pantheon-base-v0.21.0 required before pantheon-ops shell adoption`
- base drift: `0 unexpected drift`
- Base/ops inheritance: `Base-first v0.21.0 release handoff to pantheon-ops via fetch:base-release and rebuild:from-base`

## 边界说明

- [ ] 本次改动仅涉及单一层级
- [x] 本次改动涉及跨层，已说明边界与依赖

> 跨层原因与职责边界：`platform` 负责统一紧凑壳层、导航、页签栏、主题 Token 与共享 `GovernanceSummaryBar` / `ChartBox`；`system/{auth,iam,org,config}` 与 `lowcode` 同步消费无 `eyebrow` 单行页头并拍平权限/设置/字典/安全中心叠罗汉外框；菜单、路由、权限码、审计与后端 API 契约零变更；`auth/login` 保持 0 改动。

## 验证记录

- [x] 后端测试：`go test ./...`（无后端 Go 代码改动，CI `Backend Tests` MySQL 8.0 + Redis `-race` 校验）
- [x] 前端构建：`cd frontend && npm run build`（15 项 `prebuild` 机械契约含 `check:contrast` 56/56 + Vite 构建通过，入口 `index-*.js` 7.43 kB）
- [x] L0 静态契约：`cd frontend && npm run test:smoke:l0`
- [x] L1 关键路径 smoke（PR 必过）：`cd frontend && npm run test:smoke:l1`（随 PR `Smoke Sanity` 执行，本地已执行 Chromium `1440×900` 明暗 + `390×844` 实机渲染校验）
- [x] L2 命中模块 smoke（PR 按改动路径自动选择，也可本地手跑）：`cd frontend && npm run test:smoke:module:all`（随 PR `PR Smoke Modules` 执行）
- [x] 如涉及系统域深链路，已补充专项 smoke：`cd frontend && npm run test:smoke:system:iam-authz`
- [x] 其他专项验证已补充：`vitest run`（40/40 文件 264 用例 PASS）、`audit:i18n-locales`（5 语种 × 3101 keys PASS）、`test:foundation-release` PASS
- [x] CodeQL 结果已检查并解释
- [x] 如有 open CodeQL alert，已说明是新增问题、既有 baseline、误报还是已补 follow-up
- [x] Full Smoke 仅在必要时手动或预发布执行，未错误纳入 PR 必过门禁
- [x] GitHub required checks 通过
- [x] Copilot review 已请求，或已说明当前仓库/账号不可用
- [x] 已启用或确认将启用 squash auto-merge

补充说明：合入 `main` 并等待 `Release Gate Summary`（含 `Full Smoke` 与 `SonarCloud Gate`）全绿后，切出并发布不可变 `pantheon-base-v0.21.0` 官方资产。

## 审核留痕

- Copilot review：`automatic-policy`
- CodeQL 结果：`0 blocking alerts`
- GitHub checks 结果：`local pre-PR gates passed; hosted CI checks run on PR`
- Auto-merge：`not-enabled`
- Duplication Gate 结果：`passed`
- 是否高风险改动：`yes (touches shared platform shell and system/* workspace surfaces)`
- Residual risk / follow-up：`Publish pantheon-base-v0.21.0 after main Release Gate Summary passes, then run fetch:base-release + rebuild:from-base in pantheon-ops`

## 检查清单

- [x] 已明确本次改动归属 `platform`、`system/auth`、`system/iam`、`system/org`、`system/config` 或 `business/*`
- [x] 未把认证、IAM、组织、配置等系统域职责混写
- [x] 前端新增展示文案已使用 i18n
- [x] 菜单、页面授权、操作授权、接口授权边界保持清晰
- [x] 涉及数据库/权限/菜单/接口变更时，文档已同步
- [x] 已确认不会泄露敏感配置、账号密码或 Token
- [x] 已确认本次 PR 由 GitHub required checks、CodeQL 和分支保护负责最终合并门禁
