---

title: P0-01 Base 设计体系盘点
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P0-01
baseline_commit: d54c0412 (pantheon-base main, v0.24.2)
scope: read-only inventory, no business code changed
---

# P0-01 Base 设计体系盘点

## 1. 盘点范围与方法

- 仓库：`pantheon-base`，`main` @ `d54c0412`（v0.24.2），盘点时工作区仅有 `docs/design-system/` 新增文档。
- 方式：只读扫描 `frontend/src/**` 的 22 个 CSS 文件、`components/index.ts` 与 `components/**`、`core/layout/**`、`core/workspace/**`、`core/theme/**`、`docs/designs/**`、`frontend/package.json`、`frontend/scripts/check-*.mjs`、`frontend/tests/**`，并用临时 Node 脚本统计 CSS 变量声明与静态 `var()` 引用。
- 说明：任务书列出的 `frontend/src/styles/**` 在本仓库**不存在**；实际样式分布于 `src/index.css`、`src/components/**`、`src/core/layout/index.css`、`src/assets/list-page.css`、`src/modules/**`，本文按实际路径记录。
- 统计口径：`var(--x)` 静态引用计数覆盖 `src/**/*.{css,ts,tsx}`；计数为 0 仅表示未在静态 `var()` 中出现，不排除 JS 运行时 `getPropertyValue` 读取，需在 P1 迁移前逐个确认。

## 2. 文件与资产清单

### 2.1 全局样式与 Token 相关文件

| 文件路径 | 当前能力 | 问题 | 建议处理 |
|---|---|---|---|
| `frontend/src/index.css` | 全局唯一 Token 定义块 + 全局样式 + Arco 覆盖（93,694 字节） | 单文件过大；Token、主题覆盖、布局/组件样式混杂；约 321 条变量声明（167 个唯一名），存在不规则间距与重复定义 | OPTIMIZE：P1 拆分为三层 Token 并保留兼容映射；不一次性全局替换 |
| `frontend/src/core/layout/index.css` | Application Shell 布局样式 | 含 3 处硬编码 hex 颜色，未全部走 Token | OPTIMIZE：P1 迁移到 Component/Semantic Token |
| `frontend/src/assets/list-page.css` | 列表页公共样式 | 依赖 `--panel-*` 等 Token；未发现局部变量声明 | EXISTING：复用并核对 Token 引用 |
| `frontend/src/components/graph/graph-stage.css` | GraphStage 画布样式 | 声明 6 个 React Flow 内置 `--xy-*` 变量覆写（如 `--xy-edge-stroke-default`、`--xy-handle-background-color-default`），用于把 React Flow 样式接到 `--graph-*` Token；不是 `--graph-*` 重复定义 | EXISTING：保留 React Flow 适配层，P1 核对映射即可 |
| `frontend/src/components/data-display/ChartBox.css` | 图表容器样式 | 依赖 CSS Token 读取（TS 侧 `readCssToken`）与回退色 | EXISTING：保留并纳入 P5-05 复核 |
| `frontend/src/components/patterns/filters/TimeRangeFilter.css` | 时间范围筛选样式 | 依赖全局 Token | EXISTING |
| `frontend/src/components/patterns/forms/password-input.css` | 密码输入组件样式 | 依赖全局 Token | EXISTING |
| `frontend/src/components/operational/operational.css` | 代码/日志/执行展示样式 | 支撑 CodeEditor/CodeDiffViewer/TaskLogViewer/ExecutionStepRail | EXISTING：P5-07 复核 |
| `frontend/src/components/data-display/SensitiveText.css` | 敏感文本脱敏样式 | — | EXISTING |
| `frontend/src/modules/**/*.css`（11 个） | 各业务/系统页面私有样式 | 与全局 Token 共存，可能存在页面级覆盖 | OPTIMIZE：P1 扫描硬编码/旧 Token，按页面逐步迁移 |

### 2.2 主题与布局/工作区代码

| 文件路径 | 当前能力 | 依赖 | 问题 / 建议 |
|---|---|---|---|
| `frontend/src/core/theme/theme.ts` | 4 个品牌主题（indigo/emerald/violet/slate），设置 `data-pantheon-theme` 与 localStorage `pantheon_theme` | React、localStorage | EXISTING：保留键名与主题语义；P1-03 保持品牌与状态分离 |
| `frontend/src/core/theme/colorMode.ts` | Light/Dark 模式切换（`data-color-mode`） | localStorage/DOM | EXISTING |
| `frontend/src/core/theme/ThemeSwitcher.tsx` / `frontend/src/hooks/useTheme.ts` | 主题切换 UI 与 Hook | theme.ts | EXISTING |
| `frontend/src/core/layout/AppLayout.tsx` | 应用外壳（侧栏/顶栏/页签/内容区） | Arco Layout、layoutTabs、LayoutSideMenu、LayoutBreadcrumb、LayoutOpenedTabs、workspace registry | OPTIMIZE（P0-02 详盘，P2 仅增强不重写） |
| `frontend/src/core/layout/LayoutSideMenu.tsx` | 侧边菜单 | 菜单权限/路由/工作区 | EXISTING，P0-02 盘点 |
| `frontend/src/core/layout/LayoutOpenedTabs.tsx` / `layoutTabs.ts` | 页签栏与页签状态 | store/layout | EXISTING |
| `frontend/src/core/layout/LayoutBreadcrumb.tsx` | 面包屑 | 路由/菜单 | EXISTING |
| `frontend/src/core/layout/commandPaletteRegistry.ts` | 命令面板注册表 | — | EXISTING |
| `frontend/src/core/layout/useLayoutMenu.tsx` | 菜单数据 Hook | 权限/路由/菜单 | EXISTING |
| `frontend/src/core/workspace/registry.ts` | 工作区注册表（默认 system 工作区 + 模块声明 workspace，按路径最长匹配） | `ModuleConfig`、菜单/权限 | EXISTING：P2 FullscreenWorkbench 需在此基础上扩展，不复用为业务状态机 |

### 2.3 文档与工程配置

| 文件 | 内容 | 与本次关系 |
|---|---|---|
| `frontend/package.json` | React 19.3.1、Arco 2.66.19、`@xyflow/react` 13.1.0、ECharts 6.1.0、CodeMirror 6、Zustand 5.1.0、react-router-dom 7.18.7、Vitest 5、Testing Library、Playwright 1.66 | 依赖基线；`prebuild` 串联多项 UI/契约门禁 |
| `docs/designs/THEME_TOKENS_REFERENCE.md` | 描述现有 `--brand-*`/`--panel-*`/`--text-*`/`--radius-*`/`--shell-*`/`--color-*`/`--primary-1..10` 为单一来源 | P0 现状参考；P1 迁移后需同步更新 |
| `docs/frontend/TOKEN_MIGRATION_GUIDE.md` | 历史 Token 迁移指南 | P1-01 兼容策略输入 |
| `DESIGN.md` §7 | UI/UX 设计原则、颜色体系、组件规范、禁止清单（§7.7 raw Arco token、§7.9 视觉模式） | 设计约束来源 |
| `docs/designs/DARK_MODE_DESIGN.md`、`MOBILE_RESPONSIVE_BREAKPOINTS.md`、`ACCESSIBILITY.md`、`FRONTEND_UI_SPEC.md`、`BUSINESS_RESOURCE_LIST_PATTERN.md`、`BUSINESS_LIFECYCLE_DETAIL_PATTERN.md`、`NAVIGATION_IA_STRATEGY.md`、`OPERATIONAL_WORKBENCH_COMPONENTS_DESIGN.md` 等 | 现有页面模式/暗色/响应式/无障碍/工作台设计规范 | P0-02/P2 的输入；不得视为已实现 |

## 3. CSS Variables 全量分类

统计（脚本口径：去注释后匹配 `--name:` 声明，不要求尾部 `;`）：22 个 CSS 文件中共有 **176 个唯一自定义属性名**（若要求声明末尾带 `;` 则为 172）；其中 `index.css` 321 条声明 / **167 个唯一名**，`graph-stage.css` 6 条 React Flow `--xy-*` 覆写声明（非 `--graph-*` Token）。`index.css` 前缀分布：

| 类别 | 前缀/变量 | 数量（唯一名） | 现状与问题 |
|---|---|---|---|
| 颜色 - 表面/容器 | `--app-bg`、`--app-shell-overlay`、`--panel-bg`、`--panel-bg-solid`、`--panel-muted`、`--control-bg`、`--surface-lift`、`--container-*`（8） | 16 | 语义接近但命名分散（panel/container/surface/control 四套）；`--app-shell-overlay`、`--panel-bg` 静态引用为 0，需确认是否仅运行时/兼容保留 |
| 颜色 - 文本 | `--text-primary`、`--text-secondary`、`--text-tertiary` | 3 | 缺少 `text-disabled`、`text-inverse`、`text-link` 语义命名；`--brand-on-primary` 承担部分 inverse 职责 |
| 颜色 - 品牌 | `--brand-primary`、`--brand-on-primary`、`--brand-primary-soft`、`--brand-primary-muted` | 4 | 4 品牌均覆盖；缺 `action.primary-hover/active` 独立 Token（hover 由 Arco/选择器或 color-mix 处理） |
| 颜色 - 主色梯度（Arco 桥接） | `--primary-1..10`、`--pantheon-primary-1..10` | 20 | 两套 10 级 RGB 梯度并存（`--pantheon-primary-*` 用于同步 Arco body 变量）；`--primary-2..10` 静态 `var()` 引用为 0（Arco 组件消费） |
| 颜色 - 状态 | `--color-success/warning/error/info` + `-bg`（4）、`--danger-soft`、`--danger-border`、`--status-success-soft`、`--status-warning-soft` | 12 | 状态语义已有但命名不统一（color-* / danger-* / status-*）；缺 `neutral`、状态文字/边框完整语义；`--danger-soft` 等 4 个别名静态引用 0；状态不能只靠颜色表达的规则尚未在 Token 层体现 |
| 颜色 - 侧栏 | `--shell-sider-*`（13） | 13 | 深色侧栏固定语义；部分变量静态 `var()` 引用 0（由 index.css 内 color-mix 或模块 CSS 运行时读取，需确认） |
| 颜色 - 图形 | `--graph-bg`、`--graph-grid`、`--graph-node-*`、`--graph-edge*`、`--graph-minimap-*` | 18 | 图形 Token 已较完整；`--graph-edge-cycle` 静态引用 0；`graph-stage.css` 的 6 个变量是 React Flow `--xy-*` 覆写，不是重复 Token，无需删除 |
| 颜色 - 其它 | `--panel-border`、`--panel-border-strong` | 2 | 缺 `border-focus`/`border-disabled` 独立语义 |
| 间距 | `--space-*`（26） | 26 | 阶梯含大量不规则值：`2xs=2, 3xs=3, xs=4, xs-plus=6, sm=8, sm-alt=9, sm-plus=10, sm-large=11, md=12, md-alt=13, md-plus=14, lg=16, lg-alt=18, lg-plus=20, lg-large=22, xl=24, xl-alt=26, xl-plus=28, 2xl=32, 2xl-alt=34, 2xl-plus=36, 3xl=48, 3xl-alt=56, 3xl-plus=64, 4xl=84, 4xl-plus=88`；`--space-4xl*` 静态引用 0 | OPTIMIZE：P1-02 需建立规范阶梯并与旧名做兼容映射，禁止并行两套 |
| 圆角 | `--radius-xs`、`-sm`、`-md`、`-lg`、`-xl`、`-overlay`、`-control`、`-action`、`-pill` | 9 | `xs` 与 `sm` 均为 4px（重复语义）；`control/action` 为语义别名；缺统一 `none/full` 命名约定 |
| 字号/行高 | `--font-size-caption(12)`、`body-sm(13)`、`body(14)`、`body-lg(16)`、`heading-sm(18)`、`heading(20)`、`display(24)`；`--line-height-tight(1.3)/base(1.5)/relaxed(1.7)`；`--font-mono` | 11 | 行高 Token 静态引用 0（行高散落硬编码）；缺 font-weight Token、缺 data/table tabular-nums 约定、长 ID 截断/复制规范；字号阶梯与任务书 P1-06 不完全对应（如 16/24、18 多余） |
| 阴影 | `--panel-shadow`、`-soft`、`-strong` | 3 | 仅有 panel 语义；缺少通用 elevation 层级命名；`--panel-shadow` 静态引用 1 |
| 动效 | `--motion-duration-fast/base/slow`、`--motion-ease-standard/emphasized` | 5 | `slow`/`emphasized` 静态引用 0 |
| Z-index | `--z-base`、`-sticky`、`-dropdown`、`-overlay`、`-modal`、`-notification` | 6 | `sticky`/`dropdown`/`modal` 静态引用 0 |
| Shell/组件尺寸 | `--shell-*`（32：页面/面板/表格/控件/筛选/操作栏/治理选择宽度等） | 32 | 承担 Component Token 职责但混在全局；`data-pantheon-density='compact'` 覆盖其中 21 个；缺 comfortable 密度；部分变量（如 page-header-gap、panel-head-min-height、page-split-gap 等）仅 1 次使用 |
| 容器交互状态 | `--container-interactive-*`、`--container-display-*`（8） | 8 | 已存在交互/展示容器语义，可作为 Semantic→Component 中间层参考 |

### 3.1 颜色硬编码扫描

- `frontend/src/**/*.css` 共发现 **59 处**硬编码 hex：`index.css` 56 处、`core/layout/index.css` 3 处。未逐一列出设计值，P1 迁移时按规则逐条归类（Token 定义本身允许 hex，业务规则不允许）。
- `check-ui-contract.mjs` 已包含 `no-module-hex-color` 规则，但当前仅约束模块目录或存在豁免，`index.css` 内 56 处需区分“Token 定义值”与“组件规则硬编码”。

### 3.2 重复、近似、过时变量（初步清单）

| 类型 | 项 | 证据 | 建议 |
|---|---|---|---|
| 完全重复值 | `--radius-xs`、`--radius-sm` 同为 4px | index.css | P1 收敛为单一 primitive，旧名保留 alias 过渡 |
| 近似间距 | `--space-sm-alt(9)`、`--space-xs-plus(6)`、`--space-sm-plus(10)`、`--space-sm-large(11)`、`--space-md-alt(13)`、`--space-md-plus(14)`、`--space-lg-alt(18)` 等 | index.css | P1-02 映射到 4px 阶梯或标记为组件专用尺寸，逐步迁移 |
| 状态别名重复 | `--danger-soft`/`--status-success-soft`/`--status-warning-soft` 分别别名到 `--color-*-bg` | index.css | 统一到 `status.*` 语义，旧别名兼容保留 |
| 主色梯度双份 | `--primary-1..10` 与 `--pantheon-primary-1..10` | index.css 4 主题块均重复定义 | 保留一套生成/映射，注释说明 Arco 桥接职责 |
| 图形局部变量 | `graph-stage.css` 6 个 `--xy-*` 变量 | 为 React Flow 内部 CSS 变量提供 `--graph-*` 映射 | 无需删除；在 Component Token `graph` 中记录该适配关系 |
| 静态引用为 0 的全局变量 | `--app-shell-overlay`、`--panel-bg`、`--brand-primary-soft`、`--shell-sider-text*`/`active`/`hover`/`menu-*`、`--color-info-bg`、`--danger-*`、`--status-*-soft`、`--graph-edge-cycle`、`--space-4xl*`、`--line-height-*`、`--motion-duration-slow`、`--motion-ease-emphasized`、`--z-sticky/dropdown/modal`、`--container-display-separator` | Node 静态扫描 | 迁移前确认运行时/Arco 间接使用；确认无引用后按 P1-05 第 6 步删除 |

## 4. Arco 原生变量与 Pantheon 变量的关系

- Pantheon 在 `:root` 定义自己的主题与语义变量；`index.css` 第 400 行附近注释说明：Arco 的 `--primary-*` 定义在 `body` 上会覆盖 `:root` 主题梯度，因此通过 `--pantheon-primary-*` 将品牌主题同步给 Arco（每个品牌块同时声明 `--primary-1..10` 与 `--pantheon-primary-1..10`）。
- 工程约定（`check-ui-contract.mjs`）：**禁止在业务代码使用 Arco 原始 text/border/fill/bg token**（如 `--color-text-1`），仅允许语义颜色别名白名单；`DESIGN.md` §7.7 为合同依据。
- 缺口：Pantheon 语义层尚未覆盖所有 Arco 组件状态（hover/active/disabled/focus 派生多依赖 `color-mix` 或 Arco 默认）；`--primary-*`/`--pantheon-primary-*` 双写由 CSS 手工维护，缺少单一生成源。

## 5. Dark Mode 与四种品牌主题映射

### 5.1 Light / 默认

- `:root, :root[data-pantheon-theme='indigo']`（1–199 行）定义 167 个默认变量。

### 5.2 品牌主题差异（Light）

| 主题 | 覆盖变量（每主题 26 条声明） |
|---|---|
| indigo（默认） | 基准 `#165dff` |
| emerald | `--app-bg`、`--brand-primary`（`#007f56`）及 soft/muted、`--shell-sider-bg/elevated`、`--primary-1..10`、`--pantheon-primary-1..10` |
| violet | `--app-bg`、`--brand-primary`（`#722ed1`）及 soft/muted、侧栏色、`--primary-1..10`、`--pantheon-primary-*` |
| slate | `--app-bg`、`--brand-primary`（`#334155`）及 soft/muted、侧栏色、`--primary-1..10`、`--pantheon-primary-*` |

结论：品牌主题只改品牌主色/侧栏/背景/主色梯度，未改状态色（success/warning/error/info 保持同一组值），符合“品牌主题不改变状态语义”的现有事实；但主题差异集中在同一份 index.css 内，新增主题易漏改。

### 5.3 Dark Mode

- `:root[data-color-mode='dark']`（292–331 行）覆盖 31 个变量：画布/表面/边框/阴影/文本/control/surface-lift/品牌前景/状态背景/侧栏/容器交互。
- 品牌 Dark 覆盖（332–356 行）：各主题仅覆盖 `--brand-primary`、`--brand-primary-soft`、`--brand-primary-muted`（indigo `#5b88ff`、emerald `#1fc78f`、violet `#a378f4`、slate `#8796ae`）。
- 问题：
  1. Dark 未覆盖 `--color-success/warning/error/info` 主体色（仅背景透明度变化），对比度依赖具体页面，需要 P1-08 对比度报告验证。
  2. `--app-bg` 等表面在 Dark 下与品牌 Light 覆盖顺序依赖选择器特异性（`:root[data-color-mode='dark']` 在品牌块之后声明），新增主题/模式时需注意层叠顺序。
  3. 无 `data-pantheon-density='comfortable'`（仅有 compact）；P1-04 组件 Token 需覆盖三档密度或说明标准档即默认。

## 6. 组件统一出口与实际资产盘点

统一出口：`frontend/src/components/index.ts`（公开导出）；另有子目录 `index.ts`（`operational`、`governance`、`patterns/actions`、`patterns/layout`、`patterns/modals`、`patterns/rails`、`patterns/table` 等）。未发现重复导出同一名称，但部分内部类型在根出口展开导出。

| 组件名 | 文件路径 | 当前能力 | 使用位置（代表） | 依赖 | 当前问题 | 建议处理 |
|---|---|---|---|---|---|---|
| AppTable | `components/data-display/AppTable.tsx` + `table/*` | 基于 Arco Table：分页（标准化/跨页选择）、密度、列偏好、列优先级、批量操作栏、空态 | 29 个源文件（auth/security、session、lowcode、system 各列表） | Arco Table/Pagination、tablePreferences、crossPageSelection、PageEmpty | 虚拟滚动/保存视图/服务端列能力未见实现（P4-01 复核）；与 `table/` 辅助函数耦合 | OPTIMIZE（P4） |
| ChartBox | `components/data-display/ChartBox.tsx` + `.css`、`echartsRuntime.ts` | ECharts 生命周期、ResizeObserver、主题/暗色读取、loading/empty、点击回调、lazy runtime | 仅在组件内部与低代码/仪表盘间接使用（静态名称命中 1，需按引用复核） | echarts、CSS Token `readCssToken` | 缺任务型图表契约、legend/time-range/refresh 等由业务页拼接；回退色硬编码在 TS | OPTIMIZE（P5-05） |
| Sparkline | `components/data-display/Sparkline.tsx` | 迷你折线 | 仪表盘 | 可能 canvas/SVG | 用例少，未在根出口文档说明 | EXISTING，P5 复核 |
| DateTimeMeta | `components/data-display/DateTimeMeta.tsx` | 时间展示/元信息 | Dashboard、SecurityCenter | dayjs/i18n | 无独立单测 | EXISTING，P3-09 补测 |
| SensitiveText | `components/data-display/SensitiveText.tsx` + helpers | 敏感信息脱敏展示/复制掩码 | UserList、UserDetailContent | `sensitiveTextHelpers` | 已有单测 | EXISTING |
| UserAvatarContent | `components/data-display/UserIdentity.tsx` | 用户头像/身份展示 | AppLayout、自身 | i18n | — | EXISTING |
| PageContainer | `components/patterns/layout/PageContainer.tsx` | 仅包装 `.page-container` + className 透传 | 28 个源文件 | 无宽度语义 | **缺 narrow/standard/wide/fluid/workbench 变体**（P2-02） | OPTIMIZE（增强兼容） |
| PageSplitLayout | `components/patterns/layout/PageSplitLayout.tsx` | main + 可选 right rail 两栏 | SecurityCenter 等 | 无折叠/尺寸拖拽 | 缺三栏、折叠、宽度调整、状态恢复（P2-06） | OPTIMIZE |
| SearchToolbar | `components/patterns/SearchToolbar.tsx` | 搜索工具栏 | 21 个源文件 | 受 `check:search-toolbar-contract` 约束 | 已有专门门禁 | EXISTING |
| FilterPanel | `components/patterns/FilterPanel.tsx` | 筛选面板 | 列表页 | TimeRangeFilter 等 | — | EXISTING |
| PageActions / ListHeaderActions / ListDataActions | `components/patterns/actions/*` | 页面/列表头部/数据区动作 | 4 / 19 / 6 | 权限、i18n | 主次动作区分依赖调用方 | OPTIMIZE（P2-03/P3-03） |
| SystemRowActions | `components/patterns/SystemRowActions.tsx` | 列表行操作 | 17 个源文件/模板 | 权限、i18n | — | EXISTING |
| PermissionAction | `components/patterns/PermissionAction.tsx` | 权限感知动作包装 | 17 个源文件 | 权限上下文 | — | EXISTING |
| TableBatchActionBar | `components/patterns/table/TableBatchActionBar.tsx` | 批量操作栏 | 13 个源文件/模板 | AppTable 选择 | — | EXISTING |
| table 工具（crossPageSelection / standardPagination / tableColumnPriority / tableColumnWidth / tableAction） | `components/table/*`、`components/patterns/table/*` | 跨页选择、标准分页、列优先级/宽度/动作列 | 25 个源文件（buildStandardPagination） | Arco | 需在 P4-01 形成能力矩阵 | EXISTING |
| FormSection | `components/patterns/feedback/FormSection.tsx` | 表单分节 | 15 个源文件 | — | 未形成统一 FormField/FormGrid 契约（仓库中无 FormField/FormGrid 导出） | OPTIMIZE（P4-05/06） |
| SubmitBar | `components/patterns/actions/SubmitBar.tsx` | 底部提交栏 | 13 个源文件/模板 | — | 已有单测 | EXISTING |
| FormModalFooter | `components/patterns/actions/FormModalFooter.tsx` | 表单弹窗底部动作 | 9 个源文件 | SubmitBar/AppModal | 需 P3-06 统一 Footer 规范 | OPTIMIZE |
| ImportCsvButton | `components/patterns/actions/ImportCsvButton.tsx` | CSV 导入按钮 | 10 个源文件/模板 | 上传/导入 API | — | EXISTING |
| AppModal | `components/patterns/modals/AppModal.tsx` + `appModalActions.ts` | 模态框 + 命令式确认/成功/错误 | 29 个源文件 | Arco Modal | 移动端转换/焦点管理需 P3-06 验证 | OPTIMIZE |
| AppDrawer | `components/patterns/modals/AppDrawer.tsx` | 抽屉 | 6 个源文件 | Arco Drawer | 同上 | OPTIMIZE |
| SecondaryVerifyModal | `components/feedback/SecondaryVerifyModal.tsx` + controller | 二次验证模态 | 用户/权限等 | AppModal | — | EXISTING |
| SideRail / StandardRail | `components/patterns/rails/*` | 侧栏摘要/堆叠/项/说明 | 5 个源文件 | — | — | EXISTING |
| Governance*（RailPanel/RailSummary/ToggleButton/InsightDrawer/SummaryBar/CleanupBar/ListSummary） | `components/governance/*` + `hooks/useGovernanceRail` | 列表治理侧栏、汇总、清理 | 24 个源文件（GovernanceSummaryBar） | 权限、i18n、AppDrawer | 与通用列表模式边界需 P0-02 盘点 | EXISTING |
| TimeRangeFilter | `components/patterns/filters/TimeRangeFilter.tsx` | 时间范围筛选 | 5 个源文件（审计/会话/安全） | dayjs/i18n | — | EXISTING |
| PasswordInput | `components/patterns/forms/PasswordInput.tsx` | 密码输入（显隐） | 登录/系统页 | `check:password-toggle` | — | EXISTING |
| Feedback 族（PageLoading / PageSkeleton / PageEmpty / PageError / PageRequestError / PageForbidden / PageNotFound / PageServerError / PageNetworkError / RouteContentFallback / RouteErrorBoundary） | `components/feedback/*` | 统一 loading/empty/error/forbidden/not-found/route fallback | PageLoading/PageEmpty/PageRequestError 各约 29–33 个源文件引用 | i18n、路由 | Skeleton 使用较少；缺统一 Empty 场景区分（初始/筛选/权限）与恢复动作规范（P3-07） | OPTIMIZE |
| ChangeDiff | `components/operational/ChangeDiff.tsx` | 配置/变更 Diff | 组件内部/fixture | CodeDiffViewer | 业务使用面需 P5-07 核对 | OPTIMIZE |
| CodeDiffViewer | `components/operational/CodeDiffViewer.tsx` | 代码 Diff 查看 | 组件自身/低代码 | CodeMirror | 已有单测 | EXISTING |
| CodeEditor | `components/operational/CodeEditor.tsx` | 代码编辑器 | CodePreview、SettingGroupForm、OperationLogList | CodeMirror | 已有单测 | EXISTING |
| TaskLogViewer | `components/operational/TaskLogViewer.tsx` | 日志查看/chunk | OperationalWorkbench fixture | logBuffer | 已有单测；虚拟化/大文件需 P5-07 评估 | OPTIMIZE |
| ExecutionStepRail | `components/operational/ExecutionStepRail.tsx` | 执行步骤轨 | fixture | operational.css | 缺统一状态/执行工作台契约（P2/P7-04） | OPTIMIZE |
| ConditionBuilder / ContextSelector | `components/operational/*` | 条件 AST 编辑、上下文选择 | fixture | conditionAst | 业务使用面待盘点 | EXISTING |
| GraphStage | `components/graph/GraphStage.tsx` + `GraphNode.tsx` + `layout.ts` + `types.ts` + css | React Flow 画布、分层布局、FitView/zoom/pan、MiniMap、toolbar/legend/inspector、readOnly、受控选择/连线回调、节点拖拽变更回调 | Base 内静态命中仅自身；Ops 通过同源组件消费（`DeployGraphAdapter` 使用其类型） | `@xyflow/react` 13.1.0、layout.ts | 缺 Undo/Redo、Node Palette、Validation Panel 等（P5-02 评估，非必须）；不要重写 | EXISTING/OPTIMIZE（P0-05 专项） |

### 6.1 文档中存在但代码未发现的能力（防止误判）

| 能力 | 盘点结论 | 说明 |
|---|---|---|
| Status 组件（统一 Badge/Tag/Dot/Inline Status） | **MISSING（未发现独立公共组件）** | 当前状态展示主要靠业务页面直接使用 Arco `Tag`/样式；需在 P3-05 先核对现有业务用法，再决定增强/新增，禁止重复多套状态色 |
| FormField / FormGrid | **MISSING（未发现公共组件）** | 只有 FormSection/SubmitBar；P4-05/06 需新增字段契约与布局原语 |
| FullscreenWorkbench | **MISSING（未发现公共组件）** | 有 workspace registry、AppLayout、PageSplitLayout，但无独立工作台 Shell；P2-07 新增 |
| MasterDetailLayout | **MISSING（未发现公共组件）** | 有 PageSplitLayout（rail 两栏），但缺主从选择保持/窄屏切换；P2-05 在现有基础上实现 |
| DataGrid / TreeTable | **MISSING** | 当前仅 Arco Table/AppTable；P4-02/03/04 先评估再做 |
| 规划组件（仅在历史文档中出现） | 以代码为准 | P0 不以文档宣称能力判定存在 |

## 7. 现有 UI 自动化脚本与 CI 门禁

### 7.1 `prebuild` 串联的 UI 相关检查

- `check:shell-visual-contract`：Shell 视觉合同（`core/layout/index.css`、`index.css`、`assets/list-page.css`、`Dashboard.css`、`Login.css`、模块 CSS 等声明约束）。
- `check:ui-contract`：10 条规则——`no-radial-gradient`、`no-linear-gradient`、`standard-font-weight`（含 inline）、`no-inter-font`、`no-raw-arco-token`、`no-module-hex-color`、`use-spacing-token`、`no-transition-all`、`no-undefined-legacy-token`。已具备 Token 检查基础；**P1-07 应扩展而非新建重复扫描器**。
- `check:contrast`：对比度检查。
- `check:search-toolbar-contract`：搜索工具栏合同。
- `check:important-budget`：`!important` 预算。
- 另有 `check:password-toggle`、`check:system-page-admission`、`check:menu-contract`、`check:i18n-hardcode`、`check:i18n-generated-scope`、`check:smoke-web-base`、`check:smoke-coverage-contract`、`check:import-path-case` 等。

### 7.2 测试基础设施

- 单测：`vitest run`（`frontend/tests/unit` 共 **44 个** `.test/.spec` 文件；`frontend/tests` 全目录共 111 个；与公共组件直接相关的有 `ChartBox.test.tsx`、`SensitiveText.test.tsx`、`tablePreferences.test.ts`、`GraphStage.test.tsx`、`GraphStage.fit.test.tsx`、`layout.test.ts`、`CodeDiffViewer.test.tsx`、`CodeEditor.test.tsx`、`operationalPrimitives.test.tsx`、`TaskLogViewer.test.tsx`、`PasswordInput.test.tsx`、`SubmitBar.test.tsx`、`LayoutOpenedTabs.test.tsx`、`layoutTabs.test.ts`、`commandPaletteRegistry.test.ts`、`useLayoutMenu.test.tsx`、`colorMode.test.ts` 等；**AppTable、PageContainer、AppModal、AppDrawer、FormSection、PageEmpty 等尚无组件级单测**）。
- 视觉：`npm run test:visual` → `playwright test -c playwright.visual.config.ts`（`testDir: ./tests/visual`），包含 5 个 spec：`theme-baseline.spec.ts`（登录页 4 主题）、`visual-baseline.spec.ts`、`operational-dashboard.spec.ts`、`operational-editor.spec.ts`、`operational-workbench.spec.ts`，并非只有登录页主题快照。
- 冒烟：`test:smoke:platform:contracts`（shell-visual-contract、pagination-contract）、`test:smoke:platform:surfaces`（platform-shell、backoffice-ui-visual、shell-top-panels、system-layout-contract、secondary-route-*）、`test:smoke:platform:full`（full-system-pages、full-page-audit）；均有脚本包装（`scripts/run-smoke-suite.mjs`）。
- 环境变量：`frontend/script` 从环境和 `.env.local` 读取；Base 根目录当前无 `.env.local`（跨仓库验收凭据统一在 `pantheon-ops/.env.local`）。

## 8. 盘点结论与后续输入

1. **Token**：现有基础完备但仍是“单文件 + 多套命名 + 不规则间距”，P1 必须做三层收敛 + 兼容映射；现有 `check-ui-contract.mjs` 是 P1-07 的起点。
2. **Theme**：4 品牌 + Light/Dark 已运行；状态语义与品牌已事实分离，但对比度、Dark 状态色、密度档位需 P1-08 验证。
3. **组件**：核心组件多数已存在且导出；真正缺失的是 Status、FormField/FormGrid、FullscreenWorkbench、MasterDetailLayout、DataGrid/TreeTable（均待 P2/P3/P4 按需落地，不得重写已有 AppTable/GraphStage/Shell）。
4. **检查机制**：已有较完整的静态 UI 合同与平台冒烟门禁；缺口在组件级单测覆盖（尤其是无单测的公共组件）与四主题视觉覆盖（当前仅登录页）。
5. **无业务代码改动**：本任务仅新增本盘点文档；`pantheon-base` 其它文件与 `pantheon-ops` 均未触碰。
