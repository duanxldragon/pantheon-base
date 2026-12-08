# Summary: 2026-12-08-base-compact-shell-and-ui-contracts

## Outcome
Delivered the `pantheon-base-v0.21.0` compact platform shell, single-line `GovernanceSummaryBar`, WCAG AA 4-theme × light/dark contrast tokens, Vite chunk splitting, post-login prefetch throttling, and tree-shaken `<ChartBox />` graph/tree extensions while keeping `auth/login` untouched (`0` diff).

## Key Changes
- **Platform shell & navigation (`frontend/src/core/layout/*`)**:
  - Unified `.app-shell__brand` and `.app-shell__header` at `52px` on `var(--panel-bg-solid)` without inner tinted boxes; narrowed `.app-shell__sider` to `224px` (`64px` collapsed) with `100dvh` sticky layout, independent `.app-shell__menu-scroll`, and single active-leaf highlight.
  - Converted right top-bar controls to Ghost borderless triggers (eliminating 5 dark-mode white borders), compacted `.app-shell__tabs` to `36px`, fixed horizontal `ArrowLeft`/`ArrowRight` roving focus in both layout modes, and unnested tab close buttons from `[role="tab"]`.
- **Single-line `GovernanceSummaryBar` & system workspace flattening (`frontend/src/components/governance/*`, `frontend/src/modules/*`)**:
  - Replaced `96~160px` card-wrapped `GovernanceSummaryBar` + `eyebrow` with a `36~38px` borderless single-line workspace header (`<h1 className="governance-summary-bar__title">` + inline `tabular-nums` metric pills + secondary drawer toggle), bringing primary table workspace top offset to `223px` on `1440×900`.
  - Flattened stacked cards on `PermissionList`/`PermissionWorkbenchTab`, `SettingOverviewPage`/`SettingGroupPage`, `DictItemTab`, `SecurityCenter`, `GovernanceCleanupBar`, and `Dashboard`.
- **Tokens, contrast, bundle splitting & prefetch throttling**:
  - Added `--brand-on-primary` and `--font-mono`, tuned light `emerald` (`#007f56`) and dark `violet`/`slate` tokens, and wired 56-pair `check:contrast` into `prebuild`.
  - Added `echartsRuntime.ts` with `GraphChart`/`TreeChart` + `<ChartBox onNodeClick />` support, split `platform-builder` (`246 kB`) and `codemirror-vendor` (`365.8 kB`) chunks (root entry `index-*.js` `7.43 kB`), throttled post-login idle warmup (`includeData: false`), and added `no-transition-all` / `no-undefined-legacy-token` to `check:ui-contract`.

## Verification
- Frontend: `npm run lint` (0 warnings), `npm run type-check`, `npm run build` (all 15 `prebuild` contracts + Vite production build), `npm run test:unit` (40 files / 264 tests pass), `npm run audit:i18n-locales` (5 locales × 3,101 keys pass).
- Rendered Chromium verification (`1440×900` light/dark & `390×844` mobile): `brandHeight=52`, `headerHeight=52`, `tabsHeight=37`, `governanceHeight=38`, `tableTopOffsetPx=223`, `horizontalOverflow=false`, `consoleErrors=[]`.
