---
title: UI 可访问性与主题对比度治理
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-17
---

# UI 可访问性与主题对比度治理

## 目标

- WCAG 2.2 AA：普通文本 ≥ 4.5:1；大文本、关键 UI 组件边界、图形与状态指示 ≥ 3:1。
- 门禁脚本：`frontend/scripts/check-contrast.mjs` 读取 `core/theme/tokens/tokens.generated.css`，覆盖 4 品牌 × Light/Dark 共 8 组、每组 15 组前景/背景组合，半透明背景（`--ds-status-*-soft`）先按 panel `--ds-surface-base` 合成后再计算真实对比度。
- 全部 15 × 8 = 120 项检查均为 **hard blocking**（失败即退出 1），并运行在 frontend `prebuild` 与 CI 中；不存在 advisory/豁免清单。

## 硬性门禁结果（全部阻断）

- primary text / panel、primary text / app bg、secondary text / panel：≥ 4.5:1，全部 PASS。
- brand action / panel、brand action / app bg、primary button fg / action bg：≥ 4.5:1，全部 PASS。
- tertiary text / panel：≥ 3.0:1，全部 PASS。
- status success / warning / error / info 与 panel：≥ 3.0:1，全部 PASS，Light 实测 5.42–5.58:1，Dark 实测 6.04–6.75:1。
- status success / warning / error / info text 与 soft bg：≥ 4.5:1，全部 PASS，Light 实测 4.76–4.87:1，Dark 实测 4.77–4.96:1。
- Light/Dark 状态语义色映射到可访问的 primitive 步骤：Light 使用 `green-700` / `orange-700` / `red-700` / `info-700`，Dark 使用 `green-400` / `orange-500` / `red-400` / `info-400`；品牌主题不覆盖状态语义（由 `check-design-tokens` 校验）。
- 历史 36 条 status 色彩 contrast advisory 已完成语义色可访问映射并在 v0.26.1 关闭；新的状态色回退会被 `check:contrast` 硬阻断。

## 历史例外（已关闭）

- 2026-12-16 v0.26.0 目录治理迁移记录中的 36 条 Light/Dark status 色对比度 advisory（截止 2027-03-31）已通过可访问语义色映射修复，不再是例外。
- `theme-baseline` 快照已在同一收口任务中按当前登录页 UI 更新并经 Playwright 对比通过；不再是过期基线例外。

说明：对比度门禁使用 WCAG 相对亮度公式计算（soft 背景先合成），因此数值可能与外部工具四舍五入略有差异。状态颜色仅作为辅助信息，`Status` 组件始终带文本 label，不以颜色作为唯一信息载体。

## 可访问性约束

- `Status` 组件始终包含文本 label，不将颜色作为唯一信息。
- `AppButton` 保留原生 `button`、focus-visible 与 disabledReason/aria-busy。
- `FormField` 维持 label/aria-describedby/aria-invalid/role=alert。
- `AppModal`/`AppDrawer` 保持 Escape/closeConfirm、焦点约束与移动端安全区域。
- 键盘/焦点/响应式/对比度约束由共享 UI 契约与 smoke 验证；视觉退化或语义缺陷必须登记验证证据。
