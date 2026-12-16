---
title: UI 可访问性与主题对比度治理
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-16
---

# UI 可访问性与主题对比度治理

## 基线

- WCAG 2.2 AA：普通文本 ≥ 4.5:1；大文本、关键 UI 组件边界、焦点与状态指示 ≥ 3:1。
- 检查脚本：`frontend/scripts/check-contrast.mjs` 读取 `core/theme/tokens/tokens.generated.css`，覆盖 4 品牌 × Light/Dark 共 8 组、每组 15 个前景/背景组合；半透明背景（`--ds-status-*-soft`）先按 panel `--ds-surface-base` 合成后计算真实对比度。

## 硬门禁（必须通过）

- primary text / panel、primary text / app bg、secondary text / panel
- brand action / panel、brand action / app bg、primary button fg / action bg
- 以上全部要求 ≥ 4.5:1；当前 8 组全部 PASS（例如 Light indigo：15.78 / 14.85 / 7.10 / 5.19 / 4.89 / 5.19；Dark indigo：13.66 / 15.05 / 7.84 / 5.12 / 5.64 / 5.82）。
- tertiary text / panel 与 status error/info（panel/soft bg）当前 advisory 检查均达标或记录在例外表。

## 明确例外记录（2026-12-16，迁移前既有状态）

以下为迁移前已存在的配色对比度遗留，本次目录迁移与治理门禁 PR 不修改 Token 色值（避免把视觉改版混入目录迁移）。由独立可访问性任务在 **2027-03-31** 前通过可访问性语义色映射修复，期间 `check:contrast` 输出 `warn` 但硬门禁必须保持全绿：

| 主题/组合 | 实测对比度 | 目标 | 影响 |
|---|---:|---:|---|
| Light × 4 品牌：status success / panel | 2.78:1 | 3.0:1 | 状态文字/指示偏浅 |
| Light × 4 品牌：status warning / panel | 2.57:1 | 3.0:1 | 状态文字/指示偏浅 |
| Light × 4 品牌：status success text / soft bg | 2.45:1 | 4.5:1 | `Status` 标签文字对比不足 |
| Light × 4 品牌：status warning text / soft bg | 2.29:1 | 4.5:1 | `Status` 标签文字对比不足 |
| Light × 4 品牌：status error text / soft bg | 3.16:1 | 4.5:1 | `Status` 标签文字对比不足 |
| Light × 4 品牌：status info text / soft bg | 2.81:1 | 4.5:1 | `Status` 标签文字对比不足 |
| Dark × 4 品牌：status success text / soft bg | 4.44:1 | 4.5:1 | 略低于 AA 文本阈值 |
| Dark × 4 品牌：status error text / soft bg | 3.68:1 | 4.5:1 | `Status` 标签文字对比不足 |
| Dark × 4 品牌：status info text / soft bg | 3.91:1 | 4.5:1 | `Status` 标签文字对比不足 |

说明：以上数值由 `frontend/scripts/check-contrast.mjs` 计算（含 soft 背景合成）；Dark warning text/soft bg 4.77:1 通过，Dark status on panel 全部 ≥ 4.5:1，Light tertiary text 3.24:1 通过 3:1。现有 `Status` 组件始终输出文本 label，不以颜色作为唯一信息；例外不代表长期豁免，需在截止日前完成语义色可访问性映射并同步更新本表。

## 组件层约束

- `Status` 必须输出文字 label，不以颜色作为唯一信息。
- `AppButton` 保持原生 `button`、focus-visible 与 disabledReason/aria-busy。
- `FormField` 维护 label/aria-describedby/aria-invalid/role=alert。
- `AppModal`/`AppDrawer` 保持 Escape/closeConfirm/宽度约束与移动端全屏适配。
- 键盘/焦点/响应式契约由既有组件测试与 smoke 验证；治理只允许修正可访问性缺陷并记录独立证据。
