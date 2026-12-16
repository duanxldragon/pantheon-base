---
title: Base/Ops 继承与共享漂移报告
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/architecture/frontend-directory-governance/dependency-analysis.md
updated_at: 2026-12-17
task: 2026-12-16-base-v0260-release
---

# Base/Ops 继承与共享漂移报告

## 1. 继承关系与发布锚点

- Base 权威版本：`pantheon-base-v0.26.0`，commit `0845e088589d51a555055302480b9f8f1e220be8`。
- Ops 消费方式：官方 `npm run fetch:base-release -- --release pantheon-base-v0.26.0` 校验 tag/四资产后更新 `foundation-release.lock.json`；随后以 `.foundation/releases/pantheon-base-v0.26.0/repo` 官方快照与 `npm run rebuild:from-base -- --target .tmp/clean-base-overlay` 重建。
- 资产绑定：bundle SHA-256 `df6c407ca901dc7ef7c809ab1823f2d8031daaefe8a01996649a2d4fcdcbfca8`（49,654,514 bytes），`repo.tar` SHA-256 `560b24bbd142be377e9a64a1db4ad6ecd97bf2269516768e3b754733ec2466d2`（82,339,840 bytes），sidecar 均校验一致。
- Ops `VERSION` = `0.26.0`，`foundation-release.lock.json` `baseCommit` = `0845e088...`。

## 2. 共享资产与所有权

- Foundation 共享所有权包含 `frontend/src/core/**`（含 `core/theme/**`）、`frontend/config/design-token-baseline.json`、`frontend/scripts/check-frontend-architecture.mjs`、严格 Token/对比度/生成脚本、`frontend/src/index.css`、`frontend/package.json` prebuild 门禁链与 structure contract。
- Ops 侧不存在第二套全局 Token/Theme 目录或脚本；旧 `frontend/src/design-system` 已删除，无转发层，无活跃旧路径引用。
- Ops 新增共享设计契约门禁 `scripts/check-shared-design-contract.mjs` 与 `tests/scripts/check-shared-design-contract.test.mjs`，作为 Ops 侧 overlay 治理文件声明于 `business-overlay.json`；门禁校验 lock/VERSION 对齐、canonical Token/Theme 文件存在、旧目录缺失、CSS 入口顺序、活跃源码无旧路径、全局 Token 声明只位于 `core/theme`、业务模块不绕过主题运行时、prebuild 含 Token/架构门禁、overlay 不声明 Base 设计路径。当前扫描 764 files / 190 business files，PASS；单测 4/4。

## 3. 漂移与 Overlay 检查结果

| 检查                                                    | 结果                                                                                                                                     |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `fetch:base-release -- --release pantheon-base-v0.26.0` | PASS，官方资产/校验和行为一致并锁定                                                                                                      |
| `rebuild:from-base --target .tmp/clean-base-overlay`    | PASS，生成 5601 个声明/生成 Ops 文件（最终含 255 张 UI 回归截图；消费任务提交时为 5336）                                                 |
| `check:business-overlay --root .tmp/clean-base-overlay` | PASS（54 declared paths）                                                                                                                |
| `check:shared-drift -- --root .tmp/clean-base-overlay`  | PASS：959 shared files，949 identical，10 allowlisted drift，459 business-overlay files skipped，36 derived business migrations verified |
| live `check:shared-drift`                               | PASS：同上（比对官方 v0.26.0 快照）                                                                                                      |
| `check:business-overlay` / `test:business-overlay`      | PASS：54 路径 / 61/61 测试                                                                                                               |
| `check:inheritance-contract`                            | PASS：strict 0 findings / 0 warnings                                                                                                     |
| `check:structure`（Base 与 Ops）                        | PASS（Ops 7245 tracked files / 0 findings；Base 以最终 commit 为准）                                                                     |
| `check:encoding`（Ops）                                 | PASS（5733 scanned files / 0 findings）                                                                                                  |
| `check:checker-wiring`（Ops）                           | 37 checkers / 36 wired / 1 documented exception / 0 unwired                                                                              |

### 10 个 Allowlisted Drift（均有明确 Ops overlay 理由）

1. `frontend/package.json` — 保留 Ops business smoke scripts 并合入 Base v0.26.0 prebuild/严格门禁。
2. `backend/modules/business/business.go` — Ops overlay 初始化接入点。
3. `backend/modules/system/iam/menu/component_registry.go` — Ops 业务组件注册 key。
4. `frontend/src/core/router/componentRegistry.ts` — overlay 注册合并钩子。
5. `frontend/src/core/router/modules.ts` — overlay 业务模块导入钩子。
6. `frontend/src/core/router/businessOverlayComponentRegistry.ts` — Ops-only overlay 注册表（Base 预留接缝）。
7. `frontend/scripts/cleanup-generated-modules.mjs` — 生成模块清理时保留 overlay 所属文件。
8. `frontend/tests/smoke/README.md` — Ops 业务 smoke 索引追加。
9. `backend/modules/business/business_overlay_registry.go` — Ops overlay 注册表文件。
10. `backend/modules/system/iam/menu/business_overlay_component_registry.go` — Ops overlay 组件注册文件。

所有漂移均为 Base 预留扩展点或声明式 overlay 注册文件，不构成共享源码分叉，也不形成独立 Ops 设计系统。generic 平台/系统域变更遵循 Base-first，本次全部在 Base 修复并发布后再同步 Ops。

## 4. 漂移门禁与后续

- Base CI `Frontend Contract` 运行结构契约、严格 Token 与架构门禁；Ops `quality.yml` 增加 `check:shared-design-contract` 步骤并保留 overlay/shared-drift/继承契约与 CGO `-race` 门禁。
- 后续版本仍通过官方 Foundation release + `rebuild:from-base` 同步；如新增 Ops overlay 文件，必须登记 `business-overlay.json` 与 allowlist 说明，禁止直接修改 Base 共享所有权文件。

## 5. v0.26.1 例外关闭与继承更新（2026-12-17）

本报告保留 v0.26.0 历史验收时点；其后 `pantheon-base-v0.26.1` 已发布并由 Ops 任务 `2026-12-17-ops-v0261-exception-closure-and-consume`（PR #280 合并为 `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`） 消费：Base commit `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`（annotated tag object `cb225c293ec768419810f5799e33a26489107feb`），bundle SHA-256 `8d9184e297269bdd08ab19659f73b52f0477132ec150a353dc4eb2f7046a219a`，`repo.tar` SHA-256 `57445ed1f6f2f1ef459179a508b437ffcb011a71e42f741ccf58820d4b6538cb`；Ops `VERSION=0.26.1`、`foundation-release.lock.json` 与 `docs/PROJECT_INHERITANCE*.md` 已更新至 v0.26.1 / `bb295111...`。同步后 10 个 allowed-drift Ops overlay 文件保持不变，live 与 clean `check:shared-drift` 仍为 959/949/10/459/36，`check:business-overlay` 54 路径、`test:business-overlay` 61/61、`check:inheritance-contract` 0 findings、`check:shared-design-contract`（764 files / 190 business / lock v0.26.1）与 4/4 测试、clean overlay rebuild 5608 owned / 62 generated 均通过。原 v0.26.0 保留的对比度 advisory 与 stale 登录快照例外已在 v0.26.1 关闭（见 `theme-compatibility-report.md` / `visual-regression-report.md` 补注）。
