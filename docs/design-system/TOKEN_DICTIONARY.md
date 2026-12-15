---

title: Pantheon Design Token Dictionary (1.0 / Phase 1)
doc_type: Design
layer: platform
status: Active
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
updated_at: 2026-12-15
phase: Phase 1 (P1-01 ~ P1-08)
---

# Pantheon Design Token Dictionary

## 1. 权威源与架构

- **唯一权威源（工程侧）**：`frontend/src/design-system/tokens/**/*.ts`（TypeScript，三层结构）。
- **生成产物**：`frontend/src/design-system/tokens/tokens.generated.css`（`npm run tokens:generate`；`npm run tokens:check` 校验同步）。禁止手改生成文件。
- **引入方式**：`frontend/src/index.css` 顶部 `@import './design-system/tokens/tokens.generated.css'` 与 `@import './design-system/utilities.css'`。
- **三层结构**：
  1. **Primitive**：原始色阶/间距/圆角/字体/阴影/动效/Z-index，命名前缀 `--p-*`，**业务页面禁止直接使用**。
  2. **Semantic**：语义颜色/阴影，命名前缀 `--ds-*`，Light/Dark 完整映射；品牌主题只覆盖 brand 所属语义（`action.*`、`surface.canvas`、`sidebar.*`），**不覆盖 status**。
  3. **Component**：Shell/Table/Form/Dialog+Drawer/Graph/Log 等组件尺寸，命名 `--ds-<category>-<property>`，支持 `data-pantheon-density='compact'` 覆盖。
- **兼容层**：`frontend/src/index.css` 中旧变量（`--panel-*`、`--brand-*`、`--shell-*` 等）保留为**冻结兼容别名**，其中 89 个变量已映射到 `--ds-*` / `--p-*`（见 `evidence/phase1/legacy-token-migration.json`），其余待 P2/P7 逐步迁移；未引用的旧变量不在此阶段删除。新代码禁止新增对旧变量的引用。

目录：

```text
frontend/src/design-system/
├── index.ts
├── utilities.css
└── tokens/
    ├── index.ts
    ├── tokens.generated.css
    ├── primitive/{color,spacing,radius,typography,elevation,motion}.ts
    ├── semantic/{light,dark,brands}.ts
    └── component/{shell,table,form,dialog,graph,log}.ts
```

## 2. Primitive Tokens（`--p-*`）

### 2.1 Color

- **Neutral**：`white #ffffff`、`black #000000`
- **Gray**：`50 #f7f8fa`、`100 #f2f3f5`、`200 #e5e6eb`、`300 #c9cdd4`、`350 #a9b2c0`、`400 #86909c`、`450 #727d8f`、`500 #4e5969`、`600 #3c4350`、`700 #2e3340`、`800 #1f2329`、`900 #0f141c`
- **Blue**：`100 #e8f3ff`、`200 #bedaff`、`300 #94bfff`、`400 #6aa1ff`、`500 #4080ff`、`600 #165dff`、`700 #0e42d2`、`800 #072ca6`、`900 #031a79`
- **Green**：`50 #e8ffea`、`100 #aff0b5`、`500 #00b42a`、`600 #009a29`
- **Orange**：`50 #fff7e8`、`100 #ffe4ba`、`500 #ff7d00`、`600 #d25f00`
- **Red**：`50 #ffece8`、`100 #fdcdc5`、`500 #f53f3f`、`600 #cb2634`
- **Info**：`500 #3491fa`
- **Night（暗色/侧栏用）**：`100 #e5e8ee`、`200 #c9cdd4`、`300 #a9b2c0`、`400 #727d8f`、`500 #5c6675`、`600 #26313f`、`650 #1b2530`、`700 #1a212c`、`725 #171e28`、`750 #162033`、`775 #12161f`、`800 #0f141c`、`850 #0b1018`、`875 #10161e`、`900 #1d2940`
- **Emerald（品牌）**：`25 #1fc78f`、`35 #143126`、`45 #1a3d32`、`100 #e8fff8`、`200 #adf5e0`、`300 #71e8c8`、`400 #40d6b1`、`500 #19bf97`、`600 #007f56`、`700 #006c4a`、`800 #00583e`、`900 #004230`、`950 #002925`
- **Violet（品牌）**：`25 #a378f4`、`35 #22193b`、`45 #2c2350`、`100 #f7edff`、`200 #e5c6ff`、`300 #d19eff`、`400 #ba77ff`、`500 #9752f7`、`600 #722ed1`、`700 #551da6`、`800 #3b107a`、`900 #25064d`、`950 #14002e`
- **Slate（品牌）**：`25 #8796ae`、`35 #182235`、`45 #243148`、`100 #f1f5f9`、`200 #e2e8f0`、`300 #cbd5e1`、`400 #94a3b8`、`500 #64748b`、`600 #334155`、`700 #1e293b`、`800 #0f172a`、`900 #080f1d`、`950 #020617`

CSS 命名：`--p-color-<palette>-<step>`（如 `--p-color-gray-50`），标量 `--p-color-white` / `--p-color-black`。

### 2.2 Spacing（`--p-space-*`）

| Token | 值 | Token | 值 |
|---|---:|---|---:|
| `--p-space-0` | 0px | `--p-space-6` | 24px |
| `--p-space-1` | 4px | `--p-space-8` | 32px |
| `--p-space-2` | 8px | `--p-space-10` | 40px |
| `--p-space-3` | 12px | `--p-space-12` | 48px |
| `--p-space-4` | 16px | `--p-space-16` | 64px |

特殊细调尺寸（旧 `--space-2xs` 等 2/3/6/9/10/11/13/14/18/20/22/26/28/34/36/56/84/88px）：在 `primitive/spacing.ts` 的 `legacyFineTunedSpacing` 中标记为 **deprecated 组件兼容尺寸**，不属于基础阶梯，不再新增此类基础间距。

### 2.3 Radius（`--p-radius-*`）

`none 0px`、`sm 4px`、`md 6px`、`lg 8px`、`xl 12px`、`full 999px`。

### 2.4 Typography（`--p-font-*` / `--p-line-height-*`）

| 类型 | Font Size | Line Height | CSS Utility |
|---|---|---|---|
| Display | 24px | 32px | `.ds-text-display` |
| Page Title | 20px | 28px | `.ds-text-page-title` |
| Section Title | 16px | 24px | `.ds-text-section-title` |
| Body | 14px | 22px | `.ds-text-body` |
| Small | 13px | 20px | `.ds-text-small` |
| Caption | 12px | 18px | `.ds-text-caption` |
| Code/Data | 13px | 20px | `.ds-text-code` / `.ds-text-data` |

- 字体族：`--p-font-family-sans` = `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif`；`--p-font-family-mono` = `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`。
- 字重：`--p-font-weight-regular: 400`、`medium: 500`、`semibold: 600`、`bold: 700`。
- 数据规范（P1-06）：
  - 数量/时间/金额/IP/端口使用 `.ds-tabular-nums` / `.ds-text-data`（`font-variant-numeric: tabular-nums`）；`DateTimeMeta` 已应用。
  - UUID/资源 ID/版本号使用 `.ds-id` / `.ds-mono`；长 ID 使用 `IdentifierText`（Mono + 截断 + Tooltip + Copy）。
  - 表格数字列使用 `.ds-table-numeric`（右对齐 + tabular-nums）。

### 2.5 Elevation / Motion / Z-index

- Elevation：`--p-elevation-none`、`sm`（`0 1px 2px rgba(15,23,42,0.04), 0 8px 18px rgba(15,23,42,0.03)`）、`md`（`0 12px 28px rgba(15,23,42,0.055)`）、`lg`（`0 18px 42px rgba(15,23,42,0.14)`）；Dark 语义阴影见 §3。
- Motion：`--p-motion-duration-fast: 120ms`、`base: 200ms`、`slow: 320ms`；`--p-motion-ease-standard: cubic-bezier(0.4,0,0.2,1)`、`emphasized: cubic-bezier(0.2,0,0,1)`。
- Z-index：`--p-z-base: 1`、`sticky: 100`、`dropdown: 1000`、`overlay: 1200`、`modal: 1300`、`notification: 1400`。

## 3. Semantic Tokens（`--ds-*`）Light / Dark 对照

*(值中的 `var(--p-...)` 在运行时解析为对应 Primitive；下表的 Light/Dark 值来自生成 CSS 与 `evidence/phase1/brand-theme-tokens.json` 的计算结果。)*

| Semantic path | CSS Variable | Light（默认 indigo） | Dark（默认 indigo） |
|---|---|---|---|
| `surface.canvas` | `--ds-surface-canvas` | `var(--p-color-gray-50)` → `#f7f8fa` | `var(--p-color-night-800)` → `#0f141c` |
| `surface.base` | `--ds-surface-base` | `#ffffff` | `#171e28` |
| `surface.subtle` | `--ds-surface-subtle` | `#f7f8fa` | `#1b2530` |
| `surface.elevated` | `--ds-surface-elevated` | `#ffffff` | `#26313f` |
| `surface.overlay` | `--ds-surface-overlay` | `#ffffff` | `#171e28` |
| `surface.inverse` | `--ds-surface-inverse` | `#162033` | `#f7f8fa` |
| `surface.control` | `--ds-surface-control` | `#ffffff` | `#10161e` |
| `text.primary` | `--ds-text-primary` | `#1f2329` | `#e5e8ee` |
| `text.secondary` | `--ds-text-secondary` | `#4e5969` | `#a9b2c0` |
| `text.tertiary` | `--ds-text-tertiary` | `#86909c` | `#727d8f` |
| `text.disabled` | `--ds-text-disabled` | `#c9cdd4` | `#5c6675` |
| `text.inverse` | `--ds-text-inverse` | `#ffffff` | `#0f141c` |
| `text.link` | `--ds-text-link` | `var(--ds-action-primary)` | `var(--ds-action-primary)` |
| `border.default` | `--ds-border-default` | `rgba(229,230,235,0.82)` | `rgba(255,255,255,0.1)` |
| `border.strong` | `--ds-border-strong` | `rgba(209,213,219,0.78)` | `rgba(255,255,255,0.18)` |
| `border.focus` | `--ds-border-focus` | `var(--ds-action-primary)` | `var(--ds-action-primary)` |
| `border.disabled` | `--ds-border-disabled` | `#e5e6eb` | `rgba(255,255,255,0.06)` |
| `action.primary` | `--ds-action-primary` | 按品牌覆盖（indigo `#165dff`） | 按品牌覆盖（indigo `#5b88ff`） |
| `action.primary-hover` | `--ds-action-primary-hover` | indigo `#4080ff` | indigo `#7aa0ff` |
| `action.primary-active` | `--ds-action-primary-active` | indigo `#0e42d2` | indigo `#4775eb` |
| `action.primary-soft` | `--ds-action-primary-soft` | indigo `rgba(22,93,255,0.12)` | indigo `rgba(91,136,255,0.22)` |
| `action.primary-muted` | `--ds-action-primary-muted` | indigo `rgba(22,93,255,0.08)` | indigo `rgba(91,136,255,0.14)` |
| `action.on-primary` | `--ds-action-on-primary` | `#ffffff` | `#0b1018` |
| `action.danger` | `--ds-action-danger` | `#f53f3f` | `#f53f3f` |
| `status.success` | `--ds-status-success` | `#00b42a` | `#00b42a` |
| `status.warning` | `--ds-status-warning` | `#ff7d00` | `#ff7d00` |
| `status.error` | `--ds-status-error` | `#f53f3f` | `#f53f3f` |
| `status.info` | `--ds-status-info` | `#3491fa` | `#3491fa` |
| `status.neutral` | `--ds-status-neutral` | `#86909c` | `#727d8f` |
| `status.*-soft` | `--ds-status-*-soft` | 0.12 alpha 对应色 | 0.20 alpha 对应色 |
| `sidebar.bg` / `sidebar.elevated` | `--ds-sidebar-bg` / `-elevated` | 按品牌覆盖（indigo `#162033` / `#1d2940`） | `#12161f` / `#1a212c` |
| `elevation.low/medium/high` | `--ds-elevation-*` | primitive sm/md/lg | 暗色阴影（见 `semantic/dark.ts`） |

### 3.1 品牌主题覆盖（与状态语义分离）

| 品牌 | Light action.primary | Dark action.primary | 覆盖范围 |
|---|---|---|---|
| indigo | `#165dff` | `#5b88ff` | `action.*`、`surface.canvas`、`sidebar.*`（Light）；Dark 仅 `action.*` |
| emerald | `#007f56` | `#1fc78f` | 同上 |
| violet | `#722ed1` | `#a378f4` | 同上 |
| slate | `#334155` | `#8796ae` | 同上 |

- 所有品牌 × Light/Dark 的 `status` 语义值完全一致（`statusBrandInvariant`：light=true、dark=true，见 `evidence/phase1/brand-theme-tokens.json`）。
- 对比度验证：`npm run check:contrast` 覆盖 4 品牌 × Light/Dark 共 8 组、11 对语义配色。其中 6 项 hard AA 门禁全部通过；5 项 soft advisory 中 Light 的 `status success / panel`（2.78:1）与 `status warning / panel`（2.57:1）低于 3.0 阈值记为 warn（既有语义色保持风格，未改动），其余 soft 项与 Dark 全部 PASS（报告见 `evidence/phase1/contrast-report.txt`）。

## 4. Component Tokens（`--ds-<component>-*`）

### 4.1 Shell（`component/shell.ts`）

| Token | Standard | Compact |
|---|---|---|
| `--ds-shell-sidebar-width` | 224px | — |
| `--ds-shell-sidebar-collapsed-width` | 64px | — |
| `--ds-shell-header-height` | 52px | — |
| `--ds-shell-brand-height` | 52px | — |
| `--ds-shell-page-gap` | 16px | 12px |
| `--ds-shell-page-header-gap` | 12px | 10px |
| `--ds-shell-panel-body-padding` | 18px | 14px |
| `--ds-shell-panel-head-min-height` | 56px | 52px |
| `--ds-shell-page-split-gap` | 16px | 12px |
| `--ds-shell-page-main-gap` | 16px | 12px |
| `--ds-shell-page-side-gap` | 12px | 10px |
| `--ds-shell-action-bar-gap` | 8px 12px | 6px 10px |
| `--ds-shell-action-bar-min-height` | 32px | 28px |
| `--ds-shell-list-actions-gap` | 8px 12px | 6px 10px |
| `--ds-shell-governance-select-width` | 200px | — |

### 4.2 Table（`component/table.ts`）

| Token | Standard | Compact |
|---|---|---|
| `--ds-table-row-height` | 40px | — |
| `--ds-table-header-height` | 44px | — |
| `--ds-table-cell-padding-x` | 14px | 12px |
| `--ds-table-cell-padding-y` | 10px | 8px |
| `--ds-table-header-gap` | 8px 12px | 6px 10px |
| `--ds-table-action-min-height` | 32px | 28px |
| `--ds-table-card-padding` | 12px 14px 6px | 10px 12px 2px |
| `--ds-table-pagination-padding` | 12px 14px 2px | 8px 12px 0 |

注：`AppTable` 自身的密度变体（`.app-table-shell--density-compact/comfortable`）仍保留 6px/12px 行内边距覆盖。

### 4.3 Form（`component/form.ts`）

| Token | Standard | Compact |
|---|---|---|
| `--ds-form-control-height` | 32px | 30px |
| `--ds-form-filter-control-height` | 34px | 32px |
| `--ds-form-control-radius` | `var(--p-radius-md)` | — |
| `--ds-form-action-radius` | `var(--p-radius-sm)` | — |
| `--ds-form-filter-body-padding` | 14px 16px 6px | 12px 14px 4px |
| `--ds-form-filter-form-item-margin-bottom` | 12px | 10px |
| `--ds-form-filter-label-padding-bottom` | 4px | 2px |
| `--ds-form-label-line-height` | 22px | — |
| `--ds-form-item-gap` | 16px | — |

### 4.4 Dialog / Drawer（`component/dialog.ts`）

| Size | Dialog (`--ds-dialog-width-*`) | Drawer (`--ds-drawer-width-*`) |
|---|---|---|
| sm | 560px | 560px |
| md | 640px | 720px |
| lg | 760px | 860px |
| xl | 920px | 1000px |
| detail | 880px | 960px |

### 4.5 Graph（`component/graph.ts`）与 Log（`component/log.ts`）

- Graph：`--ds-graph-node-width: 240px`、`--ds-graph-node-height: 96px`、`--ds-graph-stage-height: 34rem`、`--ds-graph-stage-min-height: 24rem`、`--ds-graph-node-radius: var(--p-radius-lg)`、`--ds-graph-toolbar-height: 36px`。
- Log：`--ds-log-row-height: 28px`、`--ds-log-row-padding-y: 4px`、`--ds-log-row-padding-x: 8px`、`--ds-log-max-height: 420px`、`--ds-log-font-size: var(--p-font-size-code)`、`--ds-log-line-height: 20px`、`--ds-log-toolbar-height: 36px`。

## 5. 迁移与使用规则（P1-05 / P1-07）

1. 新组件/新样式只允许使用 `--ds-*`（Semantic/Component）与 `.ds-*` 工具类；禁止直接使用 `--p-*` 色值。
2. 旧变量由 `index.css` 兼容层继续解析：89 个旧变量已映射到 `--ds-*` / `--p-*`（如 `--panel-border → --ds-border-default`、`--space-md → --p-space-3`），计算值与迁移前 16 组（4 主题 × Light/Dark × Standard/Compact）完全一致（166 个旧变量 × 16 组 = 2,656 次比较，0 差异）。
3. 剩余 77 个旧变量（不规则细调间距、非核心容器/图形/Arco 桥接等）仍保留为兼容别名，待 P2/P7 按引用逐步迁移；已无引用的旧变量在确认后删除。
4. 自动化检查：
   - `npm run tokens:generate` / `npm run tokens:check`：Token 源与生成 CSS 同步校验。
   - `npm run check:design-tokens`：默认报告模式（Token 完整性错误始终失败；严格模式 `--strict` 将 Usage 发现升级为失败）。当前报告见 `evidence/phase1/token-usage-report.txt`：0 完整性错误、3 个未声明变量（`--z-popover` 历史遗留、`--graph-stage-height`、`--graph-node-width` 组件可覆写变量）、组件 CSS 已迁移至 canonical，其余旧引用集中在页面/布局 CSS 与 `index.css`。
   - `npm run check:contrast`：读取生成 CSS 并解析 `var()`，覆盖语义配色对比度。
