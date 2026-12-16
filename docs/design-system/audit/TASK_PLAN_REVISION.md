---

title: Pantheon Design System 1.0 任务书修订（去 Figma / 禁用 Pencil）
doc_type: Plan
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
scope: pantheon-base + pantheon-ops
supersedes: 原任务书 Phase 6（P6-01 ~ P6-06）及依赖 Figma 的验收条目
---

# Pantheon Design System 1.0 任务书修订

## 1. 变更原因（已确认约束）

- 当前无法使用 Figma。
- Pencil 不允许使用。
- 因此原 Phase 6「Pantheon Design System Figma Library」（DS-05，P6-01 ~ P6-06）整体**暂缓（DEFERRED）**，不进入当前执行顺序与验收门禁。
- 不以其他设计工具替代 Figma/Pencil；设计资产文件建设不在当前范围内，除非后续单独批准新的替代任务。

## 2. 修订后的总体交付物

| 编号 | 成果 | 归属 | 状态 |
|---|---|---|---|
| DS-01 | Pantheon Design Token Foundation | Base | 当前范围 |
| DS-02 | Pantheon Page Pattern | Base | 当前范围 |
| DS-03 | Pantheon Component Contract | Base | 当前范围（无 Figma 映射要求） |
| DS-04 | Pantheon Workbench Foundation | Base | 当前范围 |
| DS-05 | Pantheon Design System Figma Library | Figma | **DEFERRED（原 P6-01 ~ P6-06 暂缓）** |
| DS-06 | Ops UI/UX Consistency | Ops | 当前范围 |

说明：Design System 的文档化输出不缺失——Token 字典由 P1-08 提供，页面模式规范由 P2-01 提供，组件 Manifest / 状态矩阵 / 测试映射由 P3-01、P3-02、P3-09 提供，视觉证据由 Phase 0/P7/P8 提供。原 Phase 6 中“Figma Variables / Component Variants / Page Pattern 设计模板 / Figma Token 一致性检查”均随 DS-05 暂缓。

## 3. 修订后的执行顺序

原顺序：

```text
Phase 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
```

修订后顺序：

```text
Phase 0 → 1 → 2 → 3 → 4 → 5 → 7 → 8
```

- Phase 6 跳过，进入 Deferred Queue（D-01），不设阶段验收门禁，不阻塞 Phase 7/8。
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

### Phase 6 — Figma Design System（整体暂缓）

| 任务 | 原内容 | 修订状态 |
|---|---|---|
| P6-01 | 建立 Figma 文件 `Pantheon Design System 1.0` | DEFERRED |
| P6-02 | 建立 Figma Variables Collections / Modes | DEFERRED |
| P6-03 | 建立组件 Variant | DEFERRED |
| P6-04 | 建立 Page Pattern 设计模板 | DEFERRED |
| P6-05 | 建立 Figma 与代码映射 | DEFERRED |
| P6-06 | 建立 Figma Token 一致性检查 | DEFERRED |

- 暂缓原因：Figma 不可用；Pencil 禁止使用；未批准替代设计工具。
- 不创建 Pencil 文件、不使用 `.sketch` 文件替代、不人工维护两套 Token。
- 工程侧 Token 权威源仍为仓库内代码 Token（不变）。
- 恢复条件（需用户单独批准）：Figma 访问可用 + 确定自动导入/校验工具链 + 更新本修订文档。

### Phase 7 — Ops 真实业务验证（不变，提前至 Phase 5 之后）

| 任务 | 状态 |
|---|---|
| P7-01 ~ P7-10 | 活跃；前置条件：Base 发布稳定版本并经 foundation release 同步到 Ops（P8-05 顺序） |

### Phase 8 — 最终验收和发布（验收项调整）

| 任务 | 调整 |
|---|---|
| P8-01 ~ P8-05 | 活跃 |
| P8-06 | **调整**：`FINAL_ACCEPTANCE.md` 的「Figma 映射情况」记为 `DS-05 DEFERRED（Figma 不可用、Pencil 禁用）`；不得标记为完成，不计入失败项；其余验收项不变；列出恢复 Figma 后的遗留任务清单（原 P6-01 ~ P6-06） |

## 5. 依赖与阻断关系变化

| 原依赖 | 修订后 |
|---|---|
| P3-01 Figma Key → 依赖 P6-05 回填 | 解除：Figma Key 允许 `DEFERRED`，无需回填 |
| P6 Token 一致性检查 → 依赖 Token 冻结 | 解除：暂缓；Token 唯一权威源为仓库代码 Token |
| Phase 6 门禁 → Phase 7 准入 | 解除：Phase 5 通过审查后，完成 Base 稳定版本发布与 Ops 消费即可进入 Phase 7 |
| DS-05 验收 → 总体完成定义 | 修订：DS-05 作为显式暂缓项记录，不阻塞总体发布；若用户要求 DS-05 必须完成才能发布，则项目停在 Phase 5/7 之间等待 Figma 恢复 |

## 6. 需用户确认的一项范围决策

**DS-05 是否允许作为显式 DEFERRED 项随 1.0 发布？**

- 推荐：允许。理由：DS-05 是设计资产库交付，不是代码工程与 Ops 验证的前置条件；代码侧 Token / Manifest / 规范 / 视觉证据已由 DS-01~04、DS-06 覆盖。
- 若不接受：需在 Phase 7/8 前提供 Figma 访问与同步工具链，否则项目只能完成到 DS-01~04、DS-06，无法完成 D5。

## 7. 第一轮派发建议（不变）

按顺序单任务派发：

1. P0-01 Base 设计体系盘点
2. P0-02 Shell 和 Page Pattern 盘点
3. P0-03 公共组件盘点
4. P0-04 Ops 页面盘点
5. P0-05 Graph 专项核验
6. P0-06 建立视觉基线

每个任务完成后输出统一 Task Completion Report；Phase 0 完成后由独立只读审查 Agent 出具 PASS / PARTIAL / FAIL。
