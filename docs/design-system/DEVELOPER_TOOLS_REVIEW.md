---

title: P5-07 Developer Tools 能力复核与优化评估
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P5-07
---

# P5-07 Developer Tools 能力复核与优化

## 1. 组件能力矩阵

| 组件 | 大文件/性能 | 搜索/定位 | 上下文保持 | 敏感信息 | Copy/Download | Loading/Error | 结论 |
|---|---|---|---|---|---|---|---|
| CodeEditor | CodeMirror 6 编辑区，按需语言扩展；大文件性能依赖 CodeMirror viewport，本阶段未新增虚拟化逻辑 | 未有内建搜索面板（CodeMirror 默认快捷键/Ctrl-F 浏览器行为需评估） | 只读/编辑 Compartment 切换不销毁组件；onChange 由业务持有 | 业务配合 SecretTextArea/SensitiveText | 复制按钮 + 反馈（showCopy） | 无内建 loading/error（业务容器处理） | EXISTING；大文件/搜索定位列 P5 后续评估（无真实大文件基准） |
| CodeDiffViewer | CodeMirror MergeView + 行级 diff（`computeLineDiff`）；fallback 逐行渲染 `rows.map`（超大 diff 未虚拟化） | 无搜索定位；仅 `onlyChanges` 过滤 | 模式切换/onlyChanges 保持原/新文本；隐藏 CM 时 fallback 保留 | 默认 `maskSensitive` 按 `DEFAULT_SENSITIVE_KEY_PATTERN` 脱敏 JSON/YAML | 无内建 Copy/Download | **P5-07 新增** `loading`/`error`/`onRetry`：loading→PageLoading、error→PageError+重试；原 CM 初始化异常 fallback | OPTIMIZED（新增 loading/error；大 diff 虚拟化/搜索待真实需求） |
| ChangeDiff | 行级变更展示（60 行，轻量）；sensitive 标记 | N/A | 受控数据 | `sensitive` 标记 + 脱敏提示 | 无 | 无（业务容器处理） | EXISTING |
| TaskLogViewer | 合并/过滤/冻结缓冲；行列表 `map` 渲染，行容器 max-height 滚动（**无虚拟滚动**）；提供 `file-size` 导出 | 搜索/level/source 过滤；暂停/继续；follow tail；上下文滚动保持（用户滚动与 auto-scroll 判断） | 暂停冻结 buffer + 恢复追赶，不丢上下文 | 业务通过敏感过滤/SensitiveText | Copy + Download（downloadFileName） | 通过 `OperationalStateLabels` 支持 loading/empty/error/forbidden/stale/partial | EXISTING；大日志虚拟化/搜索跳转定位列为后续优化（需真实大日志基准，不盲目引入虚拟库） |
| SensitiveText | 轻量 | N/A | 受控 | 脱敏显示/复制保护；已有单测 | copy 辅助 | N/A | EXISTING |
| ExecutionStepRail | `maxVisibleSteps = 80` 限制渲染步数 | 步骤点击 `onStepClick` 定位 | 受控 `activeStepId` | 业务错误摘要自管 | N/A | state + labels 支持 loading/empty/error/forbidden/stale/partial | EXISTING |
| Terminal View | 未实现 | — | — | — | — | — | **DEFERRED**（无明确产品需求） |

## 2. 本轮改动

- `CodeDiffViewer.tsx`：新增可选 `loading`、`error`、`onRetry`；保持原 props 兼容；loading/error 时隐藏头部统计与交互控件、保留 CodeMirror host DOM 仅隐藏内容区（避免切换时实例泄漏/恢复空白）；`CodeDiffViewer.test.tsx` 新增 1 个 loading/error/host 保持用例（文件共 4 用例：helpers 2 + 组件 2，全部通过）。
- 未改动 CodeEditor/TaskLogViewer 核心数据路径；未引入新依赖（虚拟化库/搜索库）；避免在无真实基准下过度改造。

## 3. 后续优化触发条件（不在本阶段实现）

1. **TaskLogViewer 虚拟化**：出现 >10,000 行日志且实测滚动卡顿；需保持搜索命中/上下文/跟随尾部/导出语义；可先按可视窗口切片渲染并保留完整 buffer。
2. **CodeDiffViewer 大文件**：出现 >5,000 行 diff 卡顿；可复用 `visibleRows` 窗口化/折叠 unchanged 区块（当前 onlyChanges 过滤已缓解）。
3. **搜索定位**：若业务要求日志/Diff 内跳转命中，应提供统一搜索栏与命中滚动定位，而不是散落业务实现；需先在 P7 日志/Diff 场景确认。
4. **Terminal View**：除非产品明确需求，保持暂缓。
