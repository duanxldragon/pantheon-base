---
title: 主题兼容性与 Token 等价性报告
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/architecture/theme-governance.md
  - docs/architecture/frontend-directory-governance/theme-loading.md
updated_at: 2026-12-17
task: 2026-12-16-base-frontend-directory-governance
---

# 主题兼容性与 Token 等价性报告

## 1. 主题运行时保持原样

本次仅收敛目录与治理门禁，未重写 Theme Provider、主题切换、偏好存储、ThemeConfig 或 CSS 加载机制。主题相关运行时仍位于 `frontend/src/core/theme`，保持原有 Light / Dark / 品牌主题（indigo / blue / green / purple 等 4 组）行为与变量语义。

## 2. 目录迁移等价性

- `tokens.generated.css`、`utilities.css`、`tokenSource` 导出与 `index` 在迁移前后按字节/语义对比等价（仅生成 CSS 源路径注释变化）。
- 单测（Token 生成/一致性/运行时映射）在 Base 全部通过；`tokens:check` 校验 TS 源与生成 CSS 同步。
- `light.ts` 与 `dark.ts` 通过共享 `semantic/semanticMode.ts` 结构布局折叠重复结构，仅作代码复用重构：生成 CSS 字节不变、Key 顺序不变、主题行为不变；SonarCloud PR 新代码重复率降至 0。

## 3. 授权变更与兼容性结论

- `frontend/src/components/graph/graph-stage.css` 原先引用的 `--graph-bg` / `--graph-border` 未在任何主题定义，属于默认值回退路径；改为 canonical `--ds-graph-background` / `--ds-graph-border`，默认颜色值不变。
- `index.css` 保持 canonical Token 优先、utilities 与业务样式的既有层叠顺序；`check:frontend-architecture` 强制入口顺序，防止未来错位。
- Ops 业务 Token 迁移采用等值映射/`calc`/`color-mix`/`none` 等价处理（详见 `token-audit-report.md`），对 Light/Dark 与 4 品牌主题的视觉回归通过真实数据截图验证（详见 `visual-regression-report.md`）。

## 4. 对比度与无障碍

- `check:contrast` 覆盖 15 组 × 4 主题 × Light/Dark，并支持半透明背景合成；hard AA 全部通过。
- 36 条历史 status 色对比度 advisory 保留为显式独立任务，截止 2027-03-31；不在本次变更中修改设计色值。
- Ops 真实数据 UI 回归覆盖 Light/Dark 与 4 种视口（1920×1080 / 1440×900 / 1024×768 / 390×844），横向溢出与页面异常检查通过（具体结果见视觉回归报告）。

## 5. 结论

主题运行时契约、Token 数值、Light/Dark 与品牌主题语义以及共享组件行为均保持兼容；本次目录收敛与门禁演进未引入主题行为回归。继承的 `theme-baseline` 历史快照差异（2026-09-24 基线 vs 2026-10-26 登录文案）与 36 条对比度 advisory 已显式登记，未静默覆盖或屏蔽。

## 6. v0.26.1 例外关闭补注（2026-12-17）

本报告保留 v0.26.0 历史验收时点；上述两项显式例外已由 `pantheon-base-v0.26.1`（commit `bb295111d4b20337fbd1b4d4376b6f95978bb8a8`）关闭：状态语义色映射到可访问 Light/Dark primitive 且 `check:contrast` 升级为 120 项 hard-blocking（0 advisory，Light panel 5.42–5.58:1 / soft 4.76–4.87:1，Dark panel 6.04–6.75:1 / soft 4.77–4.96:1）；4 张 `theme-baseline` 登录快照按当前登录 UI 刷新，Playwright update 4/4 与 verify without update 4/4 通过。Ops 任务 `2026-12-17-ops-v0261-exception-closure-and-consume`（PR #280 合并为 `f9d7bc0eea9b1f1273e774bd598cf6893fd2fe68`） 消费 v0.26.1 后 Ops `check:contrast` 120 项 hard PASS / 0 advisory，4 主题 × Light/Dark 兼容性与门禁结果保持一致。
