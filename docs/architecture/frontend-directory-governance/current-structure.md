---
title: 前端目录与职责现状（迁移前基线）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# 前端目录与职责现状（迁移前基线）

## Base（`pantheon-base` main @ `cc1b1540`）

- `frontend/src/design-system/`：19 个文件
  - `index.ts`（仅 re-export tokens）
  - `tokens/index.ts` 与 `tokens/{primitive,semantic,component}/**.ts`（15 个 TS 源文件）
  - `tokens/tokens.generated.css`（生成产物，禁止手改）
  - `utilities.css`（P1-06 排版/数据展示 utility 类）
- `frontend/src/core/theme/`：3 个文件（`theme.ts`、`colorMode.ts`、`ThemeSwitcher.tsx`），负责主题运行时与偏好。
- `frontend/src/components/`：113 个文件，已按 `data-display`、`feedback`、`governance`、`graph`、`operational`、`patterns`、`table` 分层；`components/patterns/layout` 存放页面布局模式。
- `frontend/src/assets/`：`list-page.css`。
- 其他：`api`、`hooks`、`i18n`、`modules`、`store`。

## Ops（`pantheon-ops` main @ `e4ad51e1`）

- 与 Base 共享的 `frontend/src/design-system/`、`components/`、`assets/`、`core/theme/` 来自锁定的 `pantheon-base-v0.25.0` 快照；Ops 侧业务扩展位于 `frontend/src/modules/business/**`。
- Ops 不在 `frontend/src` 内维护第二个全局 Token/Theme 实现；`docs/design-system/` 是 Ops 审计与基线证据（overlay 声明）。
- 现有差异：Ops 的 `frontend/src/core/router/businessOverlay*`、`frontend/src/modules/businessOverlay.ts` 等为 allowlisted overlay 文件。

## 现状问题

- `src/design-system` 名称暗示完整 Design System 子系统，实际只承载 Token 与 utilities；与 `core/theme` 的主题运行时割裂。
- Token 路径、生成脚本、对比度脚本、样式入口和测试路径均硬编码 `src/design-system`。
- Base 与 Ops 的共享来源是 Foundation Release 快照（npm 本地包/源码树重建），不是独立同步服务；路径调整必须通过新的 Foundation Release 传播。
