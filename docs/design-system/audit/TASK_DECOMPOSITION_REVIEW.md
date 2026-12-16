---

title: Pantheon Design System 1.0 任务分解独立审查
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
scope: pantheon-base + pantheon-ops (read-only plan review)
---

# Pantheon Design System 1.0 任务分解独立审查

## 0. 审查结论

- 审查方式：只读对照 `pantheon-base`（main `d54c0412`，v0.24.2，工作区干净）与 `pantheon-ops`（main `1af44e6e`，v0.24.2，工作区有未提交改动）的源码、文档、测试与门禁脚本。
- 代码修改：无。本文件为唯一新增文档。
- 总结论：**任务分解总体可执行，但存在若干必须修订的边界/依赖/命名冲突；修订后可从 P0-01 启动 Phase 0。**
- 范围确认：仅 `pantheon-base` 与 `pantheon-ops`；不纳入 `pantheon-base-ui` / `pantheon-ops-ui`；文档分别落 `pantheon-base/docs/design-system/` 与 `pantheon-ops/docs/design-system/`。

## 1. 已核实的基线事实

| 项目 | 事实 | 证据 |
|---|---|---|
| Base 版本/分支 | main，v0.24.2，HEAD `d54c0412`，工作区干净 | `git -C pantheon-base status/log` |
| Ops 版本/分支 | main，v0.24.2，HEAD `1af44e6e` | `pantheon-ops/VERSION`、`git log` |
| Ops 未提交改动 | `frontend/src/core/router/businessOverlayComponentRegistry.ts`、`frontend/src/modules/businessOverlay.ts`、`frontend/src/modules/business/opsinit/` | `git -C pantheon-ops status` |
| 独立 UI 仓库 | `pantheon-base-ui`（64 项未提交改动）、`pantheon-ops-ui` 均为独立 git 仓库，本次范围外 | `git status`、`git remote` |
| `frontend/src/styles/**` | **不存在**；CSS 分布在 `src/index.css`、`src/components/**`、`src/core/layout/index.css`、`src/assets/list-page.css`、`src/modules/**` | 目录枚举 |
| `index.css` 规模 | 93,694 字节，约 320 个 `--*` 变量定义 | 文件统计 |
| 现有 Token 文档 | `docs/designs/THEME_TOKENS_REFERENCE.md`、`docs/frontend/TOKEN_MIGRATION_GUIDE.md`、`DESIGN.md` §7.7/7.9 | 文档读取 |
| 现有 Token 检查 | `frontend/scripts/check-ui-contract.mjs` 已禁止 raw Arco tokens、约束 spacing/gradient 等；另有 `check-shell-visual-contract.mjs`、`check-contrast.mjs`、`check-search-toolbar-contract.mjs`、`check-important-budget.mjs` | `frontend/package.json`、脚本源码 |
| 现有视觉测试 | `tests/visual/theme-baseline.spec.ts` 仅覆盖登录页四主题（indigo/emerald/violet/slate） | 测试源码 |
| 现有公共组件 | `components/index.ts` 已导出 AppTable、ChartBox、GraphStage、CodeEditor、CodeDiffViewer、ChangeDiff、TaskLogViewer、ExecutionStepRail、FormSection、SubmitBar、FormModalFooter、AppModal、AppDrawer、PageContainer、PageSplitLayout、SearchToolbar、FilterPanel、PageEmpty/Loading/Error/Forbidden 等 | `components/index.ts` |
| `PageContainer` | 仅 `className` 包装，无宽度模式 | `patterns/layout/PageContainer.tsx` |
| `PageSplitLayout` | 已支持 main + rail，但无折叠/拖拽宽度/状态恢复 | `patterns/layout/PageSplitLayout.tsx` |
| `Status` 组件 | 未发现独立 Status 组件文件 | 组件枚举 |
| `GraphStage` | 已支持 toolbar/legend/inspector/readOnly/fitView/showMiniMap/onConnect/onNodesChange/onEdgesChange/selectedNodeId/selectedEdgeId；使用 React Flow、MiniMap、FitView、minZoom 0.35 / maxZoom 1.75 | `components/graph/types.ts`、`GraphStage.tsx` |
| Ops 侧 GraphStage | `pantheon-ops/frontend/src/components/graph/GraphStage.tsx` 与 base HEAD 文件 SHA256 一致 | 文件哈希比对 |
| Deploy DAG | `DeployGraphAdapter.tsx` 从 `../../../../components` 消费 `GraphStageNode/GraphStageEdge` 类型 | Adapter 源码 |
| ArgoCD Flow | `ArgoCDResourceFlowGraph.tsx` + 独立 CSS，自建 FlowNode/FlowEdge/CurveSpec 与布局，不依赖 GraphStage | 源码读取 |
| 历史整改证据 | `docs/ui-ux-overhaul-phase0/`（9 篇）、base `docs/harness/tasks/2026-12-14-base-graphstage.task.md`、`2026-12-15-base-graphstage-fit-view.task.md`、ops `2026-12-14-ops-deploy-template-drag-canvas.task.md`、`2026-12-15-ops-v0241-graphstage-fit.task.md`、release notes v0.24.0/1/2 | 文件存在性 |
| Ops 继承机制 | `.foundation/releases/pantheon-base-v0.20.0…v0.24.2`；`check:shared-drift`、`check:business-overlay`、`check:business-foundation` 脚本存在 | 目录与 package scripts |
| Ops foundation lock | `foundation-release.lock.json` 中 `lockedRelease` 仍写 `pantheon-base-v0.18.2`，与 `VERSION 0.24.2`、releases 目录、git log（consume v0.24.2）不一致，P0/P8-05 需核实 | 文件读取 |
| 凭据环境 | `pantheon-ops/.env.local` 存在 | 路径检查（未读取内容） |
| Figma 工具 | 当前会话未发现 Figma MCP/凭据工具；工作区仅有 Pencil MCP 与根目录 `.sketch` 文件 | 工具清单 |

## 2. 交付物落点（已确认）

| 交付物 | 落点 |
|---|---|
| `BASE_DESIGN_INVENTORY.md` | `pantheon-base/docs/design-system/audit/` |
| `PAGE_PATTERN_INVENTORY.md` | `pantheon-base/docs/design-system/audit/`（Ops 局部布局差异记入 OPS_UI_INVENTORY 并交叉引用） |
| P0-03 组件能力矩阵 | 任务书未给文件名，建议 `pantheon-base/docs/design-system/audit/COMPONENT_CAPABILITY_INVENTORY.md` |
| `OPS_UI_INVENTORY.md` | `pantheon-ops/docs/design-system/audit/` |
| `GRAPH_CAPABILITY_MATRIX.md` | `pantheon-base/docs/design-system/audit/`（Ops Adapter/ArgoCD 章节交叉引用） |
| `evidence/baseline/` | `pantheon-ops/docs/design-system/evidence/baseline/`（六个被取证页面均为 Ops 页面） |

## 3. 需修订的问题（按优先级）

### R1（阻断 Phase 1）Token 命名与存量变量冲突未定义迁移策略

- 现状：`index.css` 已有约 320 个变量，历史检查脚本引用的间距阶梯为 `--space-2xs(2px) / --space-xs(4px) / --space-sm(8px) / --space-md(12px)…`；`THEME_TOKENS_REFERENCE.md` 将这些定义为单一来源。
- 任务书 P1-02 提出 `space-1=4 / space-2=8 / space-3=12…` 的数值阶梯，并新增 `surface.* / text.* / action.*` 命名。
- 冲突：若直接并行新增，会形成两套间距/表面 Token；且现有 `check-ui-contract.mjs`、`check-shell-visual-contract.mjs` 可能依赖旧名称。
- 建议：P1-01 先产出「旧 → 新」映射与兼容期（alias 或生成层），明确保留/废弃条件；在 P1-05 前不改存量引用；P1-07 沿用并扩展现有 `check-ui-contract.mjs`，而不是另起一套扫描器。

### R2（阻断 Phase 0 验收口径）盘点范围与实际目录不一致

- `frontend/src/styles/**` 不存在；P0-01 应盘点 `src/index.css`、`src/components/**`、`src/core/layout/index.css`、`src/assets/list-page.css`、`src/modules/**` 内 CSS、`docs/designs/**`、`docs/frontend/TOKEN_MIGRATION_GUIDE.md`。
- 不得把「任务书列出的目录不存在」记为缺失能力，应记为路径修正项。

### R3（阻断 P0-05 结论准确性）历史整改任务状态需核实

- 历史证据存在，但 base 两个 GraphStage task packet 的 `status` 仍为 `Active`，而 release notes v0.24.0/1/2 已发布相关能力；ops task packet 为 `Archived`。
- P0-05 必须按 release notes + 验收记录 + 现有测试（`GraphStage.test.tsx`、`GraphStage.fit.test.tsx`、`layout.test.ts`）核实「已验收 / 未收口」，不能仅凭任务书描述判定已完成，也不能重复开发。

### R4（阻断 P0-03 交付物完整性）P0-03 无明确输出文件名

- 建议明确为 `COMPONENT_CAPABILITY_INVENTORY.md`，并纳入 Phase 0 验收清单。

### R5（影响 P0-06 可执行性）视觉基线环境与 N/A 口径

- 六个页面均在 `pantheon-ops/frontend`，需真实后端与种子数据（`pantheon-ops/.env.local` 存在，但未验证隔离栈可启动）。
- 需确认：使用哪套 smoke setup/fixtures 作为基线数据；`1440/1280/768/390 × Light/Dark = 48` 张/页面的采集方式；以及交互状态 N/A 的统一记录模板（避免用截图替代交互验证）。

### R6（阻断 Phase 3 验收）Component Manifest 的 Figma Key 与 Phase 6 顺序冲突

- P3-01 要求 Manifest 包含 Figma Key，但 Figma 文件在 P6-01/P6-05 才建立。建议 Manifest 的 Figma Key 允许 `pending`，由 P6-05 回填，并在 P3 验收中明确该项不阻断。
- **更新（2026-12-16）**：维护者决定删除原 Phase 6（Figma 需付费会员，Pencil 禁用避免 token 消耗），详见 `TASK_PLAN_REVISION.md`。Figma Key 保持可选/DEFERRED，不再回填、不阻断验收，无恢复任务。

### R7（阻断 Phase 4 验收）条件性能力与验收项冲突

- P4-03 DataGrid「仅在真实业务需求存在时开发」、P4-04 TreeTable「重复需求成立才提升」，但 P4-08 验收包含「大数据场景不进行全量 DOM 渲染」「DataGrid 边界明确」。
- 建议：无真实需求时允许记录 `N/A + 业务需求证据` 并产出边界/决策文档；若有需求（如 CMDB 大规模列表）则须先立项再实现。

### R8（需在 Phase 6 前决策）Figma 工具与一致性同步方式未落实

- 当前环境无 Figma MCP/凭据；工作区仅有 Pencil MCP 与 `.sketch` 文件。
- 任务书要求「真实创建 Figma 文件 + Variables + Variants + Token 一致性检查」，需在 Phase 6 前确认 Figma 访问方式与导入/校验工具链；不得人工维护两套 Token。
- **更新（2026-12-16）**：维护者决定删除 Phase 6（P6-01 ~ P6-06），不进入当前顺序、门禁或恢复清单；详见 `TASK_PLAN_REVISION.md`。

### R9（阻断 Phase 7/8）Ops 对 Base 的继承现状描述需对齐

- Ops 并非通过 npm 依赖消费 Base，而是 `.foundation/releases/<base-release>` + `business-overlay` + shared-drift 复制机制；`pantheon-ops/frontend/package.json` 自身 name 为 `@duanxldragon/pantheon-base-ui`，且其 `frontend/src/components/**` 与 base 共享文件同源（GraphStage 哈希一致）。
- `foundation-release.lock.json` 与当前 v0.24.2 不一致，P0 应核实真实继承基线后再定义 P8-05 发布顺序；P1-P5 的 Base 改动不能直接手改 Ops 副本，必须走 foundation release + Ops 消费。

### R10（执行约束）Ops 未提交改动与并发风险

- Ops 现有未提交文件（businessOverlay registry / opsinit）在 Phase 0 及后续任务中不得覆盖。
- Token、`AppLayout`、`GraphStage` 需单一负责人；任务书应显式列出禁止并改文件清单。

## 4. 已确认无需重复建设的能力

| 能力 | 现状 | 任务书处理建议 |
|---|---|---|
| AppTable | 分页、密度、tablePreferences、crossPageSelection 已有 | P4-01 先盘点；OPTIMIZE 而非重写 |
| AppModal / AppDrawer / FormModalFooter | 已存在并导出 | P3-06 OPTIMIZE |
| FormSection / SubmitBar | 已存在并有单测 | P4-05/06 增强字段契约 |
| ChartBox | ECharts 生命周期、主题 Token 读取、loading/empty、Resize/主题监听已有 | P5-05 复核 |
| CodeEditor / CodeDiffViewer / TaskLogViewer / ExecutionStepRail | 已存在并导出、有单测 | P5-07 优化 |
| GraphStage | 已具备画布、节点/边、FitView、MiniMap、toolbar/legend/inspector、受控选择与连线回调 | P0-05/P5-01 先盘点，禁止重做 |
| 视觉/契约门禁 | `check:ui-contract`、`check:shell-visual-contract`、`check:contrast`、`check:search-toolbar-contract`、`check:important-budget` 等已存在 | P1-07 扩展现有门禁 |
| 品牌主题 | `indigo/emerald/violet/slate` 已存在于 `core/theme/theme.ts` | P1-03 保持品牌与状态语义分离 |

## 5. 依赖与顺序检查

- 原 Phase 0 → Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6 → Phase 7 → Phase 8 主链经修订后为 Phase 0 → 1 → 2 → 3 → 4 → 5 → 7 → 8（Phase 6 已删除）；P5-04 决策先于 P7-06，P2-07 先于 P5-08，依赖方向正确。
- 需要调整/明确的顺序点：
  1. R6：P3-01 Figma Key 保持可选/DEFERRED，无 P6-05 回填任务。
  2. R8：原 Phase 6 已删除，不保留工具前置条件或恢复任务。
  3. P7 前需要有可发布的稳定 Base 版本（走仓库发布流程）；Phase 7 任务不得直接改 Ops 中从 Base 复制的共享文件。
  4. P0-06 可在 P0-01..05 盘点期间并行采集，但其环境/夹具需先确认。

## 6. 建议的最小任务书修订清单

1. P0-01 路径清单移除不存在的 `frontend/src/styles/**`，替换为实际 CSS 分布。
2. P0-03 明确输出 `COMPONENT_CAPABILITY_INVENTORY.md`。
3. 文档路径落点按第 2 节固定。
4. P1-01 增加「旧 Token 兼容映射与迁移策略」，明确 `--space-*` 新旧命名关系；禁止两套并行。
5. P3-01 Figma Key 保持可选/DEFERRED，不设 P6-05 回填任务。
6. P4-03/P4-04 增加 N/A 规则与需求证据要求。
7. 原 Phase 6 已删除，不保留 Figma 访问/同步工具前置条件。
8. P8-05 补充 Ops 真实继承机制（foundation release + business-overlay + shared-drift）与 lock 现状核实。
9. 全局补充禁止直接修改 Ops 未提交改动，以及 Token/AppLayout/GraphStage 单负责人约束。

## 7. 启动建议

- Phase 0 可立即启动 P0-01；R2/R3/R4/R5 属于 P0 执行中需采用的修正口径。
- Phase 1 启动前必须关闭 R1（Token 兼容策略）；Phase 3 前关闭 R6；Phase 4 前关闭 R7；原 Phase 6/R8 已删除；Phase 7/8 前关闭 R9。
