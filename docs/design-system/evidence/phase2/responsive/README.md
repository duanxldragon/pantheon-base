---

title: P2-08 响应式视觉证据（design-system-layouts fixture）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P2-08
---

# P2-08 响应式验证证据

## 方法

- 使用 Base 前端 dev-only fixture：`/__visual/design-system-layouts`（`DesignSystemLayoutsVisualFixture`，仅 `import.meta.env.DEV` 且路径匹配时挂载，不进入生产路由）。
- 四个视图：
  1. `layouts`：`PageContainer(width=wide)` + `PageHeader` + `MasterDetailLayout` + `SplitWorkspace`（左配置栏 / 中 Manifest 预览 / 右 Inspector）。
  2. `workbench`（`?workbench=1`）：外层包含 mock Shell 元素（`.app-shell__sider` / `.app-shell__header` / `.app-shell__tabs`），`FullscreenWorkbench` 初始打开，验证 Shell 视觉隐藏、独立 Toolbar、全屏浮层。
  3. `modal`（`?modal=1`）：`AppModal` 在 <=768/390 转换为全宽页面式弹窗（class `app-dialog--mobile-fullscreen`、width `100vw`），桌面宽度为 `min(calc(100vw - 32px), 760px)`。
  4. `drawer`（`?drawer=1`）：`AppDrawer` 宽度为 `min(100vw, 860px)`，390 下铺满视口。
- 环境：独立 Base Vite dev server `http://127.0.0.1:5184`；Playwright Chromium headless；`locale=zh-CN`；主题 indigo；`pantheon_color_mode` 分别为 light/dark。
- 视口：1440×900、1280×900、768×900、390×844。
- 每张截图等待 1000ms 后视口截图（`fullPage=false`）；采集时 console/page error 0；所有截图 `overflowX=false`。

## 截图清单（32 张）

- `layouts/{light,dark}-{1440,1280,768,390}.png`（8 张）
- `workbench/{light,dark}-{1440,1280,768,390}.png`（8 张）
- `modal/{light,dark}-{1440,1280,768,390}.png`（8 张）
- `drawer/{light,dark}-{1440,1280,768,390}.png`（8 张）
- 机器可读清单：`manifest.json`（url/colorMode/bodyAttr/dialog/shellVisibility/modalWidth/drawerWidth/overflowX/consoleErrors）。

## 验证结果摘要

- 所有 32 张：`overflowX=false`、`consoleErrors=[]`、`colorMode` 与设置一致。
- `workbench` 视图：`dialog=1`、`bodyAttr="true"`，`shellVisibility` 中 sider/header/tabs 均为 `"hidden"`（修复 `.app-shell__tabs` 选择器后生效）。
- `modal` 视图：1440/1280 宽度 `min(-32px + 100vw, 760px)`；768/390 宽度 `100vw` 且带 `app-dialog--mobile-fullscreen`。
- `drawer` 视图：宽度 `min(100vw, 860px)`（390 下为视口全宽）。
- `layouts` 视图：1440/1280 双栏 + 三栏；768/390 MasterDetail 详情 pane + Back，SplitWorkspace 纵向堆叠。

## 限制

- fixture 使用 mock Shell 元素验证 `layout.css` 的 Shell 隐藏规则，不在完整 AppLayout 路由内；真实 Shell 路由隐藏回归由既有 AppLayout 平台 smoke 与后续 P7 实景验收覆盖。
- 截图为静态初始态；交互态（Hover/Focus/拖拽后/Workbench 退出/键盘操作）由 `layoutPrimitives.test.tsx`（18 用例含 layout/modals）与 P3-09/P7-10 覆盖。
