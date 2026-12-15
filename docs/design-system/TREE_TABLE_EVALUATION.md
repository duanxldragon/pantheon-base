---

title: P4-04 TreeTable 评估
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P4-04
---

# P4-04 TreeTable 评估

## 1. 使用场景核查

任务书候选场景：组织树（`/system/org/dept`）、资源树（资源分组/服务目录）、层级服务、菜单管理（`/system/iam/menu`）。

现有实现事实（以仓库源码核对为准）：

- Base 部门/菜单页面（`MenuList.tsx` / `DeptList.tsx`）实际使用 `AppTable` + `TreeSelect` / 自定义组织树（`DeptOrgTab`），未使用 `PageSplitLayout`/`SideRail`；仓库当前没有独立公共 TreeTable。
- Arco Design 已安装 `@arco-design/web-react@2.66.19`，其 `Table` 通过 `childrenColumnName` / `indentSize` / `expandProps` 等支持树形数据（**不存在 `treeProps` 属性**；`treeProps` 属于 TreeSelect），`Tree` 组件支持选择/勾选/懒加载；现有需求规模较小（菜单树/部门树层级浅、节点数有限）。

## 2. 评估结论

| 维度 | 结论 |
|---|---|
| 是否能用现有 Arco Table + Tree 满足 | ✅ 是。Arco Table 的 `children`/`childrenColumnName`/`indentSize`/`expandProps` 与 Tree 组件覆盖展开、勾选、懒加载、受控选择；无需新增依赖 |
| 是否存在重复需求且需要公共封装 | ⚠️ 当前仅分散少量页面，未形成 >= 2 个业务场景对同一 API/交互的稳定需求；强化封装收益不足 |
| 虚拟化/大数据 | 无真实证据；如未来树节点 > 10k，再按 DataGrid 规则评估服务端懒加载 + 虚拟化 |
| P4 处理 | **不新增公共 TreeTable 组件**；Manifest 标记 Planned；页面继续使用 Arco Table treeData / Tree + FormField/Status 等公共原语；P7-09 检查若出现重复封装再评审提升 |

## 3. 提升为公共组件的准入条件（后续）

1. 至少 2 个不同业务域出现相同的层级资源展示/选择/排序/懒加载需求；
2. 现有 Arco Table treeData 需重复编写超过一次以上的相同列定义/展开/权限/空态逻辑；
3. 明确服务端懒加载协议与错误/空态/选择契约。
