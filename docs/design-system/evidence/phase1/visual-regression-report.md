---

title: P1-08 视觉回归与四品牌验证报告
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P1-08
---

# P1-08 视觉回归与四品牌验证报告

## 1. Light / Dark 对照与四种品牌主题

- 验证页面：Base `/login`（不依赖后端会话，组件覆盖主题、按钮、卡片、表单、输入框等基础视觉）。
- 主题：`indigo`、`emerald`、`violet`、`slate`；模式：`light`、`dark`；共 8 组。
- 方法：Playwright Chromium headless，1440×900，`zh-CN`，`pantheon_theme` / `pantheon_color_mode` 写入 localStorage 后截图。
- 结果：迁移前（token 修改前）与迁移后（Phase 1 完成后）各 8 张截图，**8/8 SHA256 完全一致**（像素级无回归）。
  - before：`visual/before/login-{theme}-{mode}.png`
  - after：`visual/after/login-{theme}-{mode}.png`
  - 比对：`visual/visual-compare.json`
- Token 计算值：16 组（4 主题 × Light/Dark × Standard/Compact）× 166 个旧变量 = 2,656 次比较，迁移前后 0 差异。
- 品牌语义验证：`brand-theme-tokens.json` 记录 4 主题 × Light/Dark 的 33 个核心 `--ds-*` 计算值；`statusBrandInvariant` 为 `{light:true, dark:true}`，证明品牌主题不覆盖状态语义。

## 2. 对比度报告

- `npm run check:contrast`：4 主题 × Light/Dark = 8 组，每组 11 对语义配色；脚本返回 PASS（hard 门禁失败数为 0）。
  - 6 项 hard AA 门禁（主/次文本、品牌动作、按钮前景、画布对比等）全部 PASS。
  - 5 项 soft advisory：Light 的 `status success / panel` = 2.78:1、`status warning / panel` = 2.57:1（阈值 3.0，warn，既有状态色保持不变）；其余 soft 项及 Dark 全部 PASS。
- 完整输出：`contrast-report.txt`。
- 覆盖对：主文本/面板、主文本/画布、次文本/面板、品牌动作/面板、品牌动作/画布、按钮前景/动作背景、三级文本/面板、status success/warning/error/info 对面板。

## 3. CSS 硬编码扫描报告

- 完整输出：`token-usage-report.txt`（`npm run check:design-tokens`，报告模式）。
- 当前摘要：
  - Token 完整性错误：0。
  - 未声明变量引用：3 个（`--z-popover` 历史遗留、`--graph-stage-height`、`--graph-node-width` 组件级可覆写变量，报告为 advisory）。
  - CSS 硬编码颜色：2 个文件（`src/index.css` 8 处、`src/core/layout/index.css` 3 处；均为历史值，组件 CSS 已清零）。
  - 模块 TS/TSX 硬编码颜色：1 个文件（`src/modules/system/i18n/I18nList.tsx` 1 处历史值）。
  - 非标准间距字面量：10 处（含负边距/视觉微调等历史例外；报告模式识别）。
  - 旧变量引用：131 个唯一名 / 1,567 次（主要是仍待 P2/P7 迁移的页面与 index.css 规则；组件 CSS 已迁移）。

## 4. 结论

Phase 1 Token 收敛未引入视觉回归；四品牌与 Light/Dark 语义完整，状态语义与品牌分离，对比度通过；Token 使用检查已建立报告模式与 CI 可升级的 `--strict` 开关。
