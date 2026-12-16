---
title: 旧 Token 与历史违规迁移清单（2026-12-16）
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# 旧 Token 与历史违规迁移清单（2026-12-16）

本清单由 `frontend/config/design-token-baseline.json` 固化，供 strict ratchet 只允许“存量不再扩大、新增即失败”；截止清理日期：**2027-03-31**。

## 统计（当前基线）

- Legacy Token 名称：**131**，引用次数：**1570**（集中在 `frontend/src/index.css` 兼容别名、`core/layout/index.css`、业务页面少量遗留）。
- 未声明的运行时 CSS 变量：**4**（组件内联自定义属性 + fallback），见下表。
- 硬编码颜色 CSS：**3** 个文件 / **27** 处（`src/index.css` 22、`src/core/layout/index.css` 4、`src/modules/lowcode/generator/pages/ModuleWizard.css` 1；包含 `#hex` 与数字 `rgb()/rgba()/hsl()/hsla()` 字面量；`rgb(var(--*))` 动态引用由 legacy token 规则跟踪）。
- 模块硬编码颜色 TS/TSX：**1** 个文件 / **1** 处（`src/modules/system/i18n/I18nList.tsx`）。
- 非标准间距字面量：**10** 处（组件内小尺寸/负 margin/局部视觉修正，逐条记录在 baseline）。

## 分类汇总

| 分类 | 旧 Token 数 | 处理策略 |
|---|---:|---|
| 可直接替换（已有 canonical 映射） | 76 | 按 aliasMap 直接替换为 canonical Token；按页面批次迁移并在完成后删除旧别名。 |
| Graph 兼容别名（index.css 声明） | 17 | 随 Graph 组件 Token 化收口，先保持兼容别名值不变。 |
| 间距兼容（fine-tuned） | 16 | 保持数值视觉一致；后续评估改为标准 spacing scale 或经评审进入 Token 源。 |
| Arco 主题兼容桥 | 11 | 保留 Arco primary 色阶桥接，随 Arco 主题桥专项收敛。 |
| 容器兼容别名（index.css 声明） | 7 | 随 canonical surface/border Token 收口；透明混合色需独立评审。 |
| 组件局部变量（Status.css） | 2 | 不是全局设计 Token；仅在 Status.css 内维护，禁止业务新引用。 |
| 字号兼容别名 | 1 | 18px 与 canonical 16px 不一致，独立设计评审后处理。 |
| 运行时内联变量（带 fallback） | 1 | 保留 fallback；后续归入组件 Token / z-index Token。 |

## 旧 Token → 目标映射（完整清单）

| 旧变量 | 引用次数 | 分类 | 目标 / 建议 | 说明 |
|---|---:|---|---|---|
| `--brand-primary` | 183 | 可直接替换（已有 canonical 映射） | `--ds-action-primary` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--panel-border` | 146 | 可直接替换（已有 canonical 映射） | `--ds-border-default` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--surface-lift` | 100 | 可直接替换（已有 canonical 映射） | `--ds-surface-elevated` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--text-primary` | 98 | 可直接替换（已有 canonical 映射） | `--ds-text-primary` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--text-secondary` | 86 | 可直接替换（已有 canonical 映射） | `--ds-text-secondary` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--panel-bg-solid` | 70 | 可直接替换（已有 canonical 映射） | `--ds-surface-base` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--radius-md` | 50 | 可直接替换（已有 canonical 映射） | `--p-radius-md` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--panel-muted` | 46 | 可直接替换（已有 canonical 映射） | `--ds-surface-subtle` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-md` | 46 | 可直接替换（已有 canonical 映射） | `--p-space-3` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--text-tertiary` | 46 | 可直接替换（已有 canonical 映射） | `--ds-text-tertiary` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--motion-duration-base` | 43 | 可直接替换（已有 canonical 映射） | `--p-motion-duration-base` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-sm` | 42 | 可直接替换（已有 canonical 映射） | `--p-space-2` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--motion-ease-standard` | 41 | 可直接替换（已有 canonical 映射） | `--p-motion-ease-standard` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--font-size-body-sm` | 39 | 可直接替换（已有 canonical 映射） | `--p-font-size-small` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-lg` | 36 | 可直接替换（已有 canonical 映射） | `--p-space-4` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--panel-border-strong` | 31 | 可直接替换（已有 canonical 映射） | `--ds-border-strong` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--color-error` | 22 | 可直接替换（已有 canonical 映射） | `--ds-status-error` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--color-error-bg` | 21 | 可直接替换（已有 canonical 映射） | `--ds-status-error-soft` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-sm-plus` | 21 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 10px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--radius-lg` | 19 | 可直接替换（已有 canonical 映射） | `--p-radius-lg` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-md-plus` | 18 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 14px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--radius-sm` | 17 | 可直接替换（已有 canonical 映射） | `--p-radius-sm` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--color-warning-bg` | 16 | 可直接替换（已有 canonical 映射） | `--ds-status-warning-soft` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--control-bg` | 16 | 可直接替换（已有 canonical 映射） | `--ds-surface-control` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-2xs` | 15 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 2px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--panel-shadow-soft` | 13 | 可直接替换（已有 canonical 映射） | `--ds-elevation-low` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--radius-control` | 13 | 可直接替换（已有 canonical 映射） | `--p-radius-md` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-xl` | 11 | 可直接替换（已有 canonical 映射） | `--p-space-6` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-xs` | 11 | 可直接替换（已有 canonical 映射） | `--p-space-1` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--brand-on-primary` | 9 | 可直接替换（已有 canonical 映射） | `--ds-action-on-primary` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-filter-control-min-height` | 9 | 可直接替换（已有 canonical 映射） | `--ds-form-filter-control-height` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--brand-primary-muted` | 8 | 可直接替换（已有 canonical 映射） | `--ds-action-primary-muted` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--color-warning` | 8 | 可直接替换（已有 canonical 映射） | `--ds-status-warning` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--font-size-body` | 8 | 可直接替换（已有 canonical 映射） | `--p-font-size-body` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--radius-action` | 8 | 可直接替换（已有 canonical 映射） | `--p-radius-sm` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--radius-pill` | 8 | 可直接替换（已有 canonical 映射） | `--p-radius-full` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-lg-alt` | 8 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 18px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--color-success-bg` | 7 | 可直接替换（已有 canonical 映射） | `--ds-status-success-soft` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-action-bar-min-height` | 7 | 可直接替换（已有 canonical 映射） | `--ds-shell-action-bar-min-height` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-xs-plus` | 7 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 6px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--color-success` | 6 | 可直接替换（已有 canonical 映射） | `--ds-status-success` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--font-size-body-lg` | 6 | 可直接替换（已有 canonical 映射） | `--p-font-size-section-title` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--app-bg` | 5 | 可直接替换（已有 canonical 映射） | `--ds-surface-canvas` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-xl-plus` | 5 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 28px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--app-status-color` | 4 | 组件局部变量（Status.css） | `无全局映射` | 仅在 Status.css 内部按状态覆写并消费；不是全局设计 Token，组件重构时改为组件局部命名并避免被业务页面直接引用。 |
| `--color-info` | 4 | 可直接替换（已有 canonical 映射） | `--ds-status-info` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--motion-duration-fast` | 4 | 可直接替换（已有 canonical 映射） | `--p-motion-duration-fast` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-control-min-height` | 4 | 可直接替换（已有 canonical 映射） | `--ds-form-control-height` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-3xs` | 4 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 3px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--graph-edge-active` | 3 | Graph 兼容别名（index.css 声明） | `var(--ds-action-primary)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--panel-shadow-strong` | 3 | 可直接替换（已有 canonical 映射） | `--ds-elevation-high` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--radius-overlay` | 3 | 可直接替换（已有 canonical 映射） | `--p-radius-lg` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--radius-xs` | 3 | 可直接替换（已有 canonical 映射） | `--p-radius-sm` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-filter-form-item-margin-bottom` | 3 | 可直接替换（已有 canonical 映射） | `--ds-form-filter-form-item-margin-bottom` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-list-actions-gap` | 3 | 可直接替换（已有 canonical 映射） | `--ds-shell-list-actions-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-page-gap` | 3 | 可直接替换（已有 canonical 映射） | `--ds-shell-page-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-table-card-padding` | 3 | 可直接替换（已有 canonical 映射） | `--ds-table-card-padding` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-2xl` | 3 | 可直接替换（已有 canonical 映射） | `--p-space-8` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-3xl-alt` | 3 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 56px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--space-sm-alt` | 3 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 9px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--container-display-border` | 2 | 容器兼容别名（index.css 声明） | `rgba(0, 0, 0, 0.06)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--container-display-elevated` | 2 | 容器兼容别名（index.css 声明） | `var(--ds-surface-base)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--container-interactive-bg` | 2 | 容器兼容别名（index.css 声明） | `var(--ds-surface-base)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--font-size-caption` | 2 | 可直接替换（已有 canonical 映射） | `--p-font-size-caption` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--graph-bg` | 2 | Graph 兼容别名（index.css 声明） | `var(--ds-surface-subtle)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-edge` | 2 | Graph 兼容别名（index.css 声明） | `color-mix(in srgb, var(--ds-text-tertiary) 80%, transparent)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-border` | 2 | Graph 兼容别名（index.css 声明） | `var(--ds-border-default)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--radius-xl` | 2 | 可直接替换（已有 canonical 映射） | `--p-radius-xl` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-action-bar-gap` | 2 | 可直接替换（已有 canonical 映射） | `--ds-shell-action-bar-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-filter-body-padding` | 2 | 可直接替换（已有 canonical 映射） | `--ds-form-filter-body-padding` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-governance-select-width` | 2 | 可直接替换（已有 canonical 映射） | `--ds-shell-governance-select-width` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-panel-body-padding` | 2 | 可直接替换（已有 canonical 映射） | `--ds-shell-panel-body-padding` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-sider-bg` | 2 | 可直接替换（已有 canonical 映射） | `--ds-sidebar-bg` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-table-cell-padding-x` | 2 | 可直接替换（已有 canonical 映射） | `--ds-table-cell-padding-x` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-table-cell-padding-y` | 2 | 可直接替换（已有 canonical 映射） | `--ds-table-cell-padding-y` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-table-head-gap` | 2 | 可直接替换（已有 canonical 映射） | `--ds-table-header-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-3xl` | 2 | 可直接替换（已有 canonical 映射） | `--p-space-12` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-3xl-plus` | 2 | 可直接替换（已有 canonical 映射） | `--p-space-16` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-lg-large` | 2 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 22px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--space-lg-plus` | 2 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 20px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--z-overlay` | 2 | 可直接替换（已有 canonical 映射） | `--p-z-overlay` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--app-status-soft` | 1 | 组件局部变量（Status.css） | `无全局映射` | 仅在 Status.css 内部按状态覆写并消费；不是全局设计 Token，组件重构时改为组件局部命名并避免被业务页面直接引用。 |
| `--container-display-bg` | 1 | 容器兼容别名（index.css 声明） | `var(--ds-surface-subtle)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--container-interactive-border` | 1 | 容器兼容别名（index.css 声明） | `var(--ds-border-default)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--container-interactive-focus-border` | 1 | 容器兼容别名（index.css 声明） | `var(--ds-action-primary)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--container-interactive-hover-bg` | 1 | 容器兼容别名（index.css 声明） | `rgba(232, 243, 255, 0.5)` | index.css 容器样式使用的兼容变量；后续迁移到 canonical surface/border Token，透明混合值需先审批语义 Token。 |
| `--font-mono` | 1 | 可直接替换（已有 canonical 映射） | `--p-font-family-mono` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--font-size-display` | 1 | 可直接替换（已有 canonical 映射） | `--p-font-size-display` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--font-size-heading` | 1 | 可直接替换（已有 canonical 映射） | `--p-font-size-page-title` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--font-size-heading-sm` | 1 | 字号兼容别名 | `建议评估 --p-font-size-section-title（16px）或批准新增 18px Token` | 当前值 18px 与 canonical sectionTitle(16px) 不一致，直接替换会产生视觉变化，需独立评审。 |
| `--graph-edge-error` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-status-error)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-grid` | 1 | Graph 兼容别名（index.css 声明） | `color-mix(in srgb, var(--ds-text-tertiary) 28%, transparent)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-minimap-bg` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-surface-base)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-minimap-mask` | 1 | Graph 兼容别名（index.css 声明） | `color-mix(in srgb, var(--ds-surface-base) 62%, transparent)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-bg` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-surface-base)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-border-strong` | 1 | Graph 兼容别名（index.css 声明） | `color-mix(in srgb, var(--ds-text-secondary) 45%, var(--ds-border-default))` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-selected-border` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-action-primary)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-selected-ring` | 1 | Graph 兼容别名（index.css 声明） | `color-mix(in srgb, var(--ds-action-primary) 22%, transparent)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-status-danger` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-status-error)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-status-muted` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-text-tertiary)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-status-running` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-action-primary)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-status-success` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-status-success)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--graph-node-status-warning` | 1 | Graph 兼容别名（index.css 声明） | `var(--ds-status-warning)` | GraphStage/index.css 的历史图形变量；后续由 Graph 组件 Token（core/theme/tokens/component/graph.ts）统一承接并迁移引用。 |
| `--panel-shadow` | 1 | 可直接替换（已有 canonical 映射） | `--ds-elevation-medium` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--pantheon-primary-1` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-10` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-2` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-3` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-4` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-5` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-6` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-7` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-8` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--pantheon-primary-9` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--primary-1` | 1 | Arco 主题兼容桥 | `由主题 primary 色阶驱动 Arco 组件，不是业务页 Token` | 保留以兼容 Arco Design primary 色阶（含 theme/brand 覆写）；随 Arco 主题桥专项收敛，禁止页面对其新引用。 |
| `--shell-filter-label-padding-bottom` | 1 | 可直接替换（已有 canonical 映射） | `--ds-form-filter-label-padding-bottom` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-page-header-gap` | 1 | 可直接替换（已有 canonical 映射） | `--ds-shell-page-header-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-page-main-gap` | 1 | 可直接替换（已有 canonical 映射） | `--ds-shell-page-main-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-page-side-gap` | 1 | 可直接替换（已有 canonical 映射） | `--ds-shell-page-side-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-page-split-gap` | 1 | 可直接替换（已有 canonical 映射） | `--ds-shell-page-split-gap` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-panel-head-min-height` | 1 | 可直接替换（已有 canonical 映射） | `--ds-shell-panel-head-min-height` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-table-action-min-height` | 1 | 可直接替换（已有 canonical 映射） | `--ds-table-action-min-height` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--shell-table-pagination-padding` | 1 | 可直接替换（已有 canonical 映射） | `--ds-table-pagination-padding` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--space-2xl-alt` | 1 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 34px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--space-2xl-plus` | 1 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 36px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--space-md-alt` | 1 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 13px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--space-sm-large` | 1 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 11px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--space-xl-alt` | 1 | 间距兼容（fine-tuned） | `暂无 1:1 canonical step（当前值 26px，记录在 legacyFineTunedSpacing）` | 来自 primitive/spacing.ts 的组件兼容尺寸；后续按页面批次评估替换为标准 scale 或经评审新增 Token。 |
| `--z-base` | 1 | 可直接替换（已有 canonical 映射） | `--p-z-base` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--z-notification` | 1 | 可直接替换（已有 canonical 映射） | `--p-z-notification` | index.css 保留兼容别名；引用方可按目标 Token 迁移，迁移批次完成后删除旧别名。 |
| `--z-popover` | 1 | 运行时内联变量（带 fallback） | `建议后续使用 --p-z-overlay 或批准新增 popover z-index Token` | 仅 GovernanceCleanupBar.tsx 内联使用 var(--z-popover, 2600)，因带 fallback 当前渲染有效。 |

## 运行时/局部自定义属性（未声明但带 fallback）

| 变量 | 引用次数 | 设置方 | 说明 |
|---|---:|---|---|
| `--ds-split-main-min-width` | 2 | SplitWorkspace.tsx 内联设置 | SplitWorkspace 主区最小宽度，layout.css 使用 var(..., 320px) fallback；组件私有覆盖变量。 |
| `--ds-split-pane-width` | 2 | SplitWorkspace.tsx 内联设置 | SplitWorkspace 拖拽分栏宽度，layout.css 使用 var(..., 280px) fallback；组件私有覆盖变量。 |
| `--ds-master-detail-master-width` | 1 | MasterDetailLayout.tsx 内联设置 | 组件内联宽度，layout.css 使用 var(..., 320px) fallback；属于组件私有覆盖变量，不是缺失的全局 Token。 |
| `--z-popover` | 1 | GovernanceCleanupBar.tsx 内联设置 | 使用 var(--z-popover, 2600) 带 fallback；后续应归入批准的 z-index Token，禁止无 fallback 引用。 |

## 历史硬编码颜色

| 文件 | 命中数 | 分类 | 处理建议 |
|---|---:|---|---|
| `src/core/layout/index.css` | 4 | 页面基础/阴影锚点兼容色 | 逐步替换为 semantic Token（文档背景/文本/color-mix 锚点取 --ds-surface-* / --ds-text-*）；不在迁移 PR 内改色。 |
| `src/index.css` | 22 | 页面基础/阴影锚点兼容色 | 逐步替换为 semantic Token（文档背景/文本/color-mix 锚点取 --ds-surface-* / --ds-text-*）；不在迁移 PR 内改色。 |
| `src/modules/lowcode/generator/pages/ModuleWizard.css` | 1 | 局部阴影兼容色 | 逐步替换为 --ds-elevation-* / 共享阴影 Token；不在迁移 PR 内改色。 |
| `src/modules/system/i18n/I18nList.tsx` | 1 | 业务模块内联错误色 | 改为状态语义 Token / CSS class（如 --ds-status-error），独立批次处理。 |

## 非标准间距字面量

| 位置 | 规则 | 处理建议 |
|---|---|---|
| `src/components/data-display/ChartBox.css: margin: -1px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/components/graph/graph-stage.css: padding: 1px 6px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/components/patterns/filters/TimeRangeFilter.css: gap: 5px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/core/layout/index.css: margin-bottom: 1px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/core/layout/index.css: margin-top: 7px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/index.css: margin-bottom: -1px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/index.css: margin-bottom: -1px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/index.css: padding: 30px 22px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/modules/lowcode/generator/pages/ModuleWizard.css: gap: 5px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |
| `src/modules/system/iam/user/UserList.css: gap: 5px;` | 非标准 spacing 字面量 | 保持视觉一致；评估替换为 0/2/4/8/12/16/24/32/48/64 标准值或经评审 Token。 |

## 清理规则

- 新增 legacy Token、undefined CSS var、硬编码颜色或非标准间距（按声明内容出现次数计数，重复声明也会触发）会使 `check:design-tokens`（strict）失败，并输出 `file:line [type] content — Fix`。
- 每批清理减少后更新 baseline：`cd frontend && node ./scripts/check-design-tokens.mjs --write-baseline --expires-at 2027-03-31`，并在任务 summary 记录减少量与验证；baseline 的 `expiresAt=2027-03-31`（按 UTC 当日结束）到期未清理会直接失败，刷新截止日期必须显式提供 `--expires-at YYYY-MM-DD` 并经评审。
- 历史 `CHANGELOG.md`、`docs/release-notes/RELEASE_NOTES_v0.25.0.md` 中的旧路径为当时发布事实，保持原文；活跃文档/脚本路径已更新为 `core/theme`。
