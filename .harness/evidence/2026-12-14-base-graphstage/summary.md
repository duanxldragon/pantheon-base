# 2026-12-14-base-graphstage — 实施总结

## 交付内容

- 新增 `frontend/src/components/graph/`：
  - `GraphStage.tsx`：React Flow 封装，视口、选择、连线、删除边、缩放/平移/适应、只读、工具栏/图例/Inspector 插槽、空/错态、Resize 重新适配。
  - `GraphNode.tsx`：默认节点卡片（标题/副标题/编码/标签/状态/错误），业务可通过 `renderNode` 替换。
  - `layout.ts`：dagre 分层布局；未知/自依赖边跳过；空图安全。
  - `types.ts`：`GraphStageNode/Edge/Labels/Props` 等公共类型。
  - `graph-stage.css`：Token 驱动的节点/边/工具栏/小地图样式，移动端隐藏小地图并约束工具栏。
- 新增 `--graph-*` Token 家族（`frontend/src/index.css`），随主题/深浅色自动切换。
- 导出：`frontend/src/components/index.ts` 导出 `GraphStage`、`layoutGraph` 与全部图类型。
- 依赖：`@xyflow/react@13.1.0`、`@dagrejs/dagre@3.1.5`（精确版本，MIT）。
- 测试：`layout.test.ts`（分支/兄弟层/悬空边/自依赖/空图）、`GraphStage.test.tsx`（空态、错误态、非空挂载）。

## 验证命令与结果

| 命令 | 结果 |
| --- | --- |
| `npm run type-check` | 通过 |
| `npx vitest run tests/unit/components/graph` | 2 文件 / 6 用例通过 |
| `npm run test:unit` | 43 文件 / 287 用例通过（有 worker 终止超时日志，但 exit 0） |
| `npm run build` | 通过（14 个 prebuild 合同检查 + Vite 构建） |
| `npm run build:lib` | 通过（library + d.ts） |
| Chromium preview 截图 | 3 张，0 console error |

## 视觉证据

- `browser/graph-stage-light-1440.png`
- `browser/graph-stage-dark-1440.png`
- `browser/graph-stage-light-390.png`

> Console 说明：正常视口加载、明暗切换、390 视口调整均 0 error / 0 warning；仅 Playwright `fullPage` 截图期间出现 React Flow 的父容器宽高 warning（截图工具临时改变视口导致，页面随后正常渲染）。这不是产品运行错误，已在 `review.md` 记录。

预览页位于 `frontend/.tmp/graph-stage-preview/index.html`（`.tmp` 已忽略，不是产品路由）。检查了：
- 节点状态色（success/running/pending/danger）与左侧状态条。
- 选中节点边框/背景。
- 依赖边、激活边、只读模式。
- 工具栏、缩放/适应、Inspector、图例、小地图显隐。
- 浅色/深色、1440×900、390×844。

## 体积影响

- Bundlephobia 估算：`@xyflow/react` 265.5 KB min / 89.6 KB gzip；`@dagrejs/dagre` 48.7 KB min / 16.2 KB gzip。
- `build:lib` 当前 `dist/index.esm.js` 515.8 KB / 149.0 KB gzip（包含新组件与依赖；发布前应与上一版本对比记录增量）。
- 应用 `vite build` 因当前无产品路由引用 GraphStage，未把图引擎打进业务 chunk；Ops 接入后才会计入实际页面 bundle。

## 剩余 gap

1. **未做产品路由集成**：GraphStage 只在 `.tmp` 预览中渲染；真实部署模板/Ops 执行图接入属于 Ops 任务。
2. **未做独立评审**：本文件是实施总结；`review.md` 为自审，L2 独立评审待安排。
3. **未发布 Foundation**：需要维护者授权后按 `release:foundation:*` 发布，Ops 才能官方消费。
4. **未验证真实键盘拖拽连线**：单测覆盖了挂载与布局；浏览器预览覆盖视觉与基本交互，但拖拽连线的 Playwright 交互测试应在 Ops 集成时补。
5. **自由布局不持久化**：后端无坐标字段；GraphStage 只做自动布局，符合设计边界。
6. **小地图/工具栏在窄屏的取舍**：390px 下隐藏小地图，工具栏限制宽度；画布仍可缩放/平移，节点在 60% 缩放下可能部分超出视口，这是画布交互而非页面布局溢出。

## 下一步

1. 独立评审（依赖/边界/可访问性/视觉）。
2. 维护者授权 Foundation Release（建议 v0.24.0，包含 GraphStage）。
3. Ops 升级并实现部署模板拖拽画布（业务层），随后实现执行图迁移。
4. 在 Ops 真实部署场景补 Playwright 拖拽/连线/键盘/移动端验收。

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: GraphStage 已随 pantheon-base-v0.24.0 发布，pantheon-ops 通过 PR #266（f651726a）消费并在真实部署模板拖拽画布落地；v0.24.1 修复 fitView 并由 Ops PR #268（732747b6）消费移除 workaround。2026-12-19 补记独立只读收口审查（approved with documented P2 follow-up），确认 A1–A6 达成并记录非阻断 P2 后续（独立边删除入口/edgeAriaLabel/消费 chunk 体积/单测覆盖），最终验收随维护者收口指令完成。
- Independent closeout review: `.harness/evidence/2026-12-14-base-graphstage/review.md` records approved with documented P2 follow-up; the original implementer self-review remains preserved above.
- Follow-up P2 notes: standalone Base edge-delete affordance/contract clarity, unused `GraphStageLabels.edgeAriaLabel`, consumed page chunk size ledger, reduced-motion scope, and direct Base unit coverage for interaction paths are documented as non-blocking technical debt.
- Evidence: historical implementation, verification and visual artifacts remain preserved; this closeout updates task lifecycle disposition only.
