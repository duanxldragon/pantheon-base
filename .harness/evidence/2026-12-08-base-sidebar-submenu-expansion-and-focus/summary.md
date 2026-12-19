# Summary: 2026-12-08-base-sidebar-submenu-expansion-and-focus

## Outcome

Diagnosed the cross-repo boundary between `pantheon-base` (`platform` layer shared sidebar) and `pantheon-ops` (`business/*` routable `type: 'C'` parent items `业务域` and `服务目录`), and fixed all shared sidebar submenu expansion, keyboard activation, direct-landing auto-expand & single-focus highlight, single authorized visible child fallback, zero-visible-child presentation, and duplicate leaf history push defects at their root in `pantheon-base` per the `Base-first` inheritance contract (`consumerSyncStatus: deferred-pending-foundation-release`).

## Root-Cause Attribution (Base Platform vs Ops Business Menu Config)

1. **`pantheon-ops` Menu Config (`业务域` `/business/business-scope`, `服务目录` `/business/service-catalog`)**: Valid routable `type: 'C'` parent menu items with child `type: 'C'` items (e.g. `环境管理`, `应用管理`/`服务管理`/`实例管理`). Zero business menu schema violations.
2. **`pantheon-ops` Locked Snapshot (`pantheon-base-v0.20.0`)**: `LayoutSideMenu.tsx` rendered `<Menu key="expanded-${menuOpenKeys.join(',')}" defaultOpenKeys={menuOpenKeys}>`. Clicking a routable parent navigated to its own route where `menuTrail = [parent]` -> `menuOpenKeys = trail.slice(0, -1) = []`, changing `<Menu key>` and remounting the entire sidebar closed.
3. **`pantheon-base` HEAD (`v0.21.0` candidate)**: `LayoutSideMenu.tsx` moved to controlled `openKeys`, but 4 platform defects remained:
   - `menuOpenKeys` excluded terminal routable submenus (`menuTrail.slice(0, -1)`), breaking direct-landing auto-expand and parent highlight (`selectedKeys` did not visibly style `.arco-menu-inline-header`).
   - Nested `<button>` inside `Menu.SubMenu` title bubbled `keydown(Enter)` to Arco's `.arco-menu-inline-header` AND fired `<button>` `click`, double-toggling `closed -> open -> closed` on keyboard `Enter`; `Space` and `ArrowRight`/`ArrowLeft` were unhandled.
   - Leaf `<button onClick={handleLeafNavigation}>` + `<Menu onClickMenuItem>` invoked `navigate()` twice per leaf click, pushing duplicate browser history entries.
   - `useLayoutMenu` checked plan `isPathEntitled` instead of full `isPathAccessible` (`plan + pagePermission`), and failed to drop empty `type: 'M'` directories with `children: []`.

## Key Changes (`pantheon-base`)

- **`frontend/src/core/layout/useLayoutMenu.tsx`**:
  - Included terminal routable parent submenus in `menuOpenKeys` when `item.children?.length > 0` so direct landing on `/business/business-scope` (or `/business/business-scope/:id` via `activeMenu`) or `/business/service-catalog` auto-expands the group.
  - Added `.app-shell__submenu--self-selected` on `<Menu.SubMenu>` and `aria-current="page"` on the active `<button>` so routable parents highlight cleanly when active without duplicating focus when a child route is active.
  - Added `stopEnterKeyPropagation` on inner `<button>` to eliminate `Enter` double-toggle snap-shut, and removed duplicate `onClick={handleLeafNavigation}` on leaf `<button>` so each leaf click pushes at most 1 history entry.
  - Added `isPathAccessible` (`plan + pagePermission`) support: falls back to the first accessible visible child when a parent's own route is unauthorized/unroutable (single authorized visible child behavior), degrades authorized 0-child routable `C` parents to clean leaves without a chevron, and drops empty `type: 'M'` directories and unauthorized 0-child groups.
- **`frontend/src/core/layout/LayoutSideMenu.tsx` & `AppLayout.tsx` & `index.css`**:
  - Added `handleMenuKeyDown` supporting `Space` activation on `.arco-menu-inline-header` / `.arco-menu-item` and `ArrowRight` (expand without navigating) / `ArrowLeft` (collapse without navigating).
  - Wired memoized `isPathAccessible` in `AppLayout.tsx` and guarded `handleMenuNavigation` against pushing duplicate history entries on the current pathname without search params.
  - Styled `.app-shell__submenu--self-selected > .arco-menu-inline-header` with Pantheon semantic tokens (`--brand-primary-muted`, `--brand-primary`).
- **`frontend/tests/unit/core/layout/useLayoutMenu.test.tsx`**:
  - Expanded unit test coverage to 8 tests covering mouse/keyboard expansion, child & routable-parent direct landing, single authorized visible child fallback, 0-visible-child leaf degradation vs directory hiding, and single history callback on leaf click.

## Verification & Residual Gap

- `pantheon-base/frontend`: `npm run type-check`, `npm run lint`, `npx vitest run tests/unit/core/layout/useLayoutMenu.test.tsx` (8/8 PASS), `npm run build` (all 15 prebuild contracts + Vite build PASS, including `check:shell-visual-contract`, `check:ui-contract` across 287 files, and `check:contrast` 56/56 AA pairs).
- `pantheon-base` root: `check-method-consumption`, `npm run check:ui-quality-gate` (0 findings), `npm run check:structure` (0 findings across 4,852 files), `npm run check:task-packet`, `npm run check:harness-encoding` (0 findings across 3,674 files).
- Real Chromium Playwright verification (`1440×900` light/dark & `390×844` mobile): all 5 behavioral checks `PASS` (`singleHistoryPushOnLeafClick`, `childDirectLandingExpandAndHighlight`, `singleAuthorizedVisibleChild`, `zeroVisibleChildrenPresentation`, `mouseAndKeyboardExpansion`), 0px overflow, `consoleErrors=[]`, 4 screenshots + `sidebar-browser-receipt.json` saved.
- **Explicit Cross-Repo Sync Gap**: Per `Base-first` rule (`docs/WORKSPACE_INHERITANCE.md`), `pantheon-ops` remains locked to `pantheon-base-v0.20.0` (`0` shared drift) and will consume this fix automatically when `pantheon-base-v0.21.0` Foundation Release is published and upgraded via `fetch:base-release` + `rebuild:from-base`.

## Closeout (2026-12-19)

- Disposition: `completed`.
- Basis: 共享侧栏展开、键盘/焦点与可见子项修复已实现并通过独立评审及 Chromium 证据，随 pantheon-base-v0.21.1 发布，pantheon-ops 通过 PR #256（c8bea15c）消费并回归；最终验收随 2026-12-19 维护者收口指令完成。
- Evidence: historical implementation, verification and review artifacts above remain preserved; this closeout updates task lifecycle disposition only.
