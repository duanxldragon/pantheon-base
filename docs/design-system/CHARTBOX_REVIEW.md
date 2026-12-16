---

title: P5-05 ChartBox 能力复核
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P5-05
---

# P5-05 ChartBox 能力复核

## 1. 能力核查（保留 ChartBox，不重写）

| 能力 | 现状 | 结论 |
|---|---|---|
| Lazy Loading | `loadEChartsRuntime()` 动态 import `echartsRuntime`，组件首次渲染不阻塞包体 | EXISTING |
| Light / Dark / 品牌 | `readChartThemeTokens()` 读取 `--ds-text-*`/`--ds-border-*`/`--ds-surface-base`/`--ds-action-primary`/`--ds-status-*`；MutationObserver 监听 `data-color-mode`/`data-pantheon-theme` | EXISTING（Phase 1 已迁移 canonical Token） |
| ResizeObserver | 挂载后监听容器 resize → `instance.resize()`；卸载 disconnect | EXISTING |
| Loading | `loading` → PageLoading overlay，图表 canvas 不挂载 | EXISTING |
| Empty | `empty` 或 `option` 缺失 → PageEmpty（可定制 emptyDescription） | EXISTING |
| Error | 原实现 catch 静默；**P5-05 新增** `error?: boolean | ReactNode`、`onRetry?: () => void`，运行时加载/初始化异常转为可见错误态 + 重试按钮（不静默空白） | OPTIMIZED（新增） |
| 生命周期 | 初始化/销毁/option 更新（notMerge）/主题变化重算；卸载 dispose | EXISTING |
| 点击事件 | `onNodeClick`（echarts click 回调透传） | EXISTING |
| 图例 | `legend` 由 ECharts option 配置；主题自动注入 legend 文字色；Ops 使用 `legend: { type: 'scroll' }` | EXISTING（业务 option 层） |
| 时间范围 | 由业务页 `TimeRangeFilter` + 查询参数控制（Ops MonitoringCenter/LogExplorer） | EXISTING（业务组合，不硬塞进 ChartBox） |
| 刷新 | 由业务页按钮/数据重新请求驱动（Ops）；ChartBox 仅响应 option 更新 | EXISTING（业务组合） |
| 缩放 | ECharts option 可配置 dataZoom；ChartBox 透传 option | EXISTING（可选 option） |

## 2. 改动

- `ChartBox.tsx`：新增 `error` / `onRetry` 与内部 `runtimeError` 状态；错误态使用 `PageError` 并支持重试（重试清除 runtimeError 并调用 onRetry）；loading/error/empty 互斥展示；`hasChartData` 排除错误态避免 canvas 挂载；保持 aria figure/summary 与原有 API 兼容。
- 测试：`ChartBox.test.tsx` 新增 error 态与 onRetry 断言（当前共 4 用例：loading、empty、error、accessible figure）。
- 未引入新图表库/未改变 option 透传、主题读取、点击与生命周期逻辑。

## 3. 结论

ChartBox 能力保持稳定且补齐错误恢复；不新增第二个图表容器；任务型图表封装由 P5-06 评估决定（本阶段不新增类型化图表组件）。
