---

title: Pantheon Component Manifest (updated through Phase 4)
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
phase: Phase 4
---

# Pantheon Component Manifest

## 1. 字段与状态定义

- **Status**：`Stable`（已上线并有测试）、`Experimental`（新公共能力，已验证但尚未经 Ops 真实业务验证）、`Planned`（规划中，未实现，禁止描述为已实现）、`Deprecated`（保留兼容，不再推荐新使用）。
- **Figma Key**：按任务书修订 `TASK_PLAN_REVISION.md`，Figma 不可用且禁用 Pencil，全部为 `DEFERRED（无设计工具访问）`，不阻断验收，不虚构 Figma Key。
- **React Export**：根出口 `frontend/src/components/index.ts`（或子 barrel）导出名；`default` 为默认导入路径，`{ Name }` 为命名导出。
- **Token**：主要消费的 `--ds-*` / `--p-*` / `.ds-*`。
- **Tests**：`frontend/tests/unit/...` 下测试文件；空白表示尚未有组件级单测（在状态矩阵/后续任务记录缺口）。

## 2. Manifest（当前实现）

| Name | Category | Status | React Export | Token | Variants | States | Accessibility | Tests | Figma Key |
|---|---|---|---|---|---|---|---|---|---|
| AppTable | Data Display | Stable | `{ AppTable }` | `--ds-table-*`, `--ds-surface-*`, `--ds-border-*` | standard/compact/comfortable density；列偏好/列宽/列显隐/排序；跨页选择 | Default, Loading, Empty, Error（页面级） | 键盘表格操作由 Arco 提供；空态 PageEmpty；分页 aria 由 Arco | `tests/unit/components/data-display/tablePreferences.test.ts` | DEFERRED |
| Status | Data Display | Experimental | `{ Status }` | `--ds-status-*`（点/边框/soft 背景）, `--ds-text-primary`（文字 label，保证 AA 对比度）, `--ds-surface-*`, `--p-radius-*` | tone: success/warning/error/info/neutral/pending/running；variant: badge/tag/dot/inline；size small/default | Default（各 tone），Dark（Token 自动），N/A（非交互） | 始终输出文字 label（使用 `--ds-text-primary` 高对比文本），颜色仅用于点/边框/背景，不作为唯一信息；`data-status` 可查询；dot aria-hidden；running 动效受 reduced-motion 降级 | `tests/unit/components/design-system-components.test.tsx` | DEFERRED |
| IdentifierText | Data Display | Experimental | `{ IdentifierText }` | `--p-font-family-mono`, `--p-font-size-code`, `--p-line-height-code` | copyable true/false；maxWidth | Default, Empty（`-`，无复制） | Mono + Tooltip 截断 + Copy；无值不显示复制 | `tests/unit/components/data-display/IdentifierText.test.tsx` | DEFERRED |
| ChartBox | Data Display | Stable | `{ ChartBox, type ChartBoxProps }` | `--ds-text-*`, `--ds-border-*`, `--ds-surface-*`, `--ds-action-primary`, `--ds-status-*` | loading/empty/height/error/onRetry；Light/Dark 主题自动；lazy ECharts runtime | Default, Loading, Empty, Error（PageError + onRetry）；运行时异常转错误态 | aria-label/summary 描述；canvas role=figure；错误态可重试 | `tests/unit/components/data-display/ChartBox.test.tsx` | DEFERRED |
| SensitiveText | Data Display | Stable | `{ SensitiveText, maskSensitiveValue }` | `--ds-text-*` | masked/revealed | Default, Hidden/Revealed | 脱敏文本 + 复制策略 | `tests/unit/components/data-display/SensitiveText.test.tsx` | DEFERRED |
| DateTimeMeta | Data Display | Stable | `{ DateTimeMeta }` | `--ds-text-*`, `.ds-tabular-nums`, `--p-font-size-*` | vertical/horizontal；relative/timezone/seconds | Default；nil fallback | 文本输出 + tabular-nums | —（新测试待补） | DEFERRED |
| UserIdentity（UserAvatarContent） | Data Display | Stable | `{ UserAvatarContent }` | `--ds-*` | avatar/name/role | Default | 文本 label | `tests/unit/components/data-display/UserIdentity.test.tsx` | DEFERRED |
| Sparkline | Data Display | Stable | `{ Sparkline }` | `--ds-*` | — | Default | 图形简化展示 | — | DEFERRED |
| GraphStage | Graph | Stable | `{ GraphStage, layoutGraph }` + types | `--ds-graph-*`（Graph Component/legacy graph tokens）, `--ds-*` | layout none/layered；readOnly/fitView/miniMap；toolbar/legend/inspector/renderNode 插槽 | Default, Empty, Error, ReadOnly, Selected, Connecting, Drag/Delete | 节点 `<article aria-label>`、缩放 `role=toolbar`、节点/边 aria label、键盘选择/FitView | `tests/unit/components/graph/{GraphStage.test.tsx,GraphStage.fit.test.tsx,layout.test.ts}` | DEFERRED |
| CodeEditor | Operational | Stable | `{ CodeEditor }` | `--p-font-family-mono`, 主题 Token | readonly/editable；language；showCopy | Default, ReadOnly, Dark, Copy feedback | ariaLabel；CodeMirror 键盘编辑；copy 按钮 | `tests/unit/components/operational/CodeEditor.test.tsx` | DEFERRED |
| CodeDiffViewer | Operational | Stable | `{ CodeDiffViewer, type CodeDiffViewerProps, type CodeDiffViewerLabels }` | `--p-font-family-mono`, 主题 Token | unified/split；onlyChanges；maskSensitive；loading/error/onRetry（P5-07 新增） | Default, Loading（PageLoading）, Error（PageError + 重试）, Dark, Sensitive masked, No changes；大文件/搜索待评估 | 只读 diff 语义；错误可恢复；脱敏默认开启 | `tests/unit/components/operational/CodeDiffViewer.test.tsx` | DEFERRED |
| ChangeDiff | Operational | Stable | `{ ChangeDiff }` | `--ds-status-*`, `--ds-text-*` | kind added/removed/modified/unchanged/conflict；sensitive | Default, Sensitive | 文本 kind 标签 + 敏感脱敏 | `tests/unit/components/operational/operationalPrimitives.test.tsx` | DEFERRED |
| TaskLogViewer | Operational | Stable | `{ TaskLogViewer }` | `--ds-log-*`, `--p-font-family-mono` | search/filter/pause/wrap/followTail/download/copy | Default, Loading, Empty, Error, Stale, Paused, Filtered | aria-label 过滤/工具；键盘可操作；日志行可读 | `tests/unit/components/operational/TaskLogViewer.test.tsx` | DEFERRED |
| ExecutionStepRail | Operational | Stable | `{ ExecutionStepRail }` | `--ds-status-*`, `--ds-text-*` | step status pending/running/success/warning/failed/skipped/canceled | Default（各步骤态） | 文本状态标签 + 列表语义 | `tests/unit/components/operational/operationalPrimitives.test.tsx` | DEFERRED |
| ConditionBuilder | Operational | Stable | `{ ConditionBuilder }` | `--ds-*` | rule/group AST | Default, Editing, Disabled | 表单控件可达 | `tests/unit/components/operational/conditionEditing.test.tsx` | DEFERRED |
| ContextSelector | Operational | Stable | `{ ContextSelector }` | `--ds-*` | option disabled/stale | Default, Selected, Stale | 选项文本 + disabled 说明 | `tests/unit/components/operational/operationalPrimitives.test.tsx` | DEFERRED |
| AppButton | Actions | Experimental | `{ AppButton }` | `--ds-action-*`, `--ds-surface-*`, `--ds-border-*`, `--ds-form-control-height`, `--p-radius-sm` | variant primary/secondary/outline/text/danger；size sm/md/lg；iconOnly/fullWidth | Default, Hover, Focus-visible, Active, Disabled, Loading | 原生 button；focus ring token；loading `aria-busy`+禁用；disabledReason 通过 `aria-describedby` + sr-only 说明（位于按钮外，不污染可访问名称）；iconOnly 缺 `aria-label` 时 DEV 警告；SubmitBar/FormModalFooter 已统一使用 AppButton | `tests/unit/components/design-system-components.test.tsx` | DEFERRED |
| SubmitBar | Actions | Stable | `{ SubmitBar }` | `--ds-form-*`, `--ds-*`, `--ds-action-*` | sticky；status idle/dirty/submitting/success/error/conflict；secondaryActions overflow；使用 AppButton | Default, Dirty, Submitting, Success, Error, Conflict, Disabled | 按钮文本 + 状态文本 + error summary；focus 可达 | `tests/unit/components/patterns/SubmitBar.test.tsx` | DEFERRED |
| FormModalFooter | Actions | Stable | `{ FormModalFooter, type FormModalFooterProps }` | 同 SubmitBar | 继承 `SubmitBarProps`（cancel/submit/loading/submitDisabled/status/errorSummary/cancelText/secondaryActions/sticky 等） | Default, Loading, Disabled（submitDisabled）, Error（errorSummary/status） | 统一 Modal/Drawer Footer 布局（P3-06）；AppButton + error summary `role=alert` | `tests/unit/components/design-system-components.test.tsx` | DEFERRED |
| AsyncTaskFeedback | Feedback | Experimental | `{ AsyncTaskFeedback, type AsyncTaskFeedbackProps, type AsyncTaskState, type AsyncTaskFeedbackLabels }` | `--ds-status-*`（通过 Status） | state: accepted/running/success/failed；labels 必传（本地化） | accepted→pending, running, success, failed→error；`data-task-state`/`data-status` | 文字 label 必显；强制“受理(pending) ≠ 成功(success)”语义映射 | `tests/unit/components/design-system-components.test.tsx` | DEFERRED |
| Toast / Notification（`message` / `notification`） | Feedback | Stable | `{ message, notification }` | `--ds-*` | message: success/error/warning/info/loading/clear；notification: normal/success/error/warning/info/clear/remove | Default, Loading（Toast）, Success, Warning, Error | 文本内容 + 角色由 Arco 提供；统一默认时长/位置 | `tests/unit/components/design-system-components.test.tsx`（导出与调用函数校验） | DEFERRED |
| PageActions / ListHeaderActions / ListDataActions | Actions | Stable | `{ PageActions, ListHeaderActions, ListDataActions }` | `--ds-*`, `--shell-*` | 页面/列表/数据动作组合 | Default, Disabled, Permission-hidden | 权限感知；按钮文本 | — | DEFERRED |
| ImportCsvButton | Actions | Stable | `{ ImportCsvButton }` | `--ds-*` | 上传/导入 | Default, Loading, Error | 原生按钮 + 文件选择 | — | DEFERRED |
| FormField | Forms | Experimental | `{ FormField, type FormFieldProps }` | `--ds-form-*`, `--ds-text-*`, `--ds-status-error`, `--p-space-*` | required/optional；description/help/error/dependency/disabledReason/placeholder 透传；覆盖 Input/Textarea/Select/DatePicker/Checkbox/Radio/Switch/NumberInput 等 Arco 控件 | Default, Hover/Focus（子控件）, Disabled, Readonly, Loading（spinner 右侧预留 padding）, Error | label `htmlFor` 使用子控件实际 id（含子控件自有 id）；`aria-describedby` 与子控件原值合并；error 时不生成悬空 help IDREF；`aria-required`/`aria-invalid`/`aria-busy` 注入；error `role=alert`；Arco 控件集成测试 | `tests/unit/components/design-system-components.test.tsx` | DEFERRED |
| FormGrid | Forms | Experimental | `{ FormGrid, type FormGridProps }` | `--p-space-4`, `--ds-*` | columns 1/2/3；<=1280 三列降两列；<=768 单列 | Default, Responsive | 纯布局网格，不改变字段语义；配合 FormField 使用 | `tests/unit/components/patterns/forms/phase4-forms.test.tsx` | DEFERRED |
| FormChangeSummary | Forms | Experimental | `{ FormChangeSummary, type FormChangeSummaryProps, type FormChangeSummaryItem }` | `--ds-text-*`, `--ds-border-*`, `--ds-surface-subtle`, `--p-space-*` | items / empty；before/after | Default, Empty | section aria-label；before/after 文本语义；空态 `common.noData` | 同上 | DEFERRED |
| PasswordInput | Forms | Stable | `{ PasswordInput }` | `--ds-form-control-height`, `--ds-*` | visible/hidden | Default, Focus, Disabled, Visible toggle | 独立按钮 aria-label 切换显示；`check:password-toggle` 合同 | `tests/unit/components/patterns/forms/PasswordInput.test.tsx` | DEFERRED |
| FormSection | Forms | Stable | `{ FormSection }` | `--p-space-*`, `--ds-*` | title/description optional | Default | 分节结构、标题文本 | — | DEFERRED |
| SearchToolbar | Patterns | Stable | `{ SearchToolbar }` | `--ds-form-*`, `--shell-*` | keyword/inlineFilters/advancedFilters/extra | Default, Expanded filters, Active filters, Clearable | role search 区域；合同 `check:search-toolbar-contract` | — | DEFERRED |
| FilterPanel | Patterns | Stable | `{ FilterPanel }` | `--ds-*` | inline/panel | Default, Collapsed | 表单 label 语义 | — | DEFERRED |
| TimeRangeFilter | Patterns | Stable | `{ TimeRangeFilter }` | `--ds-*` | presets/custom | Default, Selected, Disabled | 选择控件文本 | — | DEFERRED |
| SystemRowActions / PermissionAction / TableBatchActionBar | Patterns | Stable | `{ SystemRowActions, PermissionAction, TableBatchActionBar }` | `--ds-*`, `--shell-*` | inline/overflow/batch | Default, Disabled, Permission-hidden | 动作文本按钮；批量操作区域 | — | DEFERRED |
| PageContainer | Layout | Stable | `{ PageContainer, type PageContainerWidth }` | `--ds-shell-page-gap`, `--ds-*` | width narrow/standard/wide/fluid/workbench（默认 fluid） | Default, Responsive 1440/1280/768/390 | 语义容器；原有 `.page-container` 兼容 | `tests/unit/components/patterns/layout/layoutPrimitives.test.tsx` | DEFERRED |
| PageHeader | Layout | Experimental | `{ PageHeader }` | `--p-font-size-page-title`, `--ds-text-*`, `--p-space-*` | headingLevel h1/h2；eyebrow/description/status/actions/meta/back | Default, Long title/actions wrap, Responsive | 语义 header + h1/h2；状态文本在标题旁 | 同上 | DEFERRED |
| StandardListPage | Layout | Experimental | `{ StandardListPage }` | `--ds-shell-*`, `--ds-table-*`, `--ds-*` | width 5 档；actions/secondaryActions/batchActions/toolbar/filters | Loading, Empty, Error, Forbidden, Default | 标题层级；toolbar `role=search` 本地化 label；状态统一 | 同上 | DEFERRED |
| DetailPage / DetailSection | Layout | Experimental | `{ DetailPage, DetailSection }` | `--p-font-size-section-title`, `--ds-border-*`, `--p-space-*` | summary/activity optional；DetailSection actions | Default, Summary, Sections, Activity, Responsive | h1/h2 层级；章节标题+分隔线；可选 aria-label | 同上 | DEFERRED |
| MasterDetailLayout | Layout | Experimental | `{ MasterDetailLayout }` | `--ds-surface-base`, `--ds-border-*`, `--ds-shell-page-split-gap` | 受控/非受控 selection；render-prop select；masterWidth | Default, No selection, Loading (master/detail), Error, Empty, Narrow swap | 区域 label 可选；Back 按钮 i18n（`common.back`）；空态 `common.noData`；窄屏返回 | 同上 + `layoutPrimitives.test.tsx` | DEFERRED |
| SplitWorkspace | Layout | Experimental | `{ SplitWorkspace }` | `--ds-split-*`, `--ds-surface-*`, `--ds-border-*`, `--ds-shell-page-split-gap` | start/main/end（两/三栏）；collapsible；labels 必传；storageKey | Default, Collapsed, Resized（Pointer/Keyboard）, Restored, Corrupt storage clamp, Stacked <=768 | Separator `role=separator` + aria-valuemin/max/now + 键盘左右（16/32）；labels 本地化由调用方传入 | 同上（含 minMainWidth/恢复/损坏值用例） | DEFERRED |
| FullscreenWorkbench | Layout | Experimental | `{ FullscreenWorkbench }` | `--ds-surface-*`, `--ds-border-*`, `--p-z-*`, `--ds-elevation-*` | fullscreen/normal；closeOnEscape；storageKey 模式恢复；labels 必传 | Open/Closed, Fullscreen toggle, Nested overlay Escape guard, History back, Focus trap/restore, Shell hidden | role=dialog aria-modal + aria-labelledby；Tab 焦点陷阱；`#root` inert/aria-hidden；Escape/返回退出；焦点恢复 | 同上（含焦点陷阱、Escape defaultPrevented、popstate、宿主上下文用例） | DEFERRED |
| PageSplitLayout | Layout | Stable | `{ PageSplitLayout }` | `--ds-shell-page-split-gap` | main + optional rail | Default, Responsive | 保留旧 API，新代码优先 SplitWorkspace | — | DEFERRED |
| AppModal | Modals | Stable | `{ AppModal, type AppModalProps }`（命令式：`{ showAppModalConfirm, showAppModalSuccess, showAppModalError }`） | `--ds-dialog-width-*`, `--ds-*`, `--p-radius-*` | size sm/md/lg/xl/detail；mobile fullscreen page (<=768)；closeConfirm 内建确认弹窗；footer 由 FormModalFooter/SubmitBar 提供 loading/disabled/errorSummary | Default, Open/Close, CloseConfirm, Loading/Disabled/Error（通过统一 Footer）, Mobile fullscreen | dialog role + focusLock 由 Arco；自有 Escape 监听（支持 `escToExit=false` 与 closeConfirm 二次确认）；`app-dialog` 类合同；命令式 actions 同步移动端宽度/类（实现核对；AppModalDrawer.test.tsx 覆盖 Modal/Drawer 响应式、Escape、closeConfirm） | `tests/unit/components/patterns/modals/AppModalDrawer.test.tsx` | DEFERRED |
| AppDrawer | Modals | Stable | `{ AppDrawer }` | `--ds-drawer-width-*` | size sm/md/lg/xl/detail；移动端全宽；closeConfirm 内建确认弹窗；footer 由 FormModalFooter/SubmitBar 提供 | Default, Open/Close, CloseConfirm, Loading/Disabled/Error（通过统一 Footer） | Drawer 语义由 Arco；自有 Escape 监听；标题/关闭按钮文本；移动端全宽 | 同上 | DEFERRED |
| SecondaryVerifyModal | Feedback | Stable | `{ SecondaryVerifyModal }` | `--ds-*` | verify flow（由 `secondaryVerifyController` 驱动） | Default, Loading, Error | 二次验证输入/按钮语义 | — | DEFERRED |
| PageLoading | Feedback | Stable | `{ PageLoading }` | `--ds-*` | — | Loading | Spin 语义 | — | DEFERRED |
| PageSkeleton | Feedback | Stable | `{ PageSkeleton }` | `--ds-*` | table/form；rows | Loading | `aria-busy`、`aria-live=polite` | — | DEFERRED |
| PageEmpty | Feedback | Stable | `{ PageEmpty }` | `--ds-text-*`, `--p-space-*` | reason initial/filtered/permission；action 插槽 | Empty（三类原因）, Action | 空态文案 + 可选恢复动作；`data-empty-reason` | `tests/unit/components/design-system-components.test.tsx` | DEFERRED |
| PageError / PageRequestError / PageNetworkError / PageServerError | Feedback | Stable | `{ PageError, PageRequestError, PageNetworkError, PageServerError }` | `--ds-status-error`, `--ds-*` | retry；错误分发（timeout/network/server/generic） | Error, Retry | 错误标题/描述/重试按钮文本；Result 语义 | — | DEFERRED |
| PageForbidden / PageNotFound | Feedback | Stable | `{ PageForbidden, PageNotFound }` | `--ds-*` | 403/404 | Error/Permission | 标题/副标题/返回首页按钮 | `layoutPrimitives.test.tsx`（forbidden 分支） | DEFERRED |
| RouteContentFallback / RouteErrorBoundary | Feedback | Stable | `{ RouteContentFallback, RouteErrorBoundary }` | `--ds-*` | route fallback/error boundary | Loading/Error | 路由级 fallback/错误边界 | — | DEFERRED |
| Governance*（RailPanel/RailSummary/ToggleButton/InsightDrawer/SummaryBar/CleanupBar/ListSummary） | Governance | Stable | 由 `./governance/GovernanceRail` 等导出 | `--ds-*`, `--shell-*` | 治理侧栏/汇总/清理模式 | Default, Open/Closed, Cleanup | 治理控件文本/按钮；Drawer 语义 | — | DEFERRED |
| SideRailPanel/Stack/Item/Note、StandardRailSummary/NotePanel | Rails | Stable | 由 `./patterns/rails/*` 导出 | `--ds-*`, `--p-space-*` | panel/stack/item/note | Default, Selected, Empty | 侧栏导航文本语义 | — | DEFERRED |
| AppModal 命令式 actions（confirm/success/error） | Feedback | Stable | `{ showAppModalConfirm, showAppModalSuccess, showAppModalError }` | `--ds-*` | confirm/success/error | Default, Loading（confirm） | 按钮文本可配置；焦点由 Modal 管理 | — | DEFERRED |
| DataGrid | Planned | **Planned（未实现）** | — | 规划 `--ds-table-*` | 规划虚拟化/服务端分页/列偏好/保存视图 | 规划 | 规划 | — | DEFERRED |
| TreeTable | Planned | **Planned（未实现）** | — | 规划 `--ds-table-*` | 规划层级表格 | 规划 | 规划 | — | DEFERRED |
| SchemaForm / Wizard | Planned | **Planned（未实现）** | — | 规划 `--ds-form-*` | 规划字段依赖/异步校验/草稿/Review | 规划 | 规划 | — | DEFERRED |

## 3. 公开出口与兼容说明（P3-08）

- 公开出口：`frontend/src/components/index.ts`（根 barrel）+ 子 barrel（`patterns/layout/index.ts`、`patterns/actions/index.ts`、`patterns/forms/index.ts`、`components/operational/index.ts`、`components/governance/index.ts` 等）。根 barrel 保持既有 `default`/命名导出路径不变。
- 新增公开导出（P2/P3）：`PageHeader`、`StandardListPage`、`DetailPage`、`DetailSection`、`MasterDetailLayout`、`SplitWorkspace`、`FullscreenWorkbench`、`IdentifierText`、`AppButton`、`FormField`、`PasswordInput`、`Status`、`AsyncTaskFeedback`、`SecondaryVerifyModal`、`message`、`notification`，以及 `PageEmptyProps`/`PageEmptyReason`、`FormModalFooterProps`、`AppButtonProps`、`FormFieldProps`、`StatusProps` 等公开类型（均从根 barrel 或对应子 barrel 导出）。
- 内部实现（如 `DesignSystemLayoutsVisualFixture`、`OperationalWorkbenchVisualFixture`、`AppModal.shared` 内部映射常量、State/Theme 内部工具）不进入根 barrel。
- 未暴露不稳定内部类型；重复导出检查：根 barrel 无同名值导出冲突；原有导出名/默认路径保持不变。

## 4. 已知缺口 / 后续归属

- `DataGrid`、`TreeTable`、`SchemaForm/Wizard` 仍为 Planned；Phase 4 已完成评估并给出 DEFERRED/不实现结论与触发条件（见 `DATA_GRID_DECISION.md`、`TREE_TABLE_EVALUATION.md`、`SCHEMA_FORM_WIZARD_EVALUATION.md`），不得当作已有能力。
- 表格列格式化 helper `formatTableCell` / `getTableColumnFormatProps` / `TABLE_FORMATTER_BOUNDARIES` 已从根 barrel 导出；受支持值类型为 `text/number/datetime/identifier`，`status`/`actions` 由 Status/行操作组件承担，不进入纯值 formatter。
- `ChartBox` 错误态、`CodeEditor/CodeDiffViewer/TaskLogViewer` 大文件虚拟化与搜索定位由 P5-05/P5-07 评估。
- `Status` 与 Ops 私有 `StatusBadge` 的收敛在 Phase 7（P7-09/P7-10）完成，禁止直接手改 Base。
- `Figma Key` 全部 `DEFERRED`；若未来恢复 Figma，按 `TASK_PLAN_REVISION.md` 另行批准回填。
