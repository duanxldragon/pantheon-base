---

title: Pantheon Page Pattern Specification (Phase 2 / P2-01)
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
phase: Phase 2
---

# Pantheon Page Pattern 规范

## 0. 公共约定

- **内容宽度（PageContainer width）**：`narrow` 840px、`standard` 1200px、`wide` 1600px、`fluid` 100%、`workbench` 无最大宽度。
- **响应式断点**：1440（完整 Shell，可三栏）、1280（Inspector 可折叠）、768（侧栏抽屉，最多主区+侧面板）、390（查看/审批/重试/取消/关键处置；表格保留核心字段并提供行详情；Modal 优先转全宽 Drawer/页面）。
- **Header**：统一使用 `PageHeader`（标题、描述、eyebrow、主/次操作、状态）；标题层级 `h1`（页面）/`h2`（区块）；重要资源状态在 Header 展示，不埋进 Card。
- **Toolbar**：搜索与筛选统一放在 Header 下方（`SearchToolbar` / `FilterPanel`），高度、主动作/次动作位置、批量操作位置、分页位置统一；不强迫所有页面使用相同 KPI 卡片。
- **状态语义**：`Empty` 区分初始空/筛选空/权限不可见；`Loading` 不覆盖无关区域；`Error` 提供恢复方式；`Forbidden` 走 `PageForbidden` 权限态；异步受理/运行/成功/失败必须区分（不得把异步受理显示为执行成功）。
- **公共布局组件**：`PageContainer`、`PageHeader`、`StandardListPage`、`DetailPage`/`DetailSection`、`MasterDetailLayout`、`SplitWorkspace`、`FullscreenWorkbench`（`frontend/src/components/patterns/layout/`，由 `components/index.ts` 统一导出）。

## 1. Pattern 总览

| Pattern | 适用场景 | 内容宽度 | 公共组件 |
|---|---|---|---|
| StandardListPage | CMDB/用户/角色/部署任务等业务列表 | wide（1600）默认，可 fluid | `StandardListPage` + `AppTable` |
| DetailPage | 资源详情、K8s Workload、CMDB 主机详情 | standard（1200）默认 | `DetailPage` + `DetailSection` |
| MasterDetailLayout | 服务目录、组织树、树形资源/分组 | fluid / workbench | `MasterDetailLayout` |
| DashboardLayout | 工作台首页、平台 Dashboard | fluid / wide | `PageContainer` + `ChartBox` + 业务网格 |
| SplitWorkspace | 配置编辑、YAML/代码编辑、属性配置+预览 | workbench / fluid | `SplitWorkspace` |
| FullscreenWorkbench | 部署模板编辑、部署执行、日志/配置 Diff、图/拓扑 | workbench（无最大宽度） | `FullscreenWorkbench` |
| ConfigurationWizard | 低代码生成器、部署任务向导 | narrow / standard | `PageContainer` + `PageHeader` + `FormSection`/`SubmitBar` |
| ExecutionWorkbench | 部署任务执行、流水线执行 | wide / workbench | `FullscreenWorkbench` / `SplitWorkspace` + `ExecutionStepRail` + `TaskLogViewer` |
| GraphWorkbench | 部署 DAG 模板编辑、拓扑查看 | workbench | `FullscreenWorkbench` + `GraphStage` + Inspector 插槽 |
| SettingsWorkspace | 系统设置分组/二级配置 | standard | `PageContainer` + `SideRail`/`StandardRail` + `FormSection` |

## 2. 逐模式规范

### 2.1 StandardListPage

- **使用场景**：普通业务列表（CMDB 主机/分组、服务目录列表、部署模板/任务列表、K8s 资源列表、系统列表）。
- **页面结构**：`Page Header (Title + Description + Primary/Secondary Actions)` → `Search / Filter Toolbar` → `Action Bar (批量操作 + 列表动作)` → `Data Table` → `分页`。
- **内容宽度**：默认 `wide`（1600px）；超宽数据表或嵌入 Shell 时用 `fluid`；不强制统一 KPI 卡片（可由页面在 Header meta/headerExtra 内组合）。
- **Header 规则**：使用 `PageHeader`；标题 `h1`；说明文案可选；主操作与次操作分开（primary 在尾部，secondary 在左侧组）；状态/统计可放 `meta`/`status`。
- **Toolbar 规则**：搜索框统一放在 Header 下方左侧/整行（`role="search"`），高度/控件高度走 `--ds-form-*` 与 `--ds-shell-*`；高级筛选通过 `filters` 区展开；清空筛选规则统一由 `SearchToolbar` 合同约束。
- **面板关系**：单列主区 + 可选治理侧栏/右侧 Rail（`PageSplitLayout` / `SplitWorkspace`）。
- **响应式**：1440 完整；1280 表头工具换行；768 搜索工具栏换行、批量操作在内容上方；390 保留核心列+行详情入口，操作栏纵向堆叠，分页可换行；不把所有表格机械转成卡片。
- **空状态**：`empty` → `PageEmpty`，区分初始空/筛选空（`emptyDescription` 明确原因）；权限不可见用 `PageForbidden`。
- **Loading**：`loading` → `PageLoading`（不整页阻断无关区域；表格可用局部 loading）。
- **Error**：`error` + `onRetry` → `PageError` 提供重试；权限错误走 403 状态。
- **权限状态**：页面级无权限渲染 `PageForbidden`；动作级使用 `PermissionAction`/`SystemRowActions` 隐藏或禁用并保留原因说明。

### 2.2 DetailPage

- **使用场景**：CMDB 主机详情、K8s Workload 详情、部署任务详情、用户详情等。
- **页面结构**：`Identity Header`（返回、标题、状态、关键操作）→ `Summary` → `Sections`（`DetailSection` 章节标题+分隔线）→ `Activity / Timeline`。
- **内容宽度**：默认 `standard`（1200）；复杂资源可 `wide`。
- **Header 规则**：状态与主要处置动作必须在 Header 展示；返回入口在标题上方；操作与资源状态匹配（禁用/隐藏不可用操作）。
- **Toolbar 规则**：无可操作时省略；局部刷新/复制等放 Header actions 或区块 actions；不使用与列表相同的搜索栏。
- **面板关系**：默认单列章节流；禁止多层 Card 嵌套；只有独立交互边界或明确背景语义的区块才用 Card。
- **响应式**：768/390 下 Header 操作放标题下方；Summary 网格改单列；章节操作换行；时间线/Activity 底部纵向排列。
- **空状态**：详情局部区域为空用 `PageEmpty`（说明原因）；无资源时显示页面级空/404。
- **Loading**：初始化用 `PageLoading`；局部刷新用区块 Skeleton/loading，不覆盖无关区域。
- **Error**：`PageError`/`PageRequestError` + `onRetry`；请求超时/网络错误走统一错误分发。
- **权限状态**：访问无权限走 `PageForbidden`；字段级不可见由权限/脱敏处理，禁止用伪造空值替代权限说明。

### 2.3 MasterDetailLayout

- **使用场景**：服务目录（左目录/右详情）、组织管理、树形资源、资源分组。
- **页面结构**：左侧 Master（导航/树/列表）+ 右侧 Detail（详情/编辑区）；`MasterDetailLayout` 提供选择保持、空选择、加载/错误、窄屏切换与返回。
- **内容宽度**：`fluid` 或 `workbench`（不限制主区最大宽度）；左栏建议 220–320px，可配置 `masterWidth`。
- **Header 规则**：左侧标题 `masterTitle`；右侧 `detailTitle`；详情 Header 内展示状态与返回；窄屏时详情显示返回按钮。
- **Toolbar 规则**：Master 上方可放树搜索/新建；Detail 内操作在 `PageHeader` 或 `DetailSection.actions`；不使用全局搜索工具栏替代树搜索。
- **面板关系**：左 Master 与右 Detail 为独立滚动区；选择状态由 `selectedKey`/`defaultSelectedKey`/`onSelectionChange` 管理，切换选择不丢失 Master 展开状态。
- **响应式**：>768 双栏；<=768 单栏切换——未选择显示 Master，选择后显示 Detail 并出现返回按钮；返回恢复 Master 视图且保留选择/加载上下文。
- **空状态**：未选择时右侧显示 `emptyDetail`/`PageEmpty`；列表为空在 Master 区域显示专属空态。
- **Loading**：Master 与 Detail 可独立 loading（`loadingDetail`），不阻塞另一侧。
- **Error**：`errorDetail` + `onRetryDetail`；Master 错误独立展示并提供重试。
- **权限状态**：无权限加载时右侧/页面显示 `PageForbidden`；无权查看的条目在 Master 中隐藏或禁用，不泄露标题。

### 2.4 DashboardLayout

- **使用场景**：平台 Dashboard、Ops 首页/运行概览。
- **页面结构**：`Page Header`（标题/时间范围/刷新）→ 可选 KPI 摘要 → 响应式卡片网格（每卡片为主题化图表/列表/状态摘要）。
- **内容宽度**：`fluid` 或 `wide`；卡片网格自适应列数。
- **Header 规则**：仅一个页面标题；全局时间范围/刷新放 Header actions；多模块仪表盘可在 Header 下方提供模块切换。
- **Toolbar 规则**：不使用列表式 SearchToolbar；时间范围使用 `TimeRangeFilter`；刷新/自动刷新状态明确显示。
- **面板关系**：卡片网格；图表统一 `ChartBox`（主题/ResizeObserver/loading/empty）；避免在卡片内嵌多层 Card。
- **响应式**：1440 多列；1280 减列；768 两列或单列；390 单列（2×2 KPI 可保留单行紧凑指标）；禁止横向滚动。
- **空状态**：无数据时各图表/卡片用 `ChartBox empty` 或 `PageEmpty`，文案说明缺失原因。
- **Loading**：骨架/局部 `PageLoading`/ChartBox loading，不整页闪烁。
- **Error**：卡片级错误可重试；全局加载失败用 `PageError`；部分失败用 Alert 区分。
- **权限状态**：无权模块不渲染或显示无权限提示；不展示越权汇总数据。

### 2.5 SplitWorkspace

- **使用场景**：配置编辑、代码/YAML 编辑、属性配置、预览、Inspector。
- **页面结构**：`[Start 面板] | [Main 主编辑区] | [End 面板/预览/Inspector]`，支持双栏/三栏。
- **内容宽度**：`workbench`/`fluid`；面板宽度可拖拽，受 `minWidth`/`maxWidth` 约束；Main 最小宽度由容器决定。
- **Header 规则**：页面级 Header 可省略或由外层 Workbench Header 提供；每个面板可有独立标题（`pane.title`）；面板标题行含折叠控件。
- **Toolbar 规则**：主编辑区工具条由内容提供；面板折叠/展开按钮属于面板头，`aria-label` 明确；拆分条支持键盘左右键调整（16px/32px 步进）。
- **面板关系**：Start/End 可折叠与显隐；宽度与折叠状态通过 `storageKey` 持久化并可受控通过 `onLayoutChange` 监听；main 始终保留。
- **响应式**：>1280 三栏；1280 面板宽度压缩；<=768 纵向堆叠（面板变全宽、拆分条隐藏、面板可折叠）；内容可滚动但不横向溢出。
- **空状态**：面板内容为空时在面板内显示局部空态，不隐藏面板本身。
- **Loading**：面板内容可独立 loading；不阻塞其他面板编辑。
- **Error**：面板级错误在面板内展示并可重试；编辑区错误保留用户输入。
- **权限状态**：无编辑权限时主编辑区只读并显示原因；Inspector 隐藏或禁用保存操作。

### 2.6 FullscreenWorkbench

- **使用场景**：部署模板编辑器、部署任务执行、日志浏览、代码/配置 Diff、图/拓扑编辑与查看。
- **页面结构**：隐藏普通 Shell 侧栏/页签（保留宿主页面挂载）→ 独立 Workbench Header（标题、Toolbar、全屏/普通模式切换、退出）→ 内容区（可用 `SplitWorkspace`）→ 可选 Footer。
- **内容宽度**：`workbench`（无最大宽度）；普通模式固定 inset 24px 浮层，全屏模式铺满视口。
- **Header 规则**：独立 Workbench Header，必须包含标题（`aria-labelledby`）、业务 Toolbar、全屏切换（`aria-pressed`）、退出按钮；不使用原 Shell Header。
- **Toolbar 规则**：Toolbar 由业务通过 `toolbar` 插槽提供（如 Validate/Fit view/Save）；退出/全屏按钮固定在 Header 动作区。
- **面板关系**：内容区可嵌套 `SplitWorkspace` 承载 Inspector/预览；宿主页面保持挂载，退出后保留选择、滚动位置与编辑上下文；焦点进入 Workbench 并在退出后返回触发元素。
- **响应式**：1440/1280 完整；768 完整浮层、Header 换行；390 全屏铺满、Toolbar/动作换行、内容单列可滚动；支持 Escape 退出（可配置）、浏览器返回退出（history pushState/popstate）。
- **空状态**：空工作区用业务空态/GraphStage `empty` 插槽，不显示空白白屏。
- **Loading**：内容局部 loading/Suspense fallback，不遮挡 Toolbar/退出入口。
- **Error**：内容错误可重试并保留退出路径；Workbench 壳层错误降级到可返回的只读视图。
- **权限状态**：无编辑权限时只读并隐藏/禁用保存；退出仍可用；权限不足时显示 `PageForbidden` 或业务只读提示。
- **布局恢复**：全屏/普通模式可持久化（`storageKey`）；退出后恢复 body 滚动、Shell 可见性与原焦点；浏览器返回与键盘 Escape 均退出。

### 2.7 ConfigurationWizard

- **使用场景**：低代码模块向导、部署任务创建向导、多步骤配置。
- **页面结构**：`Page Header`（步骤说明/退出）→ `Steps 指示` → `FormSection` 分节表单 → `SubmitBar`（上一步/下一步/提交）；必要时应支持草稿/离开保护。
- **内容宽度**：`narrow`（840）或 `standard`（1200）。
- **Header 规则**：标题+当前步骤描述；退出/取消操作放 Header actions；危险操作与提交区分。
- **Toolbar 规则**：步骤导航与保存草稿放底部 `SubmitBar`（sticky）；步骤间校验错误定位到字段。
- **面板关系**：单列表单；复杂步骤可用左右分栏预览（仅在有真实需求时采用 SplitWorkspace）。
- **响应式**：1440/1280 居中单列；768/390 全部单列、提交栏底部固定且按钮换行可点。
- **空状态**：无步骤/模板为空时显示说明与返回入口。
- **Loading**：异步校验/提交 loading 只作用于按钮/当前步骤，不遮挡已填内容。
- **Error**：字段错误内联显示；提交失败保留输入并在顶部/字段给出恢复说明。
- **权限状态**：无创建权限时直接 403/Forbidden 且不展示可编辑表单；禁用控件解释原因。

### 2.8 ExecutionWorkbench

- **使用场景**：部署任务执行详情、流水线执行跟踪。
- **页面结构**：`Execution Header`（任务名/状态/实时连接）→ `Target / Attempt 选择` → `Execution Steps (ExecutionStepRail)` → `Logs / Details（TaskLogViewer/OperationalLogPanel）` → `Retry / Cancel / Other Actions`。
- **内容宽度**：`wide` 或 `workbench`；执行工作区优先全屏/工作台承载（`FullscreenWorkbench`/`SplitWorkspace`）。
- **Header 规则**：真实任务状态（pending/running/pause_requested/cancel_requested/success/failed 等业务映射在 Ops）；不得把“已受理”显示为“执行成功”；重试/取消按状态与权限展示。
- **Toolbar 规则**：Step/主机/Attempt 筛选、日志搜索、暂停/继续、跳转失败、重连、下载等统一放日志区上方工具条；筛选状态明确。
- **面板关系**：步骤轨与日志/详情上下文联动（选中步骤/主机/Attempt 过滤日志）；日志与步骤上下文保持关联。
- **响应式**：1440/1280 左右布局；768 步骤区可折叠/上下排列；390 优先展示执行状态、当前步骤、日志关键行与重试/取消/退出；长日志横向可滚动或换行切换。
- **空状态**：无日志/无步骤时区分未开始、无记录、已截断；给出原因。
- **Loading**：步骤/日志局部 loading；重连状态可见，不阻塞其他区域。
- **Error**：失败步骤定位、错误摘要与日志上下文；可重试/重连；网络失败不伪装为成功。
- **权限状态**：无执行/取消权限时禁用对应动作并说明；日志无权限走 forbidden 状态提示。

### 2.9 GraphWorkbench

- **使用场景**：部署模板 DAG 编辑（DeployGraphAdapter）、资源拓扑只读查看（ArgoCD 评估后决定）。
- **页面结构**：`Workbench Header/Toolbar` → 左侧 Node Palette（可选）→ 中间 `GraphStage` 画布 → 右侧 Inspector（可选）→ Footer/校验区。
- **内容宽度**：`workbench`（无最大宽度）；画布区域弹性填充。
- **Header 规则**：标题+保存/校验/退出；只读模式隐藏编辑动作并明确标识。
- **Toolbar 规则**：使用 `GraphStage.toolbar` 插槽放业务工具；GraphStage 自身提供 FitView/Zoom/MiniMap；节点 Palette 由业务提供；图例通过 `legend` 插槽；校验面板/错误通过 `error`/Inspector 展示。
- **面板关系**：画布 + 可折叠 Inspector；节点/边选择驱动 Inspector；拖拽/连线/删除回调由业务 Adapter 处理；成环等业务校验留在业务层并阻断保存。
- **响应式**：1440/1280 三栏；768 Inspector 可折叠/抽屉；390 允许画布横向浏览但必须提供搜索/定位/复制与上下文返回；保留 FitView/退出。
- **空状态**：空图使用 GraphStage `empty` 插槽；无模板/无节点时提供创建入口。
- **Loading**：懒加载 GraphStage Suspense fallback（如 `PageLoading`）；渲染异常降级只读画布。
- **Error**：GraphStage `error` 插槽 + 业务校验文案；保存失败保留画布状态与选择。
- **权限状态**：无编辑权限 `readOnly` 并隐藏/禁用保存；只读仍可选择节点、查看 Inspector、FitView。

### 2.10 SettingsWorkspace

- **使用场景**：系统设置分组、个人配置、策略配置。
- **页面结构**：`Page Header` → 左侧分组导航（`SideRail`/`StandardRail` 或设置导航）→ 右侧分组表单（`FormSection`）→ `SubmitBar`/保存反馈。
- **内容宽度**：`standard`（1200）。
- **Header 规则**：页面/分组标题、当前分组说明；保存动作可固定在 Header 或底部 SubmitBar，二者不重复。
- **Toolbar 规则**：分组内搜索/筛选仅在分组项多时提供；变更摘要/重置放在 SubmitBar 区域。
- **面板关系**：左侧分组导航 + 右侧单列表单；仅独立交互边界使用 Card；避免多层嵌套。
- **响应式**：1440/1280 左右布局；768 左侧导航折叠为顶部选择/抽屉；390 单列表单 + 全宽按钮，保存栏可 sticky。
- **空状态**：无设置项/无权限项时说明原因；不显示空白页面。
- **Loading**：分组/表单独立 loading；保存时仅按钮/相关字段 loading。
- **Error**：加载失败可重试；保存失败保留修改并定位错误字段；冲突/校验错误明确展示。
- **权限状态**：无修改权限只读展示并隐藏保存/重置；只读说明原因。

## 3. 响应式策略（P2-08）

| 宽度 | Shell/布局规则 |
|---|---|
| 1440 | 完整 Shell；MasterDetail 双栏；SplitWorkspace 允许三栏；Workbench 普通浮层 inset 24px |
| 1280 | Inspector 可折叠；MasterDetail 左栏收窄（200–280px）；三栏仍可用但宽度受控 |
| 768 | 侧栏抽屉；MasterDetail 单栏切换（选中显示详情+返回）；SplitWorkspace 纵向堆叠；PageHeader/Toolbar 换行 |
| 390 | 主要查看/审批/重试/取消/关键处置；表格保留核心字段+行详情；Modal 转全宽 Drawer/页面；Workbench 全屏铺满；画布可横向浏览并保留搜索/复制/返回 |

> 现有普通页面 Shell 未修改结构，仅由新布局组件在各自容器内应用上述规则；P2-08 视觉证据见 `docs/design-system/evidence/phase2/responsive/`。
