---
title: 公共组件与页面模式治理
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# 公共组件与页面模式治理

- 公共层：`frontend/src/components/`，按 `data-display`、`feedback`、`forms`（位于 `patterns/forms`）、`layout`、`patterns`、`graph`、`operational`、`table` 分类。
- 页面模式：`components/patterns/layout`（`PageContainer`、`PageHeader`、`StandardListPage`、`DetailPage`、`MasterDetailLayout`、`SplitWorkspace`、`FullscreenWorkbench`）与 `components/patterns`（`SearchToolbar`、`FilterPanel`、`PermissionAction`、`SystemRowActions`、`AppModal`/`AppDrawer`、`SubmitBar`、`TableBatchActionBar`）。
- 复用原则：
  - 多个业务模块可复用且有稳定接口的组件进入 `components`；
  - 单业务专属组件保留在对应 `modules/business/<module>`；
  - Deploy DAG 等业务编排规则留在业务模块，Graph 层只提供节点/边/布局基础能力；
  - 不为了单个页面复制已有公共组件；不强行抽象。
- 已有权威清单：`docs/design-system/COMPONENT_MANIFEST.md`、`COMPONENT_STATE_MATRIX.md`、`PAGE_PATTERNS.md`、`FORM_FIELD_CONTRACT.md`。
- 组件/表单样式必须使用 canonical Token；禁止 raw Arco token、硬编码颜色、非标准字重/间距；由 `check:ui-contract`、`check:ui-tokens`、`check:design-tokens` 阻断。
