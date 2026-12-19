# 2026-12-15-base-graphstage-fit-view — 实施总结

## 修复内容

- `frontend/src/components/graph/GraphStage.tsx`
  - `FIT_VIEW_OPTIONS.padding` 从数值 `0.2` 改为百分比字符串 `'5%'`：`@xyflow/react@13.1.0` 的 `parsePadding` 对 number 使用 `Math.floor` 作为像素值，`0.2` 实际变成 `0px`，导致 fit 后节点贴边、最外层 source/target handle 被裁切。
  - 增加 `layoutSignature`（节点 id + x/y 位置）；布局位置变化（含 dagre 连线/删线后的重新分层）触发自动 fit，节点 data/标题变化不触发 fit，保留用户当前 pan/zoom；`fitView=false` 行为保持不变。
  - 保持 ResizeObserver 清理、空/错误态、只读、拖拽、选择、连线和既有公开类型/导出不变。
- 新增 `frontend/tests/unit/components/graph/GraphStage.fit.test.tsx`：验证 `'5%'` padding、位置变化重新 fit、仅 data 变化不 fit、`fitView=false` 不自动 fit。
- 发布准备：`VERSION` 升至 `0.24.1`；`CHANGELOG.md`、`docs/release-notes/README.md`、`docs/release-notes/RELEASE_NOTES_v0.24.1.md` 与任务 release notes/upgrade notes/consumer impact 已准备，供 Foundation Release Cut workflow 使用。
- 未修改 Ops 源码、未新增依赖、未修改后端/API/数据库/权限/菜单/i18n/审计契约。

## 验证结果

- `npm run type-check`：通过。
- `npm run lint`：通过。
- `npx vitest run tests/unit/components/graph`：3 文件 / 9 用例通过（含新增 3 个 fit 用例）。
- `VITEST_MAX_WORKERS=4 npm run test:unit`：44 文件 / 290 用例通过。
- `npm run build`：通过（prebuild 合约 + Vite）。
- `npm run build:lib`：通过（library + d.ts）。
- `npm run test:foundation-release`：126 通过 / 3 Windows skip / 0 失败。
- `npm run check:harness-runtime-evidence`：254 文件 0 error（2 个 legacy 豁免）。
- `check-method-consumption` 报告 `sourceCommit` 不匹配：为仓库既有 pin 与 sibling pantheon-harness HEAD 差异，本任务未改动 receipt/pin。

## 发布与消费状态

- 本分支准备 `pantheon-base-v0.24.1` patch release（release line `release/0.24`）；合入 main 并通过 Required checks + Release Gate Summary 后，按 Foundation Release Cut workflow 创建 tag/发布 4 个资产。
- Ops 仓（PR #267 / 后续消费）将升级到 v0.24.1：更新 foundation lock、clean rebuild、移除 GraphStage 边集合重挂载 fit workaround，并恢复拖拽/删边 Playwright 无需缩小画布即可连接，刷新视觉证据。
- 既有 GraphStage 预览页视觉证据仍适用于组件主体；fitView 的实际 product route 证据在 Ops 消费阶段补齐。

## 剩余 gap

1. Foundation patch release `pantheon-base-v0.24.1` 发布与 Ops 消费尚未执行（依赖本 PR 合入与 Release Gate）。
2. `check-method-consumption` 的 sourceCommit 差异为既有方法 pin 问题，未在本次补丁范围内更新。

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: GraphStage fitView 百分比 padding 与布局变化自动适配已通过独立评审（approved with documented P2 follow-up）、单测与渲染证据，随 pantheon-base-v0.24.1 发布，pantheon-ops 通过 PR #268（732747b6）消费并移除临时 workaround；最终验收随 2026-12-19 维护者收口指令完成。
- Evidence: historical implementation, verification and review artifacts above remain preserved; this closeout updates task lifecycle disposition only.
