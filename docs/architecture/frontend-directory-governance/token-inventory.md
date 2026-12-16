---
title: Design Token 盘点（PR-0）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# Design Token 盘点（PR-0）

## 权威源与产物

- TypeScript 源：`frontend/src/design-system/tokens/**/*.ts`（迁移后 `frontend/src/core/theme/tokens/**/*.ts`）。
- 生成产物：`tokens.generated.css`，只由 `npm run tokens:generate` 生成，`npm run tokens:check` 校验同步。
- 运行时入口：`frontend/src/index.css` 顶部 import。
- 统一导出：`tokens/index.ts`（迁移后同时保留 `core/theme/index.ts` barrel re-export）。

## 分层与规模

| 层级 | 内容 | 约束 |
|---|---|---|
| Primitive | `color`（含色阶）、`spacing`、`radius`、`typography`、`elevation`、`motion`、`zIndex` | 业务页面不得直接大范围消费 |
| Semantic | `surface`、`text`、`border`、`action`、`status`、`sidebar`、`elevation`；Light/Dark 双套，25 条 requiredSemanticPaths；4 个品牌（indigo/emerald/violet/slate）只覆盖 brand 语义，不覆盖 `status` | 组件/页面优先使用 `--ds-*` |
| Component | `shell`、`table`、`form`、`dialog`（含 drawer 宽度）、`graph`、`log`；支持 `data-pantheon-density='compact'` | 公共组件使用 `--ds-<category>-*` |

## 当前检查基线（迁移前）

- `npm run tokens:check`：PASS（生成 CSS 与 TS 源同步）。
- `npm run check:design-tokens`（report mode）：完整性无 hard error；历史遗留报告：`refs`/hardcoded CSS/module hardcoded/non-standard spacing 存在 advisory 项（见 `acceptance-baseline.md`）。
- `npm run check:contrast`：PASS（4 主题 × Light/Dark，AA 文本/按钮门禁；status success/warning 为 advisory 提示）。
- `npm run check:ui-contract`：PASS（336 files / 0 findings）。
- 未发现第二份同名 Token 权威源；旧 `--panel-*`、`--brand-*` 等为 `index.css` 兼容映射。
