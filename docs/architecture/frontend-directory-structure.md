---
title: Pantheon 前端目录结构
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# Pantheon 前端目录结构

```text
frontend/src/
├── core/
│   ├── theme/                 # 主题运行时 + Token 唯一权威
│   │   ├── tokens/            # Primitive / Semantic / Component TS 源
│   │   │   ├── primitive/
│   │   │   ├── semantic/      # light.ts / dark.ts 通过 semanticMode.ts 共享结构布局
│   │   │   ├── component/
│   │   │   ├── tokenSource.ts # 源汇总（index.ts 仅 barrel）
│   │   │   ├── index.ts
│   │   │   └── tokens.generated.css
│   │   ├── theme.ts
│   │   ├── colorMode.ts
│   │   ├── ThemeSwitcher.tsx
│   │   ├── utilities.css
│   │   └── index.ts
│   ├── router/
│   ├── setting/
│   └── ...
├── components/                # 跨业务复用组件
│   ├── data-display/
│   ├── feedback/
│   ├── governance/
│   ├── graph/
│   ├── operational/
│   ├── patterns/
│   │   └── layout/
│   └── table/
├── modules/                   # system / auth / platform / lowcode / business 扩展
├── assets/
├── api/
├── hooks/
├── i18n/
└── store/
```

## 规则

- `src/design-system` 不再作为正式目录；Design System 是跨目录治理规范（Tokens/Theme 在 `core/theme`，组件在 `components`，页面模式在 `components/patterns`，业务消费在 `modules`）。
- `tokens.generated.css` 由 `npm run tokens:generate` 生成，`npm run tokens:check` 校验同步；禁止手改。
- 新目录/新文件必须通过 `npm run check:frontend-architecture` 与根结构契约检查；不保留长期旧路径转发层。
