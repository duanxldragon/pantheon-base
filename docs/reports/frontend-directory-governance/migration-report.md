---
title: 前端目录收敛迁移报告（Base → Ops）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/architecture/frontend-directory-governance/migration-mapping.md
updated_at: 2026-12-17
task: 2026-12-16-base-frontend-directory-governance
---

# 前端目录收敛迁移报告

## 1. 目标与边界

本次治理按「只收敛目录职责、不重写实现」原则执行：将唯一残留的 Design System 物理目录 `frontend/src/design-system` 收敛到 `frontend/src/core/theme`，明确 Base 与 Ops 的共享设计边界，并由 Base 稳定发布 v0.26.0 后由 Ops 通过官方 Foundation 资产消费。

明确不做：不重写 Theme Provider/主题运行时/Layout/公共组件/业务页面；不改 Token 值、Light/Dark/品牌语义；不改业务 API、权限、路由、菜单、i18n、数据库与审计；不在 Ops 建立第二套全局 Token/Theme；不保留旧目录长期转发层。

## 2. Base 迁移映射（PR-1，纳入 PR #576）

| 迁移前                                                   | 迁移后                                                | 说明                                                                                                              |
| -------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `frontend/src/design-system/index.ts`                    | `frontend/src/core/theme/index.ts`                    | Design System 导出入口迁入核心主题入口                                                                            |
| `frontend/src/design-system/tokens/index.ts`             | `frontend/src/core/theme/tokens/tokenSource.ts`       | Token 源汇总                                                                                                      |
| `frontend/src/design-system/tokens/primitive/*.ts`       | `frontend/src/core/theme/tokens/primitive/*.ts`       | Primitive Token 源                                                                                                |
| `frontend/src/design-system/tokens/semantic/*.ts`        | `frontend/src/core/theme/tokens/semantic/*.ts`        | Semantic Token 源；`light.ts` / `dark.ts` 共用 `semanticMode.ts` 结构布局（消除 PR 新代码重复，生成结果字节不变） |
| `frontend/src/design-system/tokens/component/*.ts`       | `frontend/src/core/theme/tokens/component/*.ts`       | Component Token 源                                                                                                |
| `frontend/src/design-system/tokens/tokens.generated.css` | `frontend/src/core/theme/tokens/tokens.generated.css` | 生成产物，不手改                                                                                                  |
| `frontend/src/design-system/utilities.css`               | `frontend/src/core/theme/utilities.css`               | 工具类 CSS                                                                                                        |
| `frontend/src/design-system/**`                          | 删除                                                  | 无兼容转发层                                                                                                      |

- 引用同步：`frontend/src/index.css`、`frontend/scripts/{generate-design-tokens,check-design-tokens,check-contrast}.mjs`、单测、Excel/Graph 等消费入口、Foundation 发布清单、结构契约、治理文档与 AI 约束（`AGENTS.md` / `CLAUDE.md` / `AGENTS.en.md`）全部更新。
- 授权等价调整：`frontend/src/components/graph/graph-stage.css` 两个未在任何主题定义的默认变量 `--graph-bg` / `--graph-border` 改为 canonical `--ds-graph-background` / `--ds-graph-border`；生成 CSS 仅源路径注释变化。
- Token 值、主题运行时、Layout、公共组件与业务页面实现未重写。

## 3. Base 治理门禁（PR-2，纳入 PR #576）

- `check:design-tokens` 升级为 schema v2 per-file strict ratchet（`frontend/config/design-token-baseline.json`，per-file 计数与总计数，`expiresAt=2027-03-31`，支持 `--write-baseline --expires-at`），输出 file:line/type/修复建议；负向探针确认新增旧 Token/hardcoded/功能性颜色/计数式 spacing 会被阻断。
- 新增 `check:frontend-architecture`：禁止旧目录与旧路径、校验层级依赖、CSS 入口顺序、全局 `--ds-*` / `--p-*` 声明位置、允许 Ops overlay 注册接缝（`businessOverlayComponentRegistry.ts`），并保留既有 Core→system/auth/platform/lowcode 装配耦合例外。
- `check:contrast` 支持半透明背景合成，4 主题 × Light/Dark 15 组检查；36 条历史 status 色 advisory 保留为独立任务（截止 2027-03-31）。
- 门禁接入前端 `prebuild` 与 CI `Frontend Contract`，并随 Foundation manifest 纳入共享前端所有权。

## 4. Ops 消费与目录收敛（Ops 任务 `2026-12-17-ops-v0260-foundation-and-design-contract`）

- 通过官方 `npm run fetch:base-release -- --release pantheon-base-v0.26.0` 校验并锁定四资产及 Base commit `0845e088589d51a555055302480b9f8f1e220be8`；`VERSION=0.26.0`。
- 从官方快照同步共享前端/脚本/文档文件（含 `frontend/src/core/theme/**`、`frontend/config/design-token-baseline.json`、`frontend/scripts/check-frontend-architecture.mjs`、严格 Token/对比度脚本与 structure contract）；删除 Ops 旧 `frontend/src/design-system`。
- 10 个 allowed-drift 文件保持 Ops overlay 合并版本（`business.go`、`component_registry.go`、`componentRegistry.ts`、`modules.ts`、`businessOverlayComponentRegistry.ts`、`cleanup-generated-modules.mjs`、`frontend/package.json` 业务 smoke 脚本、smoke README 等），未用 Base 快照覆盖 Ops 扩展钩子。
- 新增 Ops 共享设计契约门禁 `scripts/check-shared-design-contract.mjs` 与 2 个单测，接入 `package.json`、`check:business-foundation`、`.github/workflows/quality.yml`、`business-overlay.json` 与继承文档。
- 重建 clean overlay（最终树 5601 个声明/生成文件，含 255 张 UI 回归截图；消费任务提交时为 5336）通过 overlay 契约检查，live 与 clean tree 的 shared drift 均通过（959 shared / 949 identical / 10 allowlisted drift / 459 overlay skipped / 36 derived migrations）。

## 5. 验证结论

- Base：PR #576 合并为 `0845e088...`；PR checks 全绿；Release Gate `49838823273` 与 Full Smoke `49838823339` 成功；SonarCloud main QG `OK` / unresolved `0`。
- Ops：`check:frontend-architecture` 905 files / 451 TS/TSX 通过；`check:design-tokens` strict 通过；`type-check`/`lint`/`build` 通过；`test:unit` 78 文件 / 538 测试通过；`shared-drift`、overlay 54 路径、overlay 测试 61/61、inheritance 0 findings、backend CGO `go test -race ./...` 通过。
- 业务行为、API、权限、菜单、i18n、数据库与审计未改动。

## 6. v0.26.1 例外关闭补注（2026-12-17）

本报告保留 v0.26.0 历史验收时点；`pantheon-base-v0.26.1` 已关闭当时保留的两项例外并完成 Ops 消费：Base PR #578 合并为 `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`，Release Gate `49910510980` / Full Smoke `49910511223` / Foundation Release Cut `49914846738` 成功，GitHub Release 发布 4 个校验资产（bundle SHA-256 `8d9184e297269bdd08ab19659f73b52f0477132ec150a353dc4eb2f7046a219a`，`repo.tar` SHA-256 `57445ed1f6f2f1ef459179a508b437ffcb011a71e42f741ccf58820d4b6538cb`），SonarCloud main 分析 `09e4f690-2971-446d-9d99-29735208a9dc` QG OK / unresolved 0；36 条 status 色对比度 advisory 已通过可访问语义色映射与 120 项 hard-blocking `check:contrast` 关闭（0 advisory），4 张 stale `theme-baseline` 登录快照已按当前登录 UI 刷新并 4/4 通过。Ops 任务 `2026-12-17-ops-v0261-exception-closure-and-consume`（PR #280 合并为 `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`） 通过官方 `fetch:base-release` 锁定并消费 v0.26.1（`VERSION=0.26.1`），并补齐 5 语言 `common.copy`、清理本地 DB 过期菜单行后使 `test:smoke:business:k8s` 20/20 通过；Ops 前端 tokens/contrast/strict/architecture/ui-contract/type-check/lint/build/538 单测及 MinGW CGO `go test -race ./...` 均通过。
