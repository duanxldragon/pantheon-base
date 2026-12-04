# Plan: 2026-12-04-route-content-fallback-container

## 问题

`RouteContentFallback` 渲染时复用 `PageContainer`（`.page-container`）。React 在路由解析期间会把先前的
Suspense fallback 留在 DOM 里（`display: none !important`），因此断言“页面上只有一个页面容器”时，
选择器会同时命中真实页面和残留 fallback。

## 变更

1. `frontend/src/components/feedback/RouteContentFallback.tsx`：改用普通 `div` + `.route-content-fallback`，
   不再继承 `.page-container` 契约；在注释中记录原因，避免后续被“统一用 PageContainer”重构回去。
2. `frontend/src/index.css`：补回 `.route-content-fallback` 自身的布局（`width: 100%`、纵向 flex、
   `var(--shell-page-gap)`），保证骨架屏在去掉页面容器内边距后仍保持结构。

## 边界

- 不改页面组件、路由配置、smoke 选择器；不改设计令牌。
- 不改 `PageContainer` 本身，其他页面容器用法保持不变。
- ops 侧同步属于 foundation 消费，本任务不涉及。

## 验证

- `npm run type-check`
- `npm run lint`
- `npm run build`（prebuild 会跑 `check:shell-visual-contract`、`check:ui-contract` 等静态契约）
- `npm run test:unit`

## 显式 gap

- 未在本环境执行 Playwright smoke（需要后端/数据库/浏览器全栈），UI 视觉未人工查看。
