---

title: P4-07 SchemaForm / Wizard 评估
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P4-07
---

# P4-07 SchemaForm / Wizard 评估

## 1. 评估范围

任务书要求在真实业务中验证以下能力，暂不要求全面实现 SchemaForm：

- 字段依赖、动态显示、异步校验、草稿、冲突、提交前 Review、离开确认。

## 2. 真实现状

| 场景 | 现有实现 | 是否共享同一能力 |
|---|---|---|
| 低代码模块向导 | `modules/lowcode/generator/pages/ModuleWizard.tsx` + form；自有步骤/校验 | 仅 1 个场景 |
| 部署任务创建/执行 | `DeployTaskList.tsx` + `DeployTaskWorkbenchModal.tsx` 等业务向导；自有草稿恢复/步骤校验/上下文 | 业务语义（部署状态机）在 Ops；与低代码向导字段模型不同 |
| 系统配置表单 | 各模块 Arco Form/Form.Item + `FormSection`/`SubmitBar` 组合（如 `DictItemTab.tsx`） | FormField 已定义公共字段契约，但现有系统配置表单尚未迁移使用 FormField；无 Schema 驱动需求 |

## 3. 结论

- **决策**：本阶段不实现公共 `SchemaForm` / `Wizard` 引擎；Manifest 保持 Planned。继续使用 **FormField + FormSection + FormGrid + SubmitBar(sticky) + FormChangeSummary** 的原生组合能力。
- **字段依赖/动态显示/校验/离开确认**：由业务表单结合 FormField 的 `dependency`、`error`、`loading`、`disabled/readOnly` 与业务状态实现；不抽离业务校验到 Base。
- **草稿/冲突**：部署业务已有业务层草稿/冲突处理（保留在 Ops）；Base 不复制业务状态机。

## 4. 提升为公共 SchemaForm/Wizard 的准入条件（后续）

1. 至少 2 个不同业务域需要完全相同的字段 Schema 描述、依赖/动态显隐、异步校验和草稿恢复流程；
2. 现有表单组合代码出现可量化的重复（相同布局/校验/离开确认逻辑被复制 >= 2 份）；
3. 明确 Schema 与业务 API/权限/审计的边界，且不把业务校验与状态机迁入 Base。
