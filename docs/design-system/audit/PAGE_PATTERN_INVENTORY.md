---

title: P0-02 Shell 与 Page Pattern 盘点
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P0-02
baseline_commit: d54c0412 (pantheon-base main, v0.24.2)
scope: read-only inventory, no business code changed
---

# P0-02 Shell 与 Page Pattern 盘点

## 1. 盘点范围

- Base 源码：`frontend/src/core/layout/**`（AppLayout 2123 行、layout/index.css 1800 行、LayoutSideMenu、LayoutBreadcrumb、LayoutOpenedTabs、layoutTabs、useLayoutMenu、commandPaletteRegistry）、`core/workspace/registry.ts`、`frontend/src/components/patterns/layout/**`（PageContainer、PageSplitLayout）、`components/patterns/SearchToolbar.tsx`、`FilterPanel.tsx`、`actions/**`、`feedback/FormSection.tsx`、`assets/list-page.css`、`index.css` 中 Shell/页面样式。
- 需求范围参考：`docs/designs/NAVIGATION_IA_STRATEGY.md`、`BUSINESS_RESOURCE_LIST_PATTERN.md`、`BUSINESS_LIFECYCLE_DETAIL_PATTERN.md`、`FRONTEND_UI_SPEC.md`、`MOBILE_RESPONSIVE_BREAKPOINTS.md`、`DESIGN.md` §7。
- Ops 页面局部布局差异在 P0-04 `OPS_UI_INVENTORY.md` 记录，本文只列 Base 公共能力。

## 2. Shell 能力盘点

| 能力 | 文件路径 | 当前能力 | 使用位置 | 现状判断 |
|---|---|---|---|---|
| Application Shell / AppLayout | `core/layout/AppLayout.tsx`（2123 行） | Arco Layout 外壳：`vertical` / `horizontal` 布局模式、侧栏折叠、移动端 nav 开关（`mobileNavOpen` + backdrop）、Header、主内容区、页签、通知中心、偏好设置面板、用户菜单、租户视角切换与横幅、skip-link（`#pantheon-main-content`）、命令面板触发 | `App.tsx` 唯一外壳 | **EXISTING / OPTIMIZE**：能力丰富但单文件过大；P2 只增强不复写；FullscreenWorkbench 需可隐藏普通侧栏/页签 |
| Workspace Registry | `core/workspace/registry.ts` | 默认 `system` 工作区；模块声明 `workspace`；按路径最长匹配；权限/菜单可达性过滤；重复 key 报错 | `AppLayout`、模块配置 | **EXISTING**：P2-07 退出工作台返回原业务上下文可复用其路径归属规则 |
| Sidebar | `core/layout/LayoutSideMenu.tsx`（131 行） | 侧边菜单：品牌、折叠态、加载态、多级菜单（level 0/1/2）、selected/open keys、菜单图标层 | `AppLayout` | **EXISTING / OPTIMIZE**（P0-02 无重写） |
| Mobile Navigation | `AppLayout.tsx` + `core/layout/index.css` | `isMobile` + `mobileNavOpen` + `app-shell__mobile-open` + 移动端 backdrop；侧栏在移动端以抽屉/覆盖层方式呈现（CSS `max-width: 768px`） | `AppLayout` | **EXISTING**：内嵌在 AppLayout，无独立 MobileNav 组件；P2-08 需四档宽度验证（768/390） |
| Header | `AppLayout.tsx`（`app-shell__header`） | 左侧：折叠/移动菜单按钮 + 品牌 + Workspace 切换 + 面包屑；右侧：搜索触发（Ctrl/Cmd K）、通知中心、租户切换、偏好设置（主题/布局/密度/语言）、用户菜单（个人中心/安全/锁屏/退出） | 全局 | **EXISTING / OPTIMIZE**：Header 高度/内边距走 `--shell-*` Token；P2 保持普通页面稳定 |
| Breadcrumb | `core/layout/LayoutBreadcrumb.tsx`（51 行） | 基于菜单/路由生成面包屑，支持点击导航 | Header | **EXISTING** |
| Opened Tabs | `core/layout/LayoutOpenedTabs.tsx`（241 行）+ `layoutTabs.ts`（128 行） | 已打开页签：固定（pin）、关闭、关闭其他/右侧/全部、拖拽排序、localStorage 持久化（`OPENED_TABS_STORAGE_KEY`）、权限过滤、首页兜底 | Header 下方/内容区 | **EXISTING**：FullscreenWorkbench 需在进入时隐藏而不销毁页签状态 |
| Command Palette | `core/layout/commandPaletteRegistry.ts`（66 行）+ `AppLayout.tsx` 内置构建 | 注册/订阅命令提供者；内置菜单搜索、快捷入口、通知条目、命令分组；搜索入口按钮 + 快捷键提示；支持受控打开状态 | 全局 | **EXISTING**：P0-02 未发现独立 CommandPalette 组件文件；逻辑内嵌 AppLayout，P2 只复用不改架构 |
| Tenant Viewpoint Switcher | `AppLayout.tsx` 调用 + 组件（`TenantViewpointSwitcher`/`TenantViewpointBanner`） | 多租户模式下切换视角并显示横幅 | 全局 | **EXISTING**（租户逻辑不在本次范围） |
| Preference Panel | `AppLayout.tsx` 偏好 Dropdown | 主题（4 品牌）、布局（vertical/horizontal）、密度（standard/compact）、语言 | 全局 | **EXISTING**：无 comfortable 密度档；P1-04 需决策是否补 |
| Notice Center | `AppLayout.tsx` 内嵌 `ShellNoticeCenter` / `NoticePanelBody` 等 | 安全/会话/登录/审计通知汇总、风险分组、最近记录、未读徽标 | 全局 | **EXISTING**：属于 Shell 业务能力，P2 不迁移到 Workbench |

### 2.1 状态与偏好持久化

- 布局模式、密度、主题、页签、锁定、语言等由 `store`/localStorage 持久化；主题键 `pantheon_theme`（`core/theme/theme.ts`）。
- FullscreenWorkbench 需要的“布局恢复/返回原业务上下文/浏览器返回/键盘退出”目前**没有公共实现**（MISSING）。

## 3. Page Pattern 盘点

### 3.1 已有公共布局组件

| 组件/模式 | 文件路径 | 当前能力 | 缺失/问题 | 建议处理 |
|---|---|---|---|---|
| PageContainer | `components/patterns/layout/PageContainer.tsx` | 仅 `<div className="page-container">` + className 透传 | 无 `narrow/standard/wide/fluid/workbench` 宽度变体；无页面级 ARIA/main 语义（由 AppLayout 承担） | **OPTIMIZE**（P2-02 兼容增强） |
| PageSplitLayout | `components/patterns/layout/PageSplitLayout.tsx` | 两栏：main column + 可选 aside rail；支持 `rail` 节点、`mainClassName`、`railClassName`；样式有 `--single` / `--focus-main` | 无三栏、无折叠/拖拽宽度、无最小/最大宽度、无面板显隐/状态恢复（MISSING） | **OPTIMIZE**（P2-06 在其上扩展，不重写） |
| Standard List 辅助 | `components/table/*`、`patterns/actions/*`、`patterns/table/*`、`assets/list-page.css`（`.system-list__*`） | 搜索/筛选、列表头部动作、批量操作栏、标准分页、列优先级、表格卡片样式 | 结构靠页面组合，没有 `StandardListPage` 公共组件；`.system-list__*` 主要服务 system 页面 | **OPTIMIZE**（P2-03 规范 + 可选薄封装） |
| 页面标题区 | 无公共组件；CSS `.page-header`、`.system-page-hero`（`index.css`） | 各页自行组合标题/描述/操作/eyebrow/KPI | 存在两套视觉类名（page-header / system-page-hero）；标题层级、操作区位置不统一 | **OPTIMIZE**（P2-03/P2-04 统一规范，保留兼容类） |
| SearchToolbar | `components/patterns/SearchToolbar.tsx` | keyword、inlineFilters、advancedFilters、advancedActiveCount、hasActiveFilters、onClearAll、extra；`NARROW_QUERY = (max-width: 768px)` 响应式 | 已有 `check:search-toolbar-contract` 门禁；筛选展开规则由合同约束 | **EXISTING** |
| FilterPanel | `components/patterns/FilterPanel.tsx` | 筛选面板容器 | 使用位置少（源码命中 1 处），需盘点是否被页面直接替代 | **EXISTING / 待复核** |
| FormSection | `components/patterns/feedback/FormSection.tsx` | title/description + children，垂直 Space 间距 12/2 | 仅有分节容器；无 FormField / FormGrid / Sticky SubmitBar 组合契约（SubmitBar 独立存在） | **OPTIMIZE**（P4-05/06） |
| PageEmpty / PageLoading / PageError 等 | `components/feedback/**` | 统一空/加载/错误/403/404/网络错误展示 | 缺“初始空/筛选空/权限不可见”语义区分（P3-07） | **EXISTING / OPTIMIZE** |

### 3.2 已有页面模式（通过页面组合实现，无公共 layout 组件）

| Page Pattern | 现有实现位置（示例） | 当前结构 | 判断 |
|---|---|---|---|
| StandardListPage（普通列表页） | `modules/system/**/*List.tsx`（UserList、RoleList、MenuList、OperationLogList、I18nList、Dict 等）、`modules/auth/**`（SessionList、SecurityCenter 等）；`assets/list-page.css` | PageContainer → header/hero → SearchToolbar → 批量操作栏/治理栏 → AppTable 卡片 → 分页 | 模式事实存在且覆盖面广，但未抽象为公共组件；**EXISTING（组合）/ MISSING（公共 StandardListPage 契约）** → P2-03 规范化 + 可选公共壳 |
| DetailPage（详情页） | `modules/system/iam/user/UserDetail.tsx`、`TenantOverview.tsx` 等 | PageContainer + 返回/操作 + 卡片/Descriptions/Section 组合 | 以业务自组合为主；Card 嵌套/章节分隔线规则未统一；状态在 Header 展示不统一 → **EXISTING（局部）/ OPTIMIZE**（P2-04） |
| MasterDetailLayout | Base 无公共实现；Ops 服务目录/Cmdb 有自实现（见 P0-04） | 左侧树/导航 + 右侧详情 | **MISSING** → P2-05 新增公共布局，禁止业务重复实现 |
| DashboardLayout | `modules/platform/Dashboard.tsx` + `Dashboard.css`、`operational-dashboard.css`、`ChartBox` | 网格/卡片/图表组合 | **EXISTING（页面局部）/ OPTIMIZE**：未形成可复用 DashboardLayout；P2-01 定义规范，避免过度抽象 |
| SplitWorkspace | `PageSplitLayout`（main+rail）、SettingOverviewPage、SecurityCenter、`AppDrawer` 等 | 两栏/侧栏 | 仅静态两栏；无三栏、折叠、拖拽、宽度边界、状态恢复 → **EXISTING（基础）/ OPTIMIZE**（P2-06） |
| FullscreenWorkbench | 未发现公共实现（AppLayout 始终渲染侧栏/Header/页签） | — | **MISSING** → P2-07 重点 |
| ConfigurationWizard | `modules/lowcode/generator/pages/ModuleWizard.tsx` + `ModuleWizard.css` | 步骤式/表单页 | **EXISTING（局部，低代码私有）**：P2-01 仅定义规范；是否提升需真实复用证据 |
| ExecutionWorkbench | `components/operational/ExecutionStepRail.tsx` + `OperationalWorkbenchVisualFixture.tsx` | 执行步骤轨 + 日志/详情原语，无页面壳 | **EXISTING（原语）/ MISSING（工作台布局）** → P2-01 定义 + P2-07 Workbench 承载，P7-04 在 Ops 验证 |
| GraphWorkbench | `GraphStage`（toolbar/legend/inspector/readOnly 已内建） | 画布本身具备工作台插槽 | **EXISTING（组件）/ MISSING（Page Pattern 壳）** → P2-01 + P2-07，P7-03 验证 |
| SettingsWorkspace | `modules/system/config/setting/SettingOverviewPage.tsx`、`SettingGroupPage.tsx`、`SettingGroupForm.tsx` | 左侧分组/卡片 + 表单 | **EXISTING（局部）**：P2-01 规范；可复用 SideRail/StandardRail |

### 3.3 页面局部实现与重复迹象

| 重复/局部实现 | 证据 | 影响 | 建议 |
|---|---|---|---|
| 两套标题区样式 | `index.css` 同时定义 `.page-header*` 与 `.system-page-hero*` | 标题字号/间距/描述位置不一致 | P2-03/P2-04 统一规范并逐步迁移；不一次性删除旧类 |
| 列表页样式集中在 `assets/list-page.css` 的 `.system-list__*` | 仅 `system` 前缀，Ops/业务页无法直接复用 | 业务页面复制样式风险 | P2-03 抽象 Token/公共 class 或组件，保持旧 class 兼容 |
| 治理栏/汇总栏多页面重复组合 | `GovernanceSummaryBar` 被 24 个源码引用，`GovernanceListPatterns.tsx` 提供 `GovernanceListSummary` | 通用与治理业务耦合 | 保留为 EXISTING；P2 规范其与 StandardListPage 的位置关系，不重写 |
| 侧栏/双栏实现分散 | `PageSplitLayout`（仅 SecurityCenter 等）、`SideRail`/`StandardRail`、`GovernanceRail`、业务页面自建 aside | 多处栅格/宽度逻辑 | P2-06 统一 SplitWorkspace 能力，旧实现作为使用方迁移验证 |
| `PageContainer` 被 28 个源文件引用但无宽度语义 | `PageContainer.tsx` | 各页用局部 CSS 控宽/控 padding | P2-02 增强 width variant；默认值必须与现状兼容 |
| 断点不统一 | 全量 CSS 统计：`max-width:768px` 20 处、`1280px` 4 处，其余 720/920/960/980/992/1024/1100/1200/1320/1400 各 1–3 处；仅 1 处 `min-width:1280px` | 响应式行为难预测 | P2-08 统一四档验证口径（1440/1280/768/390），存量断点分阶段收敛 |
| 移动端导航内嵌 AppLayout | `mobileNavOpen` + backdrop + CSS | 可复用但无法被 Workbench 独立控制 | P2-07 以 Shell 属性/上下文暴露“隐藏普通侧栏/页签”，不改现有普通页面行为 |

## 4. 结论（供 P2 使用）

1. **Shell 已完整存在**：AppLayout + Workspace Registry + Sidebar + Header + Breadcrumb + Tabs + Command Palette + Mobile Navigation + 通知/偏好/租户切换。P2 严禁重写 AppLayout；只做增量能力（尤其 FullscreenWorkbench 的隐藏侧栏/页签、退出恢复、键盘/浏览器返回）。
2. **Page Pattern 处于“页面组合事实存在、公共契约缺失”阶段**：StandardListPage/DetailPage/Dashboard/Settings 已有稳定页面组合；MasterDetail/FullscreenWorkbench 完全缺失；SplitWorkspace 仅有静态两栏基础；ConfigurationWizard/Execution/Graph Workbench 有局部或原语。
3. **必须先补规范再补组件**：P2-01 定义 10 种模式规范，P2-02 增强 PageContainer，多数组件采用“薄封装 + 兼容旧类名”的方式，避免破坏现有 28 处 PageContainer 调用与平台冒烟测试。
4. **Ops 侧差异**：留待 P0-04 对照盘点（CMDB、服务目录、部署、K8s、可观测等），P7 再按 Base 公共契约改造。
