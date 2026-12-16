---

title: Pantheon Component State Matrix (Phase 3 / P3-02)
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
phase: Phase 3
---

# Pantheon Component State Matrix

## 1. 通用规则（P3-02）

1. **Focus**：所有可交互控件必须有清晰可见焦点环（`outline: 2px solid var(--ds-border-focus); outline-offset: 2px`），禁止仅靠 hover 表达交互。
2. **Disabled**：必须能解释原因或依赖；`AppButton disabledReason`、`FormField disabledReason/dependency` 通过 `aria-describedby`/可见提示说明；无说明的 Disabled 不允许。
3. **Loading**：只作用于当前动作/区域，不覆盖无关区域；按钮 loading 禁用重复提交并 `aria-busy=true`；页面级 loading 不阻断 Header/退出路径。
4. **Async 受理 ≠ 成功**：后台任务受理（accepted/queued/pending）与运行中（running）、成功（success）、失败（failed）使用不同状态反馈，不得把受理显示为成功（见 ExecutionStepRail / Status / 状态矩阵）。
5. **Error 恢复**：错误必须提供恢复方式（重试按钮/修正字段/返回），不得只显示错误文案。
6. **Empty 区分**：初始空（initial）、筛选空（filtered）、权限不可见（permission）必须区分文案与恢复动作（`PageEmpty reason`）；权限不可见优先 `PageForbidden`/不可渲染。
7. **Dark Mode**：所有颜色与状态使用 `--ds-*` 语义 Token；不出现仅 Light 可用的硬编码色。
8. **N/A**：不适用状态明确标记 N/A，不强行实现。

## 2. 状态矩阵（重要交互组件）

| 组件 | Default | Hover | Focus | Active | Disabled | Loading | Success | Warning | Error | Empty |
|---|---|---|---|---|---|---|---|---|---|---|
| AppButton | ✅ variant/size 渲染 | ✅ token 背景变化 | ✅ 2px `--ds-border-focus` outline | ✅ primary-active / border-strong | ✅ disabled 属性 + disabledReason（`aria-describedby`/sr-only） | ✅ spinner + `aria-busy` + 禁止点击 | N/A（动作由业务结果反馈） | N/A | N/A（错误反馈由页面/Toast/Footer） | N/A |
| AppModal | ✅ size sm–detail；桌面宽度约束；移动端全宽页面 | N/A（遮罩/按钮由内部按钮提供） | ✅ Arco focusLock；自有 Escape 监听（支持 `escToExit=false`）；closeConfirm 二次确认 | N/A | ✅ 确认按钮可 disabled（通过统一 Footer/AppButton）；`maskClosable=false` 默认 | ✅ Footer loading（FormModalFooter/SubmitBar/AppButton） | N/A | N/A | ✅ Footer errorSummary/status=error（通过 FormModalFooter 继承 SubmitBarProps） | N/A |
| AppDrawer | ✅ size sm–detail；移动端全宽 | N/A | ✅ Arco focusLock + 自有 Escape 监听；closeConfirm 二次确认 | N/A | ✅ 确认按钮可 disabled（通过统一 Footer/AppButton） | ✅ Footer loading | N/A | N/A | ✅ Footer errorSummary/status=error（通过 FormModalFooter） | N/A |
| FormField + Input/Textarea/Select/DatePicker/Checkbox/Radio/Switch/NumberInput | ✅ label/required/description；label 指向子控件实际 id | ✅ 子控件 token hover | ✅ 子控件 focus ring（Arco + token） | ✅ 子控件 active | ✅ `disabled`/`readOnly` 注入子控件 + opacity + disabledReason 可见说明 | ✅ `aria-busy` + 右侧 spinner，loading 态为控件预留右 padding，不遮挡输入值 | N/A（字段成功可选用 helpText） | N/A | ✅ `aria-invalid` + border error（含 InputTag/Password）+ `role=alert` 错误文案；error 态不生成悬空 help IDREF | N/A |
| Status | ✅ 7 tone/4 variant/2 size；文字 label（`--ds-text-primary`）与色点/边框/背景同时显示 | N/A | N/A | N/A | N/A | N/A（running 动点动画，reduced-motion 下全局降级） | ✅ success（点/边框/soft 背景；文字保持高对比） | ✅ warning/pending | ✅ error | N/A |
| AsyncTaskFeedback | ✅ accepted→pending / running / success / failed→error；labels 必传本地化；`data-task-state` | N/A | N/A | N/A | N/A | N/A（使用 Status 的 running tone） | ✅ 仅 success 状态使用 success tone | N/A（通过 running/pending 区分） | ✅ failed→error | N/A |
| PageEmpty | ✅ 默认空态文案 | N/A | N/A（可选 action 按钮有自身 focus） | N/A | N/A | N/A | N/A | N/A | N/A | ✅ initial / filtered / permission 三类 `data-empty-reason` + 可选 action |
| PageError / PageRequestError | ✅ 标题/描述 | N/A | ✅ 重试按钮 focus | ✅ 按钮 active | N/A | N/A | N/A | N/A | ✅ onRetry 提供恢复 | N/A |
| PageLoading / PageSkeleton | N/A | N/A | N/A | N/A | N/A | ✅ Spin / Skeleton（`aria-busy`, `aria-live=polite`） | N/A | N/A | N/A | N/A |
| Feedback Toast（message.ts） | ✅ success/error/warning/info | N/A | N/A（自动消失） | N/A | N/A | ✅ loading | ✅ success | ✅ warning | ✅ error | N/A |
| StandardListPage | ✅ Header/Toolbar/ActionBar/Table | ✅ 内部按钮/表格 | ✅ 内部控件 | ✅ 内部控件 | ✅ 业务动作 disabled | ✅ `loading` → PageLoading | N/A | N/A | ✅ `error` + onRetry（PageError）；`forbidden` → PageForbidden | ✅ `empty` → PageEmpty |
| MasterDetailLayout | ✅ 双栏/选择保持 | N/A | ✅ Back/button focus | ✅ 选中项由 master 渲染 | N/A（条目由业务控制） | ✅ loadingDetail / loadingMaster 独立 | N/A | N/A | ✅ errorDetail/errorMaster + 重试 | ✅ 未选择 emptyDetail；master 空态 emptyMaster |
| SplitWorkspace | ✅ 双/三栏 | ✅ splitter hover 高亮 | ✅ splitter Tab + 2px outline + 键盘左右调整 | ✅ 拖拽中（pointer capture） | N/A（面板不可禁用；`collapsible=false` 隐藏折叠按钮） | N/A（内容自管） | N/A | N/A | N/A（内容自管） | N/A（面板内容自管） |
| FullscreenWorkbench | ✅ portal 浮层；普通/全屏模式 | ✅ 按钮 hover token | ✅ 初始聚焦 + Tab 焦点陷阱 + 焦点返回 + 2px outline | ✅ 按钮 `aria-pressed=true` | N/A（退出必须始终可用） | ✅ 内容区自管 loading，不遮挡 Toolbar/退出 | N/A | N/A | N/A（内容区自管，保留退出） | ✅ 内容区业务空态（GraphStage empty 等） |
| ChartBox | ✅ ECharts lazy runtime + 主题 Token + ResizeObserver | N/A（画布内部交互由 option/业务处理） | N/A | N/A | N/A | ✅ `loading` → PageLoading（优先于 error/empty） | N/A | N/A | ✅ `error` / 运行时异常 → PageError；仅 `runtimeError` 或传入 `onRetry` 时提供重试；新 option 变化自动清除旧运行时错误 | ✅ `empty`/无 option → PageEmpty |
| CodeDiffViewer | ✅ unified/split、onlyChanges、脱敏、复制语义（只读 diff） | ✅ 头部控件 hover token | ✅ Radio/Switch 键盘焦点（Arco） | ✅ 头部控件 active | N/A（模式切换控件在 loading/error 时隐藏） | ✅ `loading` → PageLoading；CM host 保持挂载仅隐藏内容区，避免泄漏/恢复空白 | N/A | N/A | ✅ `error` + onRetry → PageError；retry 恢复后 CM host 仍可正常挂载 | ✅ 无差异/空 diff → noChanges 文案 |
| GraphStage | ✅ 画布/节点/边/布局 | ✅ React Flow token | ✅ 节点/边 aria label、缩放 `role=toolbar`、键盘聚焦 | ✅ 选中节点/边高亮 | ✅ readOnly 禁止拖拽/连线/删除 | N/A（懒加载由业务 Suspense fallback） | N/A | ✅ warning 节点/边状态 | ✅ error 插槽 + error/cycle 边状态 | ✅ empty 插槽 |
| AppTable | ✅ 数据/分页/密度/列偏好 | ✅ Arco 表格 hover | ✅ Arco 表格键盘/焦点 | ✅ 排序/选中 | ✅ 行选择 disabled/动作禁用 | ✅ `loading` 透传 | N/A | N/A | N/A（页面级 PageError） | ✅ `emptyText`/PageEmpty |
| IdentifierText | ✅ mono + 截断 + tooltip + copy | ✅ copy 按钮 hover | ✅ copy 按钮 focus | ✅ copy 反馈 | N/A（可 `copyable=false`） | N/A | N/A | N/A | N/A | ✅ `-` 占位且无 copy |

## 3. 状态文案与无障碍要求

- **Focus 环**：`--ds-border-focus`（品牌 action 色），2px solid + 2px offset；`AppButton`/`SplitWorkspace`/`FullscreenWorkbench`/`MasterDetailLayout` 已显式实现，其余依赖 Arco 焦点样式并走语义 token。
- **Async 任务状态反馈**：
  - 受理/排队：`pending`（Status pending / ExecutionStepRail pending）——文案明确“已受理/待执行”，不显示成功。
  - 运行：`running`（Status running 带动点；`aria` 文本可读；reduced-motion 下全局动画降级）。
  - 成功：`success`（仅真实完成时）。
  - 失败：`error/failed` + 错误摘要 + 重试/重连恢复入口（TaskLogViewer/ExecutionStepRail/Deploy 业务状态机保留在 Ops）。
- **空态**：`PageEmpty reason='initial'` 初始空（`common.noData`）、`reason='filtered'` 筛选空（`common.noDataDesc`）、`reason='permission'` 权限不可见（`common.forbidden`），并可传 `action` 恢复入口。
- **禁用说明**：`AppButton.disabledReason` 通过 sr-only + `aria-describedby` 与 title 提供原因；`FormField.disabledReason`/`dependency` 可见展示。
- **状态颜色非唯一表达**：`Status` 始终渲染文字 label；`AppButton`/`FormField` 使用文字/图标/aria 辅助；颜色 Token 仅为视觉增强。

## 4. 测试映射（P3-09）

| 覆盖维度 | 测试文件 / 证据 |
|---|---|
| 渲染/变体 | `design-system-components.test.tsx`（AppButton 4 例、FormField 4 例、Status 3 例、AsyncTaskFeedback 1 例、FormModalFooter/PageEmpty/导出/CSS 合同 4 例）、`layoutPrimitives.test.tsx` |
| 关键状态（Loading/Empty/Error/Disabled/Forbidden/CloseConfirm） | `design-system-components.test.tsx`（AppButton loading/disabled/disabledReason/fullWidth、FormField disabled/readOnly/loading/error、PageEmpty 三类原因、FormModalFooter loading/disabled/errorSummary、AsyncTaskFeedback 四态）、`AppModalDrawer.test.tsx`（closeConfirm 确认弹窗、Escape）、`layoutPrimitives.test.tsx`（StandardListPage loading/empty/error/forbidden、MasterDetail loading/error） |
| 键盘交互 / Focus | `design-system-components.test.tsx`（AppButton 原生 button focus/type 断言）、`AppModalDrawer.test.tsx`（role=dialog + Escape 关闭 + closeConfirm 二次确认）、`layoutPrimitives.test.tsx`（FullscreenWorkbench Tab 焦点陷阱/Escape/popstate；SplitWorkspace 键盘调整）；FormField label → 子控件 id 关联 |
| Dark Mode（组件级） | `design-system-components.test.tsx`：设置 `data-color-mode="dark"` + `data-pantheon-theme="emerald"` 渲染 Status 并断言输出；新增 CSS 合同测试断言 app-button/form-field/Status/feedback CSS 无硬编码色/无 rgba/无 `!important` 且仅引用 Token；Phase 1 Token Light/Dark 对比度与 8 张四品牌截图证据见 `evidence/phase1/**` |
| 错误状态 | `design-system-components.test.tsx`（FormField error/aria-invalid/role=alert、PageEmpty permission/filtered/initial、FormModalFooter errorSummary）、`layoutPrimitives.test.tsx`（StandardListPage/MasterDetail error） |
| 响应式 | `AppModalDrawer.test.tsx`（mobile modal 100vw + fullscreen class / desktop 宽度约束 / drawer min(100vw)）；`design-system-components.test.tsx`（AppButton fullWidth class、Status 长 label 截断结构）；Phase 2 四档响应式证据 `evidence/phase2/responsive/**` 32 张截图（新增 inline 控件本身无独立断点，随容器响应） |
| 既有重点组件 | `GraphStage.test.tsx`、`GraphStage.fit.test.tsx`、`layout.test.ts`、`ChartBox.test.tsx`、`CodeEditor.test.tsx`、`CodeDiffViewer.test.tsx`、`TaskLogViewer.test.tsx`、`SubmitBar.test.tsx`、`PasswordInput.test.tsx`、`SensitiveText.test.tsx`（Phase 3 本次仅定向重跑 `SubmitBar.test.tsx` 等受影响用例，未重跑全量既有测试集） |
