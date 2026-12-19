# 2026-12-14-base-graphstage — 自审记录

> 状态：实施者自审（findings-first）。独立 L2 评审尚未进行，不能据此关闭任务。

## Findings

### P0

- 无。

### P1

1. **未接入真实业务页面**
   - 现状：GraphStage 只在 `.tmp/graph-stage-preview/index.html` 渲染。
   - 影响：无法证明部署模板的 stepCode 依赖、条件、运行时状态在真实数据下正确。
   - 处理：Ops 任务 `2026-12-14-ops-deploy-template-drag-canvas` 接入后补真实 Playwright。

2. **未做独立评审**
   - 现状：依赖/边界/可访问性由实施者自审。
   - 影响：L2 共享依赖风险未经过第二视角。
   - 处理：发布前安排独立 Reviewer 检查 bundle、Base/Ops 边界、键盘路径。

3. **实际页面 bundle 增量未测**
   - 现状：应用构建未引用 GraphStage，因此 tree-shaken；library 构建包含依赖。
   - 影响：Ops 页面接入后可能增加约 100 KB gzip（React Flow + dagre），需实测。
   - 处理：Ops 接入后用页面级 bundle 对比；若不可接受，评估 `layout="none"` 或按需加载 GraphStage。

4. **拖拽连线未做浏览器级自动化**
   - 现状：单测覆盖挂载与布局；预览验证视觉与基本交互。
   - 影响：pointer/handle 连接在真实浏览器中的命中、触摸、键盘替代路径未回归。
   - 处理：Ops 接入时补 Playwright：拖拽 source→target、删除边、只读禁止连接、键盘 Inspector 等价路径。

### P2

1. 390px 下画布以 60% 最小缩放显示，节点可能部分超出视口；这是画布可平移行为，不是页面横向溢出。若产品要求“首屏看全”，应把 `FIT_VIEW_OPTIONS.minZoom` 降到 0.42 或按路由配置。
2. React Flow attribution 保留在右下角；若产品要求隐藏，需确认许可证/Pro 政策。
3. `GraphStage` 的默认节点高度按 96px 估算；业务自定义节点更高时布局可能重叠，需在 Ops 传入 `layoutOptions.nodeHeight`。
4. `onNodesChange` 只在拖拽结束时上报，且位置不持久化；这是有意的边界，但 Ops 不应把它当保存布局的 API。
5. Playwright `fullPage` 截图会临时改变视口，触发 React Flow “parent container needs width/height” warning；正常视口加载/明暗切换/390 调整均无 warning。若 CI 以 console warning 为门禁，应改为视口截图或忽略该工具副作用。
6. 初次挂载时用 `ready` 门槛等待容器有尺寸后再渲染 React Flow，避免在隐藏/零尺寸容器中初始化；但图在隐藏 tab 中首次显示时仍可能需要一次 `fitView`，Ops 接入时应在 tab 激活后触发。

## 边界检查

- Base 未 import `modules/business/*`；无 `deploy/k8s/argocd/alert` 业务词。
- 文案全部通过 `labels` 注入；默认节点只渲染业务传入的 `ReactNode`。
- Token 只新增 `--graph-*`，未改既有 Token 语义；深浅色跟随 `data-color-mode`。
- 未修改 Ops 源码、锁文件、迁移、权限、i18n 菜单契约。

## 验证复核

- `npm run type-check`：通过。
- `npx vitest run tests/unit/components/graph`：6/6 通过。
- `npm run build`：14 个 prebuild + Vite 通过。
- `npm run build:lib`：通过。
- Chromium：浅色/深色/390，0 console error。

## 结论

实现质量达到“可进入 Ops 集成验证”的水平；**未达到发布/结单条件**。必须先完成独立评审、Foundation Release 授权与 Ops 真实场景验收。

## Independent Closeout Review (2026-12-19)

Independent read-only reviewer subagent (`ses_d72a6a395ffeRuHSyNFoO16FI1`) re-reviewed task `2026-12-14-base-graphstage` for historical closeout against shipped `pantheon-base-v0.24.0`, the later `2026-12-15-base-graphstage-fit-view` independent review, Ops GraphStage consumption evidence, and v0.24.1 consumption. No P0/P1 defect remains. One P2 bookkeeping closure item is resolved by this closeout; remaining P2 items are documented non-blocking follow-ups.

### Closeout Findings

- P2 resolved by closeout: historical manifest/task packet/review/TASK_INDEX `in-progress` or self-review-only state updated to completed lifecycle with v0.24.0/v0.24.1 and Ops consumption linkage.
- P2 documented follow-up: standalone GraphStage edge deletion is not user-reachable (`deleteKeyCode={null}` and no built-in delete affordance); Ops supplies toolbar/keyboard deletion and calls the removal path directly. Clarify the public contract or add a reachable path in a future Base change.
- P2 documented follow-up: `GraphStageLabels.edgeAriaLabel` is declared but unused; either implement edge accessible naming or remove the unused label field in a future Base change.
- P2 documented follow-up: actual consumed application chunk size is not recorded beyond library build and Bundlephobia estimates.
- P2 documented follow-up: reduced-motion CSS only disables node transition; React Flow internal animations remain library-controlled; Base unit coverage for some interaction branches relies on Ops Playwright integration coverage.

### Acceptance Criteria Confirmed

- A1 met: light/dark nodes, edges, status, toolbar and inspector render with theme-derived `--graph-*` tokens.
- A2 met with documented P2 caveat: selection, connect, zoom/pan/fit and read-only paths implemented; edge deletion is supplied by Ops toolbar/keyboard in current consumption.
- A3 met: dagre layered layout tests cover branched graphs, siblings, dangling/self edges, and empty graphs; fit tests cover layered re-layout.
- A4 met: keyboard focus-visible, injectable empty/error slots, labels injected without business i18n keys.
- A5 met: historical commands record type-check, unit, build and build:lib; later fit-view patch records updated verification.
- A6 met: official `pantheon-base-v0.24.0` assets consumed by Ops PR #266; v0.24.1 fitView patch consumed by Ops PR #268.

## Machine Readable

```json
{
  "taskId": "2026-12-14-base-graphstage",
  "reviewer": "independent read-only reviewer subagent (ses_d72a6a395ffeRuHSyNFoO16FI1)",
  "reviewedAt": "2026-12-19",
  "verdict": "approved with documented P2 follow-up",
  "decision": "approved with documented P2 follow-up",
  "scope": "Independent read-only historical closeout review of Base GraphStage (React Flow 13.1.0 + dagre 3.1.5) foundation, v0.24.0 release, Ops consumption, v0.24.1 fitView patch consumed by Ops, and later independent fit-view review.",
  "findings": [
    {
      "severity": "P2",
      "status": "resolved",
      "blocking": false,
      "summary": "Historical in-progress/self-review-only task state was updated by this closeout with v0.24.0/v0.24.1 and Ops consumption linkage."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "Standalone GraphStage edge deletion is not user-reachable because deleteKeyCode is null and no built-in delete affordance exists; Ops supplies toolbar/keyboard deletion."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "GraphStageLabels.edgeAriaLabel is declared but unused; edge accessible naming is not implemented."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "Actual consumed application chunk size delta is not quantitatively recorded beyond library build and Bundlephobia estimates."
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "blocking": false,
      "summary": "Reduced-motion CSS only disables node transition and Base unit tests do not directly cover every interaction branch; Ops Playwright supplies integration coverage."
    }
  ],
  "acceptanceCriteria": {
    "A1": "met",
    "A2": "met-with-documented-p2-caveat",
    "A3": "met",
    "A4": "met",
    "A5": "met",
    "A6": "met"
  },
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-14-base-graphstage/manifest.json",
    "evidence": ".harness/evidence/2026-12-14-base-graphstage/commands.json",
    "reviewFile": ".harness/evidence/2026-12-14-base-graphstage/review.md",
    "changeRef": "none",
    "planRefs": [
      "docs/designs/FRONTEND_COMPONENT_PLAN.md",
      "docs/designs/FOUNDATION_RELEASE_MODEL.md"
    ]
  }
}
```
