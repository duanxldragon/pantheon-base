---
title: 页面模式治理
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# 页面模式治理

页面模式统一位于 `frontend/src/components/patterns/layout/`，业务模块只负责组合与数据。

| 模式 | 组件 | 约束 |
|---|---|---|
| 通用容器 | `PageContainer` | 保留现有 `fluid` 默认行为与页面间距 Token |
| 页头 | `PageHeader` | 标题/副标题/操作区语义统一 |
| 标准列表页 | `StandardListPage` | 搜索/表格/分页/批量操作/错误/空态/加载/无权限一致 |
| 详情页 | `DetailPage` | Identity Header → Summary → Sections → Activity |
| 主从布局 | `MasterDetailLayout` | 桌面分栏/窄屏切换；服务目录保留既有 `AppDrawer` 深链详情契约时不得强行改造 |
| 分栏工作区 | `SplitWorkspace` | 支持键盘调整与最小宽度 |
| 全屏工作台 | `FullscreenWorkbench` | 原生 `<dialog>` 焦点陷阱/Escape/popstate |

- 搜索筛选区使用 `SearchToolbar`；表格使用 `AppTable` 与标准分页；弹窗/抽屉使用 `AppModal`/`AppDrawer`；状态使用共享 `Status`。
- 页面必须覆盖 Loading/Empty/Normal/Error/Forbidden/Submitting/Partial Failure/Long Text；不得用复制私有组件绕过公共模式。
- 既有详细契约见 `docs/design-system/PAGE_PATTERNS.md`、`COMPONENT_MANIFEST.md`、`COMPONENT_STATE_MATRIX.md`。
