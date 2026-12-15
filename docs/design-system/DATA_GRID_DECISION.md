---

title: P4-02 / P4-03 DataGrid 边界与能力评估决策
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P4-02, P4-03
---

# P4-02 / P4-03 AppTable / DataGrid 边界与能力评估

## 1. 能力分层（P4-02）

```text
DataDisplay
├── AppTable      普通业务列表（现有，Stable；继续使用）
├── DataGrid      大数据资源列表（Planned / DEFERRED，未实现）
├── TreeTable     层级资源列表（Planned / 经评估沿用 Arco Table treeData，不新增公共封装）
└── MasterDetail  主从资源浏览（P2-05 MasterDetailLayout，已实现 Experimental）
```

- **AppTable 负责**：普通分页业务列表、列偏好（显隐/顺序/宽度/密度）、响应式列、跨页选择、批量操作栏、空/加载态。
- **DataGrid 仅在真实业务需求成立时开发**：当前证据（P0-04 / 本轮复核）：Ops 业务表现有数据规模为 CMDB 主机 1、部署模板 8、部署任务 24、K8s Pod 查询 API 上限 100；未发现 10 万级资源列表需求或全量 DOM 渲染阻塞证据。因此**本阶段不实现 DataGrid 公共组件**，在 Manifest 标记 Planned；禁止虚构导出。
- **不可越过的规则**：10 万级数据禁止全部加载到前端一次性渲染；必须采用服务端分页、服务端过滤、服务端排序与必要时的虚拟化组合；**虚拟滚动不等于服务端数据能力**，两者不能互相替代。

## 2. DataGrid 能力设计评估（P4-03）

| 候选能力 | 评估结论 | 若未来实现的契约要求 |
|---|---|---|
| Virtual Rows | 延后（当前无验证场景） | 只虚拟 DOM 行窗口；数据仍按页从服务端获取；与真实行高/可变高度兼容性需验证 |
| Server Pagination | 必需（未来 DataGrid 前置） | 受控 `pagination`（current/pageSize/total）+ `onChange`；禁止 `pagination={false}` 加载全量 |
| Server Sorting | 必需 | 列 sorter 仅发请求参数，不在前端对全量数据排序 |
| Server Filtering | 必需 | 筛选参数序列化到查询接口；返回 total 与当前页数据 |
| Column Visibility | 可复用 AppTable 偏好模型 | 与 `tablePreferences` 兼容或提升为共享契约 |
| Column Order | 可复用/需支持拖拽或菜单 | 偏好持久化 + 重置 |
| Column Width | 可复用 | 受控宽度 + 横向滚动策略 |
| Saved Views | 未来需求 | 命名视图/共享视图需后端存储；本阶段只记录为能力缺口，不实现 |
| Column Formatter | P4-08 已提供 helper（text/number/datetime/identifier） | 纯值 formatter 仅覆盖 text/number/datetime/identifier（数字右对齐 + tabular-nums，ID mono/id）；status 通过 Status 组件渲染、actions 通过行操作组件渲染（`TABLE_FORMATTER_BOUNDARIES` 明确边界）；DataGrid 未来与 AppTable 共享该 helper |
| Selection | AppTable 已有跨页选择 helper | 仅选择可见/已加载行或跨页 key 集合需明确策略 |
| Bulk Actions | AppTable 已有 `TableBatchActionBar` | 与选择集、权限、禁用原因统一 |

## 3. 结论

- **决策**：DataGrid = **DEFERRED / Planned（未实现）**；AppTable 保持普通业务列表唯一实现；不引入前端全量渲染的大表方案。
- **触发条件**（满足任一后再立独立任务评审）：真实页面数据量 >= 10,000 行且服务端分页已存在但仍存在渲染/滚动性能问题；或 >= 2 个业务页面提出相同大数据表格需求；或产品明确要求虚拟表格 + 保存视图。
- **当前执行**：AppTable 继续通过服务端受控 pagination/onChange 处理数据；Ops 页面不得新增重复业务表格封装（P7-09 复核）。
