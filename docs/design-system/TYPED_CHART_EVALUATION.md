---

title: P5-06 类型化图表评估
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P5-06
---

# P5-06 类型化图表评估

## 1. 候选与真实业务场景

评估候选：`TimeSeriesChart`、`CategoryChart`、`DistributionChart`、`Heatmap`、`Histogram`。以 Ops 真实指标场景为准：

| 场景 | 现有实现（Ops） | 所需图表 | 复用/新建判断 |
|---|---|---|---|
| 可观测监控指标（Prometheus/VM range 指标，含主机目标；当前仓库未发现 JVM/Druid 专用指标实现，待 P7 真实数据验证） | `MonitoringCenter.tsx`：`buildMetricsChartOption` 生成折线/面积趋势 option → Base `ChartBox`；`TimeRangeFilter` 控制时间范围；结果表格 AppTable | 时间序列折线/面积（多 series，legend scroll） | 已有 ChartBox + 业务 option builder；可共享一个纯函数 `timeSeriesOption`，但当前仅 1 个调用点，未达抽象门槛 |
| 日志量直方图（LogExplorer） | `LogExplorer.tsx`：直方图 option（bar/line）→ `ChartBox` | 直方图/分布 | 仅 1 个调用点；与监控指标共享 ChartBox/主题/空错误态 |
| K8s 资源血缘/同步状态（K8sSyncCenter） | `K8sSyncCenter.tsx`：ECharts graph option → `ChartBox`（带 `onNodeClick`） | 拓扑/关系图（ECharts graph） | ChartBox 可承载 graph option；无需新封装 |
| 告警中心（AlertCenter） | 列表/状态面板（引用 Table 类型/面板组件，无直接 ChartBox 使用），无复杂图表 | 时间段/状态汇总（可选） | 暂无强需求 |
| 主机/资源占比 | 当前主机/资源数据为空；仅有 KPI 卡片 | 类别/分布（可选） | 无真实数据与交互需求证据 |

## 2. 决策

- **不新增** `TimeSeriesChart` / `CategoryChart` / `DistributionChart` / `Heatmap` / `Histogram` 公共组件（避免仅为增加组件数量造封装）。
- 继续使用 **ChartBox + 业务/共享纯函数 option builder**；当出现 >=2 个业务域重复编写同类型 option（含统一时间轴、tooltip、legend、空/错/加载、下钻点击）时，再以纯函数/类型化 helper 形式沉淀，并保持 ChartBox 作为唯一渲染容器。
- Heatmap 当前无真实业务场景，不实现。
- 结论：所有候选类型 **DEFERRED**；ChartBox 保留 Stable。

## 3. 后续准入条件

1. 至少 2 个业务页面重复出现相同的图表 option 构造与交互（如时间序列 + 图例切换 + 下钻）；
2. 已有真实数据/测试可验证主题、空/错/加载、点击与性能；
3. 先沉淀类型/option builder（可测试、无副作用），不重复实现容器。
