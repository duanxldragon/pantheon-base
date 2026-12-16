---

title: P1-05 旧 Token 迁移报告
doc_type: Assessment
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
task: P1-05
---

# P1-05 旧 Token 迁移报告

## 1. 变更内容

- 新增三层 TS Token 源（`frontend/src/design-system/tokens/**`）并由 `frontend/scripts/generate-design-tokens.mjs` 生成 `tokens.generated.css`。
- `frontend/src/index.css` 顶部引入生成 CSS 与 `utilities.css`。
- 将 89 个旧变量声明改写为对 canonical token 的别名（`--ds-*` / `--p-*`），覆盖：
  - 表面/边框/文本/品牌/状态/阴影/侧栏（主题与 Dark 块均统一指向语义 Token，由生成 CSS 按主题/Dark 解析）；
  - 圆角与标准间距阶梯（`--space-xs/sm/md/lg/xl/2xl/3xl/3xl-plus` → `--p-space-1/2/3/4/6/8/12/16`）；
  - 字体族/字号、Motion、Z-index；
  - `--shell-*` 组件变量 → `--ds-shell-*` / `--ds-table-*` / `--ds-form-*`。
- Base 组件 CSS（ChartBox/SensitiveText/GraphStage/Operational/TimeRangeFilter/PasswordInput）中 221 处 `var(...)` 引用迁移到 canonical token；ChartBox TS 读取的 CSS 变量名同步迁移；DateTimeMeta 增加 tabular-nums 类；新增 `IdentifierText`（见 P1-06）。

## 2. 计算值一致性验证（零视觉漂移）

- 方法：用 Playwright 在 Base 前端（`/login`）设置 `data-pantheon-theme`（indigo/emerald/violet/slate）× `data-color-mode`（light/dark）× `data-pantheon-density`（standard/compact）共 16 组，读取迁移前/迁移后 166 个旧变量的 computed value（经声明行解析确认，不含 CSS 类名后缀伪变量 `--active`）。
- 结果：**16 组 × 166 变量 = 2,656 次比较，差异 0**。
- 机器可读证据：`legacy-token-migration.json`（含别名映射与剩余旧变量清单）。
- 迁移前/后 Login 页面 4 主题 × Light/Dark 共 8 张截图：SHA256 全部一致（见 `visual-regression-report.md`）。

## 3. 剩余旧变量与删除评估

- 迁移后旧变量清单共 166 个：89 个已别名到 canonical，77 个保留为兼容旧变量（多为不规则细调间距、旧 Arco 主色梯度 `--primary-*`/`--pantheon-primary-*`、容器/图形/侧栏细项、旧字号/行高/阴影未映射项）。
- 未删除仍被引用的旧变量（P1-05 第 6 步要求）；`check:design-tokens` 报告当前仍有 131 个旧变量在 token 源之外被引用（1,567 次，主要为 `index.css` 规则与系统/业务页面），其中大量位于 `src/index.css` 自身规则与 `core/layout/index.css`；按计划在 P2/P7 页面迁移完成后逐步减少并最终移除。
- 特别说明：`.app-table-shell--density-compact { --shell-table-cell-padding-y: 6px; }` 与 `--density-comfortable { 12px }` 属于 AppTable 组件级密度覆盖，已保留原值（未被别名覆盖）。

## 4. 命令与报告

- `npm run tokens:check`：通过。
- `npm run check:design-tokens`：报告模式完成，0 Token 完整性错误（详见 `token-usage-report.txt`）。
- `npm run check:contrast`：通过（详见 `contrast-report.txt`）。
