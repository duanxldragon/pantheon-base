---

title: P4-01 AppTable 现状复核
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P4-01
---

# P4-01 AppTable 现状复核

## 1. 复核范围

- 文件：`frontend/src/components/data-display/AppTable.tsx`、`tablePreferences.ts`、`components/table/crossPageSelection.ts`、`standardPagination.ts`、`components/patterns/table/TableBatchActionBar.tsx`、`tableColumnPriority.ts`、`tableColumnWidth.ts`、`tableAction.ts`。
- 测试：`tests/unit/components/data-display/tablePreferences.test.ts`。
- 使用面：P0-04 统计 Ops 业务模块 `AppTable` 38 个文件引用；Base 侧 29 个源文件（含低代码模板生成）。

## 2. 能力清单

| 能力 | 现状 | 证据 |
|---|---|---|
| 列显示 / 列显隐 | ✅ `columnKey`/`hideable`/`defaultVisible`，本地偏好 `pantheon:app-table:view:<viewKey>`；列表视图设置内联在工具栏 | `AppTable.tsx`, `tablePreferences.ts` |
| 列顺序 / 行排序 | ✅ 列偏好保存列 `order`（列顺序）；表头行排序通过 Arco `TableProps` 透传（受控/非受控由调用方决定） | `AppTable.tsx`, `tablePreferences.ts` |
| 列宽 | ✅ 偏好保存 `width`；数字/字符串宽度；`needsHorizontalScroll` 自动处理 `scroll` | `AppTable.tsx`, `tablePreferences.ts` |
| 密度 | ✅ `compact / standard / comfortable`（偏好持久化；`.app-table-shell--density-*` 组件级 cell padding 6/10/12px） | `AppTable.tsx`, `index.css` |
| 分页 | ✅ `buildStandardPagination`、边界页增强（首/末/上/下页）、分页位置规范化；跨页选择辅助 | `standardPagination.ts`, `crossPageSelection.ts` |
| 固定列 | ✅ 透传 Arco `fixed`；<=768px 自动取消固定避免遮挡 | `AppTable.tsx` |
| 跨页选择 | ✅ `mergeCrossPageSelection`、`buildCrossPageRowSelection`、`getVisibleSelectedRowKeys` 等 helper | `crossPageSelection.ts` |
| 响应式列隐藏 | ✅ 列类 `app-table__col--hide-lg`（<=1440）、`--hide-md`（<=1280）；<=768 取消固定列横向滚动 | `AppTable.tsx` |
| Empty | ✅ `emptyText` 默认 `PageEmpty`（PageEmpty 现支持 reason/action） | `AppTable.tsx`, `PageEmpty.tsx` |
| Loading | ✅ Arco `loading` 透传（局部 loading） | `AppTable.tsx` |
| Error | ⚠️ 无内建 Error 行/区域；由页面级 `PageError`/`PageRequestError` 处理（P4-02 约定保持） | P0-03 |
| 服务端分页/过滤/排序 | ✅ 通过受控 `pagination`/`onChange`（`paginate/sort/filter` action）由调用方处理；组件不自动全量拉取数据 | `AppTable.tsx` `TableChangeHandler` |
| 虚拟滚动 | ❌ 未实现（未引入虚拟列表库）；当前不承诺大数据集全量渲染 | 代码检索 |
| 保存视图 | ⚠️ 仅单 `viewKey` 本地列/宽度/排序/密度偏好；无命名多视图/跨设备共享 | `tablePreferences.ts` |
| 字段格式化器 | ⚠️ P4-01 基线时无统一契约；P4-08 已新增 `components/table/columnFormatters.ts` helper（`formatTableCell`/`getTableColumnFormatProps`，覆盖 text/number/datetime/identifier；status/actions 通过 Status/行操作组件渲染）；既有页面列仍待 P7 迁移 | `columnFormatters.ts` |

## 3. 结论与回归保护

1. AppTable 现有能力稳定、测试（tablePreferences）通过；P4 不重写 AppTable、不迁移已有列配置。
2. P4 不新增公共 DataGrid/TreeTable 实现（无大规模真实需求证据，见 `DATA_GRID_DECISION.md` / `TREE_TABLE_EVALUATION.md`）；AppTable 边界保持为普通业务列表。AppTable 已加入 DEV 大数组 / `pagination={false}` 大数组告警护栏（>5000 行或禁用分页 >500 行），不改变正常渲染行为。
3. 若后续数据量达到阈值（见决策文档），先约定服务端分页/过滤/排序 + 虚拟化的 DataGrid 方案，禁止以“全量加载 + 前端渲染”替代。
