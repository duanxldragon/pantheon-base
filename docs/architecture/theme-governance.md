---
title: Theme 与 CSS 加载治理
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# Theme 与 CSS 加载治理

- 主题运行时唯一实现：`frontend/src/core/theme/theme.ts`（品牌 `data-pantheon-theme`）与 `colorMode.ts`（Light/Dark/system → `data-color-mode`、`arco-theme`）。
- 主题入口在 `frontend/src/main.tsx`：先 `initializePantheonColorMode()`，再等待 `initializePublicSettings()` 与 `initializePantheonTheme()` 后渲染。
- `ThemeSwitcher.tsx` 是唯一切换组件；`hooks/useTheme.ts` 仅 re-export 兼容入口。
- CSS 顺序固定：`tokens.generated.css` → `core/theme/utilities.css` → `index.css` 兼容变量/页面基础样式；不得在业务模块新增全局主题机制或重置 Token。
- `check:frontend-architecture` 阻断旧 `src/design-system` 路径、禁止 Core 依赖 Business Modules、禁止 Business 模块声明全局 `--ds-*`。
- 修改主题/Token 后必须验证 Light/Dark、4 个品牌（indigo/emerald/violet/slate）、对比度检查与构建。
