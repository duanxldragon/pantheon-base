---

title: Pantheon Design System 1.0 任务书修订（去 Figma / 禁用 Pencil）
doc_type: Plan
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
scope: pantheon-base + pantheon-ops
supersedes: 原任务书 Phase 6（P6-01 ~ P6-06，已删除）及依赖 Figma 的验收条目
---

# Pantheon Design System 1.0 任务书修订

## 1. 变更原因（已确认约束）

- 维护者 2026-12-16 明确：Figma 需要付费会员；Pencil 不使用（避免额外 token 消耗）。
- 原 Phase 6「Pantheon Design System Figma Library」（DS-05，P6-01 ~ P6-06）整体**删除（REMOVED）**，不保留为 DEFERRED 任务，不进入执行顺序、验收门禁或恢复清单。
- 不以其他设计工具替代 Figma/Pencil；设计资产文件建设不在当前范围内。
- Design System 的文档化输出不缺失：Token 字典、Page Pattern、Component Manifest/状态矩阵与视觉证据由仓库内代码文档与 Phase 0/P7/P8 提供。

## 2. 修订后的总体交付物

| 编号 | 成果 | 归属 | 状态 |
|---|---|---|---|
| DS-01 | Pantheon Design Token Foundation | Base | 当前范围 |
| DS-02 | Pantheon Page Pattern | Base | 当前范围 |
| DS-03 | Pantheon Component Contract | Base | 当前范围（无 Figma 映射要求） |
| DS-04 | Pantheon Workbench Foundation | Base | 当前范围 |
| DS-05 | Pantheon Design System Figma Library | Figma | **REMOVED（原 P6-01 ~ P6-06 已删除）** |
| DS-06 | Ops UI/UX Consistency | Ops | 当前范围 |

说明：Design System 的文档化输出不缺失——Token 字典由 P1-08 提供，页面模式规范由 P2-01 提供，组件 Manifest / 状态矩阵 / 测试映射由 P3-01、P3-02、P3-09 提供，视觉证据由 Phase 0/P7/P8 提供。原 Phase 6 中“Figma Variables / Component Variants / Page Pattern 设计模板 / Figma Token 一致性检查”随 DS-05 一并删除，不再保留任务或恢复清单。

## 3. 修订后的执行顺序

原顺序：

```text
Phase 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
```

修订后顺序：

```text
Phase 0 → 1 → 2 → 3 → 4 → 5 → 7 → 8
```

- Phase 6 已删除（REMOVED），不设置 Deferred Queue 或恢复任务，不阻塞 Phase 7/8。
- Phase 7/8 编号保持不变，避免与既有任务引用冲突。
- 阶段门禁仍为：Phase 0、1、2、3、4、5、7、8 各由独立只读审查 Agent 验收。

## 4. 修订后的任务清单

### Phase 0 — 现状盘点和基线冻结（不变）

| 任务 | 内容 | 状态 |
|---|---|---|
| P0-01 | Base 设计体系盘点 → `pantheon-base/docs/design-system/audit/BASE_DESIGN_INVENTORY.md` | 活跃 |
| P0-02 | Shell 和 Page Pattern 盘点 → `.../PAGE_PATTERN_INVENTORY.md` | 活跃 |
| P0-03 | 组件能力盘点 → `.../COMPONENT_CAPABILITY_INVENTORY.md`（文件名按审查建议固定） | 活跃 |
| P0-04 | Ops 业务页面盘点 → `pantheon-ops/docs/design-system/audit/OPS_UI_INVENTORY.md` | 活跃 |
| P0-05 | GraphStage 现状专项核验 → `.../GRAPH_CAPABILITY_MATRIX.md` | 活跃 |
| P0-06 | 视觉基线（每页 8 张，6 页共 48 张；Light/Dark × 1440/1280/768/390）→ `pantheon-ops/docs/design-system/evidence/baseline/` | 活跃 |

### Phase 1 — Design Token 收敛（不变）

| 任务 | 状态 |
|---|---|
| P1-01 ~ P1-08 | 活跃（P1-01 仍需先输出旧 Token 兼容映射策略） |

### Phase 2 — Page Pattern 与 Application Shell（不变）

| 任务 | 状态 |
|---|---|
| P2-01 ~ P2-08 | 活跃 |

### Phase 3 — 公共组件治理（依赖调整）

| 任务 | 调整 |
|---|---|
| P3-01 | **调整**：Component Manifest 保留 `Figma Key` 字段但改为可选，当前取值统一为 `DEFERRED（无设计工具访问）`；不再要求 Phase 6 回填，不阻断 P3 验收 |
| P3-02 ~ P3-09 | 活跃，不依赖 Figma/Pencil |

### Phase 4 — DataGrid 与 Form（不变）

| 任务 | 状态 |
|---|---|
| P4-01 ~ P4-08 | 活跃（P4-03/P4-04 无真实需求时按 N/A + 业务需求证据处理） |

### Phase 5 — Graph、Visualization 和专业工作台（不变）

| 任务 | 状态 |
|---|---|
| P5-01 ~ P5-08 | 活跃（P5-04 ArgoCD 决策报告仍在 P7-06 前完成） |

### Phase 6 — Figma Design System（已删除 / REMOVED）

- 原 P6-01 ~ P6-06 任务已按维护者 2026-12-16 指令删除，不再保留任务行、Deferred Queue 或恢复清单。
- 删除原因：Figma 需要付费会员；Pencil 禁用（避免额外 token 消耗）。
- 不创建 Figma/Pencil/`.sketch` 文件，不人工维护两套 Token；仓库内代码 Token 仍为唯一权威源。

### Phase 7 — Ops 真实业务验证（不变，提前至 Phase 5 之后）

| 任务 | 状态 |
|---|---|
| P7-01 ~ P7-10 | 活跃；前置条件：Base 发布稳定版本并经 foundation release 同步到 Ops（P8-05 顺序） |

### Phase 8 — 最终验收和发布（验收项调整）

| 任务 | 调整 |
|---|---|
| P8-01 ~ P8-05 | 已完成（最终验收证据见 `FINAL_ACCEPTANCE.md`） |
| P8-06 | **调整**：`FINAL_ACCEPTANCE.md` 的「Figma 映射情况」记为 `DS-05 REMOVED（维护者 2026-12-16 删除，Figma 需付费会员、Pencil 禁用）`；不标记为完成、不计入失败项；无恢复任务清单 |

## 5. 依赖与阻断关系变化

| 原依赖 | 修订后 |
|---|---|
| P3-01 Figma Key → 依赖 P6-05 回填 | 解除：Figma Key 保持可选/DEFERRED，无需回填 |
| P6 Token 一致性检查 → 依赖 Token 冻结 | 解除：Phase 6 已删除；Token 唯一权威源为仓库代码 Token |
| Phase 6 门禁 → Phase 7 准入 | 解除：Phase 6 已删除；Phase 5 通过审查并完成 Base 发布与 Ops 消费后进入 Phase 7 |
| DS-05 验收 → 总体完成定义 | 已确认：DS-05 已删除，不纳入完成定义，不保留恢复清单 |

## 6. 已确认的范围决策（2026-12-16）

- 维护者确认删除 DS-05 / Phase 6，不再等待 Figma 或替代设计工具。
- 总体交付范围为 DS-01 ~ DS-04 + DS-06；原“是否允许 DEFERRED 随 1.0 发布”的问题已关闭。
- 不再维护 P6-01 ~ P6-06 恢复清单。

## 7. 第一轮派发建议（不变）

按顺序单任务派发：

1. P0-01 Base 设计体系盘点
2. P0-02 Shell 和 Page Pattern 盘点
3. P0-03 公共组件盘点
4. P0-04 Ops 页面盘点
5. P0-05 Graph 专项核验
6. P0-06 建立视觉基线

每个任务完成后输出统一 Task Completion Report；Phase 0 完成后由独立只读审查 Agent 出具 PASS / PARTIAL / FAIL。
