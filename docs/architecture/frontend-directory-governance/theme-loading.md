---
title: 主题与 CSS 加载关系（PR-0）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
task: frontend-directory-governance-pr0
---

# 主题与 CSS 加载关系（PR-0）

## 加载顺序

```text
main.tsx
  ├─ import './index.css'
  │    ├─ @import core/theme/tokens/tokens.generated.css  # Primitive + Semantic + Component
  │    └─ @import core/theme/utilities.css                 # .ds-text-* / .ds-tabular-nums 等
  │    └─ legacy compatibility variable aliases (--panel-* / --brand-* → --ds-*)
  ├─ initializePantheonColorMode()  # data-color-mode + arco-theme
  └─ await initializePublicSettings() / initializePantheonTheme()  # data-pantheon-theme
```

## 主题入口与职责

- **Token 入口唯一**：`frontend/src/core/theme/tokens/index.ts`（生成 CSS 由脚本写入同目录 `tokens.generated.css`）。
- **Theme 运行时入口唯一**：`core/theme/theme.ts`（品牌主题）、`core/theme/colorMode.ts`（Light/Dark/system）、`ThemeSwitcher.tsx`（切换组件）。
- `hooks/useTheme.ts` 与 `hooks/index.ts` 只做向后兼容 re-export，不维护第二套逻辑。
- 业务模块不得写入新的全局主题切换机制；组件样式只消费 `var(--ds-*)` / `var(--p-*)`。
- 旧 `src/design-system` 的 `index.ts` 仅导出 tokens，迁移后由 `core/theme/index.ts` 保持等价 barrel，不新增兼容转发目录。
