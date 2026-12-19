# Summary: 2026-12-15-base-ui-polish

## Change Summary

Applied a restrained visual polish pass to the shared `pantheon-base` shell, table view toolbar and dashboard according to the accepted `impeccable` review. No API, permission, menu, route, audit, i18n key or backend behavior changed; no release/version files touched.

## Key Changes

- **Shell surface hierarchy / brand anchor**
  - `frontend/src/core/layout/index.css`: `.app-shell__sider` restores a subtle 6% brand tint using existing `--panel-bg-solid`, `--brand-primary`, `--panel-border` tokens (works in light and dark), restoring surface hierarchy while keeping compact shell geometry.
  - `frontend/src/modules/auth/login/components/Login.css`: login brand pane uses a subtle 4% brand tint and tinted divider so the split login page has clearer brand identity without decorative gradients.
- **Table view settings integrated into list action bar**
  - `frontend/src/components/data-display/AppTable.tsx`: table settings control is now an icon-only button with existing Tooltip and `aria-label` (accessible name preserved, no extra text row).
  - `frontend/src/index.css`: compact 32px/28px icon sizing aligned with action bar height.
  - `frontend/src/assets/list-page.css`: list table cards use relative positioning; when card body directly owns `TableBatchActionBar` or `system-list__work-actions`, the view toolbar is absolutely placed in the top-right action row. Space reservation is gated on the presence of `.app-table__view-toolbar` and targets the actual action row/meta (including governance cleanup bars), eliminating the orphan "表格视图" row on user/role/menu/operation-log pages without padding cards that have no gear; mobile `GovernanceCleanupBar` columns reset inherited `flex-basis: 420px` to remove huge blank vertical gaps.
- **Header search width**
  - `frontend/src/core/layout/index.css`: search trigger expands to 280px (max 300px; 216px basis at ≤1200px), full Chinese placeholder and `Ctrl K` fit without ellipsis at 1440.
- **Mobile density**
  - `frontend/src/modules/platform/Dashboard.tsx` / `Dashboard.css`: dashboard KPI columns use `xs={12}` so mobile shows a 2×2 grid; mobile card padding tightened and card height aligned.
  - `frontend/src/assets/list-page.css`: mobile `ListHeaderActions` renders secondary actions (导出/下载模板/导入) as equal-width single-row buttons; 新增 remains a full-width primary row. Menu view switcher row also reserves space for the gear icon.
- **Dashboard attention semantics**
  - `frontend/src/modules/platform/Dashboard.tsx`: zero-value security-event and org-task cards use `neutral` tone instead of success-green; success rate remains green, failed-login remains neutral/danger when non-zero.
  - `frontend/src/modules/platform/Dashboard.css`: focus card icons use neutral surface by default and tone-aligned semantic tokens (`danger`/`warning`/`success`).

## Checks Performed

- `npm run type-check`: passed
- `npm run lint`: passed
- `npm run build`: passed (all frontend prebuild contracts + Vite production build)
- `npm run build:lib`: passed (library + d.ts)
- `VITEST_MAX_WORKERS=4 npm run test:unit`: 44 files / 294 tests passed
- `npm run check:ui-contract`: 0 findings (294 files)
- `npm run check:shell-visual-contract`: passed
- `npm run check:contrast`: AA passed across 4 themes × light/dark
- Chromium Playwright rendered evidence: 1440×900 light/dark + 390×844 light; login/dashboard/users/menus/roles/setting/permission/operation-log/login-log/modules; user list loading/empty/error/forbidden; table view settings popover desktop/mobile; OperationLog/LoginLog mobile governance bars compact with no overlap; horizontal overflow false; consoleErrors=[]; search placeholder `clientWidth == scrollWidth == 141` (no truncation); mobile settings menu contained in viewport (`x=43, y=176, 320×668`).
- Screenshots archived under `.harness/evidence/2026-12-15-base-ui-polish/screenshots/`.

## Residual Risks / Gaps

- Existing visual baseline snapshots/CI Playwright suites run on the PR/main CI; this pass refreshed local rendered screenshots only and did not regenerate hosted snapshots.
- Loading/error/forbidden states were verified on the user list via route interception; other pages rely on shared `PageLoading`/`PageRequestError`/`PageEmpty` components and existing smoke suites.
- Full keyboard focus/zoom-200 states rely on existing UI contracts; screenshots cover default and dark/light rendering.

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: 共享壳层/列表/仪表盘视觉精修已通过独立评审（approved with documented P2 follow-up）与 26 张渲染证据，随 pantheon-base-v0.24.2 发布，pantheon-ops 通过 PR #270（1af44e6e）消费；最终验收随 2026-12-19 维护者收口指令完成。
- Evidence: historical implementation, verification and review artifacts above remain preserved; this closeout updates task lifecycle disposition only.
