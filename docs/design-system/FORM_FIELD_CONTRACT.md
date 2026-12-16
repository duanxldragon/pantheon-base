---

title: P4-05 / P4-06 Form Field Contract 与复杂表单布局
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P4-05, P4-06
---

# P4-05 / P4-06 Form Field Contract 与复杂表单布局

## 1. FormField 字段契约（P4-05）

实现：`frontend/src/components/patterns/forms/FormField.tsx`（Experimental，Phase 3 新增、Phase 4 补 `placeholder` 透传）。

| 契约字段 | 实现方式 | 行为与可访问性 |
|---|---|---|
| Label | `label` + `<label htmlFor={controlId}>` | 自动关联：优先显式 `id`（并同步覆盖子控件 id，保持 label/control 一致），否则使用子控件自有 `id`，否则 `useId()` 生成并注入 |
| Required | `required` | 必填 `*`（aria-hidden）视觉标识 + `aria-required="true"` 注入子控件 |
| Description | `description` | 控件上方描述文案，`aria-describedby` 关联 |
| Placeholder | `placeholder` | 子控件没有 placeholder 时透传注入；已有值不覆盖；仅适用于文本/选择类控件（Checkbox/Radio/Switch 不消费 placeholder） |
| Validation / Error | `error` | `aria-invalid="true"`、`role="alert"` 错误文案、控件错误边框（经 Token）；error 态不渲染 help 也不产生悬空 IDREF |
| Disabled | `disabled` + `disabledReason` | 注入子控件 disabled；容器 opacity；可见原因文案 + `aria-describedby`；统一控件禁用样式 |
| Readonly | `readOnly` | 注入子控件；保留可聚焦可复制语义（区别于 disabled） |
| Dependency | `dependency` | 可见依赖提示（如“依赖集群”），`aria-describedby` 关联 |
| Loading | `loading` | 注入 `aria-busy="true"`；右侧 spinner；为控件预留右 padding，避免遮挡输入值/图标 |
| Help Text | `helpText` | 无错误时显示并 `aria-describedby` 关联；error 时隐藏并移除引用 |
| 描述合并 | 子控件已有 `aria-describedby` | 与 FormField 自身的描述/错误/依赖 ID 合并，不覆盖 |
| 控件覆盖 | Arco Input / Input.TextArea / Select / DatePicker / InputNumber / Checkbox / Radio / Switch / InputTag / InputPassword | 高度 `--ds-form-control-height`、圆角 `--ds-form-control-radius`、错误边框 `--ds-status-error`、Dark 由 Token 自动 |

## 2. 复杂表单布局（P4-06）

| 能力 | 组件 | 说明 |
|---|---|---|
| FormSection | `frontend/src/components/patterns/feedback/FormSection.tsx`（既有） | 标题/描述 + 分节内容；保留 |
| FormField | `.../patterns/forms/FormField.tsx` | 统一字段契约，可与任意子控件组合 |
| FormGrid | `.../patterns/forms/FormGrid.tsx` | `columns: 1|2|3` 响应式网格；>1280 按列数（3 列），<=1280 三列降两列，<=768 全部单列；仅 Token 间距 |
| Sticky SubmitBar | `.../patterns/actions/SubmitBar.tsx`（既有，`sticky`） | 已支持 sticky、status（idle/dirty/submitting/success/error/conflict）、errorSummary、loading、submitDisabled、secondaryActions；使用 AppButton 统一按钮 |
| Change Summary | `.../patterns/forms/FormChangeSummary.tsx` | 提交前变更摘要：label + before/after（删除线旧值/新值），必传本地化 `beforeLabel`/`afterLabel` 提供读屏语义，`headingLevel` h2/h3/h4，空态 `role=status` + `common.noData`，语义 Token；业务 diff 数据由调用方计算 |
| 组合方式 | 原生 React 组合 | `FormSection` + `FormGrid` + `FormField` + `SubmitBar (sticky)` + `FormChangeSummary`，不引入低代码/重型表单引擎 |

## 3. 测试与验收

- `tests/unit/components/design-system-components.test.tsx`：FormField label/required/description/error/disabled/readOnly/loading/dependency/child-owned id/describedby 合并/无悬空 help/Arco 8 类控件集成。
- `tests/unit/components/patterns/forms/phase4-forms.test.tsx`：placeholder 透传、显式 id + 子 id 冲突、FormGrid 列与 1280/768 响应式 CSS 合同、FormChangeSummary 读屏 before/after 与空态/headingLevel。
- `tests/unit/components/patterns/forms/form-composition.test.tsx`：FormField + FormGrid + FormChangeSummary + SubmitBar 组合示例，覆盖依赖字段禁用/必填切换、校验 error/aria-invalid、提交拦截与恢复。
- 既有 `FormSection`/`SubmitBar`/`PasswordInput` 测试保持；未修改表单 API/权限/业务校验。
