---
title: 前端目录迁移映射（PR-0 → PR-1）
doc_type: Plan
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# 前端目录迁移映射（PR-0 → PR-1）

| 现有路径 | 目标路径 | 操作 | 影响范围 |
|---|---|---|---|
| `frontend/src/design-system/tokens/**` | `frontend/src/core/theme/tokens/**` | 迁移并删除旧目录 | Token 源/生成 CSS/脚本/测试 |
| `frontend/src/design-system/utilities.css` | `frontend/src/core/theme/utilities.css` | 迁移 | `frontend/src/index.css` |
| `frontend/src/design-system/index.ts` | `frontend/src/core/theme/index.ts` | 迁移并保持 `export * from './tokens/index.ts'` | token barrel 导出 |
| `frontend/src/core/theme/theme.ts`、`colorMode.ts`、`ThemeSwitcher.tsx` | 原路径保留 | 不重写 | 主题运行时 |
| `frontend/src/components/**` | 原路径保留 | 不迁移 | 公共组件/patterns/graph |
| `frontend/src/assets/list-page.css` | 原路径保留 | 不迁移 | 共享页面样式 |
| `frontend/tests/unit/design-system/tokens.test.ts` | `frontend/tests/unit/core/theme/tokens.test.ts` | 迁移并更新相对路径 | 单测 |
| `frontend/src/main.tsx` 中 `/__visual/design-system-layouts` | 保持不变 | 路由/fixture 名称非目录依赖 | 视觉 fixture |
| `scripts/foundation-release/build-release-manifest.mjs` | 移除 `frontend/src/design-system` 共享项（`frontend/src/core` 已覆盖）；新增共享项 `frontend/config/design-token-baseline.json`、`frontend/scripts/check-frontend-architecture.mjs` | 更新 | Foundation Release 打包 |
| `scripts/foundation-release/frontend-ownership.mjs` | required entry `design-system` → `core`；新增 `frontend/config/design-token-baseline.json`、`frontend/scripts/check-frontend-architecture.mjs` | 更新 | 发布所有权断言 |
| `scripts/harness/check-structure-contract.mjs` | 顶层目录白名单移除 `design-system` | 更新 | 结构契约 |
| `frontend/scripts/{generate-design-tokens,check-design-tokens,check-contrast}.mjs` | 路径改到 `src/core/theme/tokens` / `src/core/theme`；新增 `check-frontend-architecture.mjs` 与严格基线 `frontend/config/design-token-baseline.json` | 更新 | Token 生成/检查/对比度/架构门禁 |
| `docs/design-system/**` 与 `docs/frontend/**` 活跃路径说明 | 更新为 `core/theme`（历史证据目录保留证据原文） | 更新 | 文档引用 |

**确认原则**：Token 源和作用域确认仍在 `core/theme`；不移动 `components`/`assets`/业务模块；不保留长期兼容转发层。
