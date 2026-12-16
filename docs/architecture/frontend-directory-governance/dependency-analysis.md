---
title: 前端目录依赖与引用分析（PR-0）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# 前端目录依赖与引用分析（PR-0）

## `frontend/src/design-system` 引用清单（迁移前）

| 类型 | 文件 | 引用 |
|---|---|---|
| CSS 入口 | `frontend/src/index.css` | `@import './design-system/tokens/tokens.generated.css'`、`@import './design-system/utilities.css'` |
| 生成脚本 | `frontend/scripts/generate-design-tokens.mjs` | 读取 `src/design-system/tokens/index.ts`，写出 `src/design-system/tokens/tokens.generated.css` |
| 校验脚本 | `frontend/scripts/check-design-tokens.mjs` | 加载 `src/design-system/tokens/index.ts`、校验 `tokens.generated.css`，并识别 `src/design-system/tokens/` 与 `src/design-system/` |
| 对比度脚本 | `frontend/scripts/check-contrast.mjs` | 读取 `src/design-system/tokens/tokens.generated.css` |
| 单测 | `frontend/tests/unit/design-system/tokens.test.ts` | 导入 `src/design-system/tokens/index.ts` 并读取生成 CSS |
| Token 相对引用 | `frontend/src/design-system/tokens/semantic/brands.ts` | `import type { PantheonThemeKey } from '../../../core/theme/theme.ts'` |
| 格式忽略 | `frontend/.prettierignore` | 忽略 `src/design-system/tokens/tokens.generated.css` |
| 发布清单 | `scripts/foundation-release/build-release-manifest.mjs` / `frontend-ownership.mjs` | 声明 `frontend/src/design-system` 属于共享前端源 |
| 结构契约 | `scripts/harness/check-structure-contract.mjs` | 顶层目录白名单包含 `design-system` |
| 发布测试夹具 | `tests/scripts/foundation-release/{build-release-manifest,cut-foundation-release}.test.mjs` | 期望共享路径/创建 `design-system` 夹具 |
| 文档 | `docs/design-system/**`、`docs/frontend/**`、README/STATUS 等 | 记录旧目录与加载路径 |

未发现业务 TS/TSX 直接 import `src/design-system`；唯一运行时消费路径是 `index.css` 的两条 `@import` 与 `tokens/semantic/brands.ts` 对 `core/theme/theme.ts` 的类型引用。`DesignSystemLayoutsVisualFixture` 与 `/__visual/design-system-layouts` 是组件/路由 fixture 名，不是物理目录依赖。

## 主题运行时和 CSS 加载关系

1. `frontend/src/main.tsx` 顶部导入 `./index.css`。
2. `index.css` 顺序导入生成 Token CSS（`tokens.generated.css`）再导入 `utilities.css`，随后定义兼容变量和布局样式。
3. `main.tsx` 在渲染前执行 `initializePantheonColorMode()`，并等待 `Promise.allSettled([initializePublicSettings(), initializePantheonTheme()])` 后挂载 React。
4. `core/theme/theme.ts` 管理品牌主题（`data-pantheon-theme`）；`core/theme/colorMode.ts` 管理 Light/Dark（`data-color-mode` / `arco-theme`）。
5. Token CSS 定义 Primitive（`:root`）、Semantic（`--ds-*`，Light/Dark+品牌覆盖）与 Component（shell/table/form/dialog/graph/log）；无其他 Token 生成来源。

## 构建/别名/脚本影响

- TypeScript/Vite/Vitest 别名仅配置 `@` → `frontend/src`，无 `design-system` 专用别名；因此目录迁移只影响相对路径与脚本硬编码。
- `scripts/foundation-release` 的 Foundation bundle/manifest 和 `pantheon-ops` rebuild 依赖共享路径列表；必须先更新 Base 发布清单再发布新版本。
- Ops 通过 `foundation-release.lock.json` 锁定 Base 快照，迁移 Base 后必须发布新 Foundation Release 再同步 Ops。
