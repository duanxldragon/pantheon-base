---
title: Pantheon 前端架构总览
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# Pantheon 前端架构总览

## 三层结构

1. **Core Infrastructure**：`frontend/src/core/` — `theme`（Tokens + 主题运行时）、`auth`、`permission`、`router`、`runtime` 与基础配置。
2. **Shared Components**：`frontend/src/components/` — `forms`、`data-display`、`feedback`、`layout`、`patterns`、`graph`、`operational`、`table`；只提供跨业务可复用能力，不承载业务规则。
3. **Business Modules**：`frontend/src/modules/` — `system`、`auth`、`platform`、`lowcode` 与 Ops `business/*` 扩展；消费 Core 与 Shared Components，不私自定义全局 Token/Theme。

## 依赖方向

- Core 不依赖 Ops 业务模块（`modules/business/**`）；唯一例外是 Ops overlay 约定生成的 `core/router/businessOverlayComponentRegistry.ts` 声明式组件注册接缝。既有 Core 对 `modules/system|auth|platform|lowcode` 的装配依赖（如 `core/router/modules.ts`、`core/layout/AppLayout.tsx`）属于 v0.25.0 继承耦合，本次目录治理不重写，门禁不阻断其存量依赖。
- Shared Components 可以依赖 Core，但不依赖 Business Modules。
- Business Modules 消费 Core 与 Shared Components。
- Base 是 Token、主题与公共设计规范权威来源；Ops 通过 Foundation Release 消费并扩展 `business/*`，不得反向修改 Base 规范。

## 目录与门禁

- 目录现状与迁移映射见 `docs/architecture/frontend-directory-governance/`。
- 目录/分层/旧路径门禁：`cd frontend && npm run check:frontend-architecture`（构建 prebuild 自动执行）。
- Token 与主题治理：`docs/architecture/design-token-governance.md`、`theme-governance.md`。
- 组件、页面模式、可访问性、回归与 AI 约束见同目录其他文档及 `AGENTS.md`。
