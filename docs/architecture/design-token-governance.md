---
title: Design Token 治理规范
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-17
---

# Design Token 治理规范

## 分层与使用规则

- **Primitive**（`--p-*`）：原始色阶、间距、圆角、字体、阴影、动效、z-index，只读底层，业务页面不得大范围直接引用。
- **Semantic**（`--ds-*`）：语义映射（surface/text/border/action/status/sidebar/elevation），Light/Dark 双套；业务页面与公共组件优先使用；品牌主题仅覆盖 brand 语义，不覆盖 `status`。
- **Component**（`--ds-<category>-*`）：shell/table/form/dialog/graph/log，供公共组件使用；支持 `data-pantheon-density='compact'`。

约束：

1. 业务页面优先使用 Semantic Token；公共组件可以使用 Component Token。
2. 业务模块不得声明全局 `--ds-*` Semantic Token，不得复制 Token 源到第二位置，不得绕开统一入口。
3. 禁止硬编码设计颜色代替语义 Token；状态色统一使用 success/warning/error/info 语义 Token。
4. Dark 模式通过语义映射覆盖实现，不得用简单颜色反转或组件内私有全局覆盖实现。
5. 只有具备设计语义、跨组件复用价值或主题切换价值的属性才纳入 Token；不把每个 CSS 属性都做成 Token。

## 权威源与入口

- TypeScript 源唯一位置：`frontend/src/core/theme/tokens/**/*.ts`（Foundation Release 共享路径 `frontend/src/core`）。
- 生成产物：`frontend/src/core/theme/tokens/tokens.generated.css`（`npm run tokens:generate` 生成，禁止手改）。
- 入口顺序：`frontend/src/index.css` 先 import generated tokens，再 import `core/theme/utilities.css`。
- 统一导出：`frontend/src/core/theme/tokens/index.ts`（`tokenSource.ts` 为源汇总，`core/theme/index.ts` 为 barrel）。
- 唯一生成/校验脚本：`frontend/scripts/generate-design-tokens.mjs`、`frontend/scripts/check-design-tokens.mjs`、`frontend/scripts/check-contrast.mjs`、`frontend/scripts/check-frontend-architecture.mjs`；基线文件 `frontend/config/design-token-baseline.json` 与上述脚本均为 Base 拥有的 Foundation Release 共享路径，消费者通过官方资产继承，不得本地覆盖。

## 自动化检查（`check:design-tokens` strict + `check:contrast`）

`check:design-tokens` 默认由 `frontend/package.json` 的 `check:design-tokens` 以 `--strict` 运行，并接入 `prebuild`：

| 检查                                                                     | 行为                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Token Definition                                                         | requiredSemanticPaths 在 Light/Dark 缺失立即失败                                                                                                                                                                                                                                                                                                           |
| Theme Coverage                                                           | Light/Dark 语义 key 集合不一致立即失败                                                                                                                                                                                                                                                                                                                     |
| Semantic Mapping                                                         | 语义/组件 Token 内部 `var()` 引用必须存在；品牌主题禁止覆盖 `status`                                                                                                                                                                                                                                                                                       |
| Duplicate Token                                                          | 生成 CSS 同一 selector block 重复声明立即失败                                                                                                                                                                                                                                                                                                              |
| Token Reference / Deprecated Token / Hardcoded Design Color / 非标准间距 | 历史存量以 `frontend/config/design-token-baseline.json` 固化（截止日期 2027-03-31，按 UTC 当日结束；刷新须 `--write-baseline --expires-at YYYY-MM-DD` 并经评审）；任何新增或超基线立即失败。Hardcoded Design Color 覆盖 CSS/业务模块 TS/TSX 中的 `#hex` 与数字 `rgb()/rgba()/hsl()/hsla()` 字面量；CSS 命名颜色不在此脚本解析，需在评审/其他 UI 契约中拦截 |
| 输出契约                                                                 | strict 与 integrity 失败均输出 `file:line [violation-type] content — Fix: recommendation`（integrity 找不到具体行时指向对应源文件第 1 行）；baseline 过期直接失败；`nonStandardSpacing` 按声明内容出现次数 ratchet，重复声明不能绕过                                                                                                                       |
| Contrast Check                                                           | `check:contrast` 覆盖 4 品牌 × Light/Dark 的 15 组组合（含半透明 soft 背景按 panel 合成后的实际文字/背景对比度），每组均为 hard blocking，失败即阻断 build/CI                                                                                                                                                                                              |

- 全部 15 组组合为 hard 阻断：primary text/panel、primary text/app bg、secondary text/panel、brand action/panel、brand action/app bg、primary button fg/action bg、tertiary text/panel 与 status success/warning/error/info 的 panel（≥3:1）及 soft 背景文字（≥4.5:1）均须达到 WCAG AA，不存在 advisory 例外或豁免清单。
- v0.26.1 已通过可访问语义色映射关闭 v0.26.0 继承的 36 条 status 色 advisory：Light 使用 `green-700` / `orange-700` / `red-700` / `info-700`，Dark 使用 `green-400` / `orange-500` / `red-400` / `info-400`；实测 Light panel 5.42–5.58:1、soft 4.76–4.87:1，Dark panel 6.04–6.75:1、soft 4.77–4.96:1。详见 `docs/architecture/ui-accessibility.md`。
- 业务模块不得声明全局 `--ds-*` 语义 Token；`check:frontend-architecture` 同步阻断。
- 历史 Token 基线清单：`docs/architecture/frontend-directory-governance/token-legacy-inventory.md`；每批清理减少后运行 `cd frontend && node ./scripts/check-design-tokens.mjs --write-baseline --expires-at YYYY-MM-DD` 并评审。
