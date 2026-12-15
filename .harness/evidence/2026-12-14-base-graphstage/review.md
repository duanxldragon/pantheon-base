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
