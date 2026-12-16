## 变更摘要

- 改动层级：`platform`（Base 前端核心基础设施/Design System 治理、Foundation release 所有权、发版资料）。
- 改动模块：`frontend/src/core/theme`、`frontend/scripts`、`frontend/tests/unit/core/theme`、Foundation release manifest/ownership、架构/治理文档、AI 约束、`VERSION`/CHANGELOG/发布说明。
- 目标问题：收敛 `frontend/src/design-system` 与 `core/theme` 的职责分散，建立 Token/Theme/组件/页面模式/AI 编码与视觉回归治理门禁，并按 Base → Ops 顺序发布 `pantheon-base-v0.26.0`。
- 预期影响：Base 前端 token 源/生成 CSS/utilities/barrel 统一到 `frontend/src/core/theme`；`check:design-tokens` 升级为严格 ratchet、新增 `check:frontend-architecture` 并接入 prebuild/CI `Frontend Contract`；Token 值、主题运行时、公共组件 API、业务 API/权限/菜单/i18n 不变；发布后 Ops 通过官方 Foundation release 同步。

## Harness 链路

- Task ID：`2026-12-16-base-frontend-directory-governance`
- Task Manifest：`.harness/tasks/2026-12-16-base-frontend-directory-governance/manifest.json`
- Evidence：`.harness/evidence/2026-12-16-base-frontend-directory-governance/commands.json`
- Verification evidence：`.harness/evidence/2026-12-16-base-frontend-directory-governance/summary.md`
- Review Artifact：`.harness/evidence/2026-12-16-base-frontend-directory-governance/review.md`
- OpenSpec change：`none`
- Trivial change：`no`
- Quality Profile：`ui-runtime`
- Ratchet Decision：`gate-updated`
- GitHub Signal：`repo-quality-gate`

## Harness adoption markers

- task id: `2026-12-16-base-frontend-directory-governance`
- task manifest: `.harness/tasks/2026-12-16-base-frontend-directory-governance/manifest.json`
- evidence: `.harness/evidence/2026-12-16-base-frontend-directory-governance/commands.json`
- boundaries: `platform frontend core/theme + architecture docs + Foundation release ownership + release metadata; no backend/system/business logic changes`
- backend response contract: `none`
- backend DTO contract: `none`
- permission contract: `none`
- audit coverage: `none`
- visual evidence: `.harness/evidence/2026-12-16-base-frontend-directory-governance/visual/manifest.json`
- inheritance contract: `Base shared frontend ownership updated (frontend/src/core + token/architecture gates); Ops consumes official v0.26.0 after publication`
- base drift: `not-applicable (Base source repository); Ops drift verified during downstream consumption`
- Base/ops inheritance: `Base-first; Ops directory sync and shared design contract gates start only after pantheon-base-v0.26.0 publication`

## 边界说明

- [x] 本次改动仅涉及单一层级
- [x] 本次改动涉及跨层，已说明边界与依赖
- 平台层：Base 拥有 Token、主题运行时、公共组件与设计规范；本次只迁移 `design-system/{tokens,utilities.css,index.ts}` 到 `core/theme`，不重写 Theme Provider、Layout、公共组件或业务页面。
- 系统域/业务域：未修改 Base system/business 页面行为，未修改 API、数据库、权限、路由、菜单、审计或 i18n 资源。
- 目录迁移映射：
  - `frontend/src/design-system/tokens/**` → `frontend/src/core/theme/tokens/**`（token barrel 拆为 `index.ts` + `tokenSource.ts` 以满足 barrel-only 结构契约）
  - `frontend/src/design-system/utilities.css` → `frontend/src/core/theme/utilities.css`
  - `frontend/src/design-system/index.ts` → `frontend/src/core/theme/index.ts`（保持等价 barrel）
  - `frontend/tests/unit/design-system/tokens.test.ts` → `frontend/tests/unit/core/theme/tokens.test.ts`
  - `frontend/src/design-system/` 已删除，不保留长期转发层；`core/theme` 运行时文件、`components/**`、`assets/list-page.css` 原路径保留。
- Foundation 发布所有权：manifest `sharedPaths.frontend` 移除 `frontend/src/design-system`，新增 `frontend/config/design-token-baseline.json` 与 `frontend/scripts/check-frontend-architecture.mjs`（`frontend/src/core` 已覆盖 tokens/utilities）。
- 发布资料：`VERSION=0.26.0`、CHANGELOG、`docs/release-notes/RELEASE_NOTES_v0.26.0.md`、双语索引、README/docs 预发布措辞与 `.harness/evidence/2026-12-16-base-v0260-release/notes/`；正式 tag/资产与 Ops 消费在合并后执行并单独留证。

## 验证记录

- [x] 后端测试：未改动后端；本次不涉及 Go 变更。
- [x] 前端构建：`cd frontend && npm run build` 通过（prebuild 全部契约 + `tsc -b` + Vite 生产构建 exit 0）。
- [x] 静态门禁：`tokens:check`、`check:design-tokens`（strict ratchet）、`check:frontend-architecture`（673 files / 306 TS/TSX after semanticMode refactor）、`check:contrast`、`check:ui-contract`（337 files / 0 findings）、`check:shell-visual-contract`、`type-check`、`lint` 全部通过。
- [x] 单元/门禁回归：`npx vitest run tests/unit/core/theme/tokens.test.ts` 6/6；`npm run test:foundation-release` 126 pass / 3 skipped (Windows leaf-symlink) / 0 fail。
- [x] Root 门禁：`check:structure`（5217 files / 0 findings）、`check:docs-frontmatter`（561 docs）、`check:ui-tokens`（exit 0）、`check:harness-encoding`（3895 files）/`inventory`/`docs`/`checker-wiring` 均通过。
- [x] 新违规阻断验证：临时注入含硬编码色/旧 Token/非标准间距/模块 `--ds-*` 声明的探针文件，`check:design-tokens` 与 `check:frontend-architecture` 均 exit 1，并输出 `file:line [type] content — Fix:`；清理后恢复通过。新增覆盖：函数式 `rgb()/hsl()` 颜色字面量、重复非标准间距计数、`--expires-at` 校验及基线与架构门禁边界。
- [x] SonarCloud PR 新代码重复率（7.9% > 3%，来自迁移后 light/dark 语义表结构重复）已通过 `semantic/semanticMode.ts` 共享布局重构消除，Token 值/顺序与生成 CSS 字节不变；推送后重新验证托管检查。
- [x] Token 等价性：`tokens.generated.css` 除源路径注释外与 v0.25.0 相同；`utilities.css` 字节一致；`tokenSource.ts` 与旧 `tokens/index.ts` 字节一致；`core/theme/index.ts` 与旧 `design-system/index.ts` 字节一致。
- [x] 渲染证据：`.harness/evidence/2026-12-16-base-frontend-directory-governance/visual/` 保存 32 张新截图（登录 4 品牌 × Light/Dark 1440×900；设计体系布局/Modal/Drawer/Workbench 多视口 Light/Dark）+ manifest（32 条记录，`overflowX=0`、0 page error、0 非网络 console error）及 16 张运营 fixture 截图（dashboard 部分失败隔离/重试、条件编辑器/步骤主题状态，`visual/fixtures/manifest.json` 索引）；既有 `theme-baseline.spec.ts` 快照因 2026-09-24 旧基线落后于 2026-10-26 登录 UI 变化而预存失败，未盲改快照，已记录在证据中。
- [x] 补充说明：`check:contrast` 硬门禁 4 品牌 × Light/Dark 通过；Light status success/warning 等 36 条历史对比度 advisory 已显式记录于 `docs/architecture/ui-accessibility.md`（独立可访问性任务 2027-03-31 前修复，本次不借迁移改色）。

## 风险与回滚

- 风险：Token 目录迁移可能漏改路径、CI 严格门禁可能暴露历史未清理引用、消费者（Ops）业务代码仍使用旧 Token 别名。
- 控制：全仓 active 源码/脚本/配置路径扫描 + 新架构门禁；Token 产物字节等价验证；严格基线按 token+文件计数 ratchet 并设置到期日；先发布 Base 稳定版本再由 Ops 通过官方资产重建、迁移业务侧旧 Token 引用并执行共享契约门禁。
- 回滚：本 PR 为目录/路径映射与治理门禁提交，可按单个 revert 回滚到 v0.25.0 目录布局；不影响后端/数据库/权限/菜单/i18n；如发布后发现严重问题，保留已发布 tag 不可变并回退消费方 lock 到 `pantheon-base-v0.25.0`。
- 后续：独立 review 完成后更新 manifest/STATUS/TASK_INDEX；合并后执行 Release Gate、打 tag `pantheon-base-v0.26.0` 并通过 Foundation Release Cut 发布 4 个校验资产，再执行 Ops 同步 PR-3/PR-4 与真实数据 UI 回归 PR-5。

## 审核留痕

- Copilot review：`unavailable`（solo maintainer repository；已使用独立只读 reviewer subagent 完成 L2 审查）
- CodeQL 结果：候选提交由 GitHub CodeQL 扫描；本次未改动后端/权限/密钥逻辑。
- GitHub checks 结果：PR 创建后由托管必需检查（Quality Gates/Security Gates/Unit Tests/CI Summary 等）决定，合并前必须全绿。
- Auto-merge：`not-enabled`（按仓库流程检查合并门禁）
- Duplication Gate 结果：候选提交由 Quality Gates 执行。
- 是否高风险改动：`yes`（共享前端基础设施目录、严格 Token 门禁与 Foundation 发布所有权）。
- Residual risk / follow-up：既有 stale `theme-baseline` 快照预存失败、status 对比度 36 条 advisory、legacy token/cold CSS 基线需在 2027-03-31 前分批清理；Base v0.26.0 正式 tag/资产与 Ops 消费在独立发布/消费任务留证。

## 检查清单

- [x] 已明确本次改动归属 `platform`
- [x] 未把认证、IAM、组织、配置等系统域职责混写
- [x] 未新增前端展示文案（仅文档/治理文本）
- [x] 菜单、页面授权、操作授权、接口授权边界保持清晰（无变化）
- [x] 文档/测试/脚本/门禁已同步更新
- [x] 已确认不会泄露敏感配置、账号密码或 Token
- [x] 已确认合并需 GitHub required checks / CodeQL / 分支保护全绿，不贴 `solo-override`
