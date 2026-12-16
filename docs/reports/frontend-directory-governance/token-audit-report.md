---
title: Design Token 审计与旧 Token 清理报告
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/architecture/design-token-governance.md
  - docs/architecture/frontend-directory-governance/token-inventory.md
updated_at: 2026-12-17
task: 2026-12-16-base-frontend-directory-governance
---

# Design Token 审计与旧 Token 清理报告

## 1. Token 权威源与层级

- 唯一权威源：`frontend/src/core/theme/tokens/**/*.ts`（Primitive / Semantic / Component）；`tokens.generated.css` 为生成产物，禁止手改。
- CSS 运行时变量只允许 `--ds-*`（语义）与 `--p-*`（原语）以及 `frontend/src/core/theme/utilities.css` 处理；全局 Token 声明仅允许位于 `frontend/src/core/theme/**`。
- Base 是设计 Token 权威来源；Ops 只消费与在 `business/*` 中使用 canonical Token，不建立第二套全局 Token/Theme 或 consumer baseline。

## 2. Base 严格 Ratchet 门禁

- `frontend/config/design-token-baseline.json` 采用 schema v2：per-file 违规计数 + 总计，`expiresAt=2027-03-31`；`--write-baseline --expires-at YYYY-MM-DD` 可显式刷新并校验到期。
- `check:design-tokens` 报告 file:line/type/修复建议，覆盖 legacy token alias、hardcoded CSS color、功能性颜色、非标准 spacing、undefined token 等；负向探针确认新增违规被阻断（含功能性颜色、计数式 spacing、hard integrity）。
- `check:frontend-architecture` 同时阻断旧路径引用、业务模块声明全局 Token、CSS 入口顺序错误与层级越界。
- PR-0 完整旧 Token 清单保存在 `docs/architecture/frontend-directory-governance/token-legacy-inventory.md`（133 unique legacy token / 1572 uses 等基线记录）。

## 3. Ops 业务模块旧 Token 清理

对 Ops 业务模块执行 canonical Token 迁移，共 **12 个文件、450 处替换**，迁移后业务模块遗留旧 Token 引用为 **0**，且未引入任何全局 `--ds-*` / `--p-*` 声明或重复 Token/Theme 源：

| 文件                                                                          | 处理内容                                                                                                                      |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `frontend/src/modules/business/cmdb/cmdb.css`                                 | 旧别名 → canonical `--ds-*` / `--p-*`                                                                                         |
| `frontend/src/modules/business/deploy/deploy.css`                             | 旧别名、间距、`--border-subtle` → 等价宽度/边框；                                                                             |
| `frontend/src/modules/business/deploy/template/deploy-template-workbench.css` | 旧别名与边框等价处理                                                                                                          |
| `frontend/src/modules/business/filedist/filedist.css`                         | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/k8s/service/service-editor.css`                | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/k8s/sync/K8sSyncCenter.tsx`                    | 12 处字面量 rgb fallback / 旧 Token 名 → canonical CSS 变量（`--ds-status-*` / `--ds-text-tertiary` / `--ds-action-primary`） |
| `frontend/src/modules/business/observability/AlertCenterPanels.tsx`           | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/observability/TraceWaterfall.tsx`              | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/observability/log-explorer.css`                | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/shared/operational-log.css`                    | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/shared/ops-shared.css`                         | 旧别名 → canonical Token                                                                                                      |
| `frontend/src/modules/business/shared/secret-text-area.css`                   | 旧别名 → canonical Token                                                                                                      |

## 4. 等价性与风险控制

- 76 个历史别名按显式映射表映射到 `--ds-*` / `--p-*`，不更改设计语义。
- fine-tuned spacing 转为等值 `calc(var(--p-space-*) ...)` 或原 18px 值；浏览器计算结果验证等价。
- `--danger-border` 展开为与 `index.css` 定义同值的 `color-mix(...)`。
- 旧 `--border-subtle` 在迁移前未定义，其 3 处 `border*: 1px solid` 实际 computed style 为 `border-style: none`（宽度 0）；迁移为 `border: none` / `border-bottom: none` 保持无边框视觉与布局，不引入新边框（验证：`transparent` 会产生 1px 占位，故不采用）。
- `K8sSyncCenter.tsx` fallback 使用 canonical CSS 变量字符串，避免在 JS 中硬编码颜色值；支持主题切换时由浏览器变量解析。
- Ops 采用共享 `check:design-tokens --strict`，未新增 Ops 独立 baseline。

## 5. 门禁与残余例外

- Base 与 Ops 均通过 Token 生成同步 `tokens:check`、`check:design-tokens` strict、`check:ui-contract` 与（Ops）`check:shared-design-contract`（764 files / 190 business files）。
- Ops `check:ui-tokens`：0 errors / 6 advisory warnings。
- `check:contrast` hard AA 通过；36 条历史 status 色对比度 advisory 保留为明确例外，独立任务截止 **2027-03-31**（非本次迁移引入，未使用豁免脚本或禁用规则绕过）。
- 业务阻断：`check:business-ui-contract`（Ops）0 blocking findings across 149 files。

## 6. v0.26.1 例外关闭补注（2026-12-17）

本报告保留 v0.26.0 历史验收时点；`pantheon-base-v0.26.1`（commit `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`）已将 v0.26.0 保留的 36 条历史 status 色对比度 advisory 全部关闭：Light 状态前景色映射到 `green-700` `#007a1d` / `orange-700` `#a85200` / `red-700` `#cf1414` / `info-700` `#0566d6`，Dark 映射到 `green-400` `#12be3b` / `orange-500` `#ff7d00` / `red-400` `#ff6b6b` / `info-400` `#5aa6ff`，soft 背景保持原 hue；`check-contrast.mjs` 移除 advisory 分支，15 对 × 4 主题 × Light/Dark 共 120 项全部 hard blocking，实测 120 PASS / 0 advisory（Light panel 5.42–5.58:1 / soft 4.76–4.87:1，Dark panel 6.04–6.75:1 / soft 4.77–4.96:1）。Ops 任务 `2026-12-17-ops-v0261-exception-closure-and-consume`（PR #280 合并为 `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`） 消费 v0.26.1 后 `check:contrast` 同样 120 项 hard PASS / 0 advisory，`tokens:check`、strict `check:design-tokens`、`check:frontend-architecture`（905 files / 451 TS/TSX）、`check:ui-contract`（0 findings / 535 files）与 538 项前端单测全部通过。
