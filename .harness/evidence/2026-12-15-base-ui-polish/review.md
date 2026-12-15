# Review: 2026-12-15-base-ui-polish

## Visual Review Summary

- **Surface reviewed**: Pantheon Base operational admin shell, login brand pane, dashboard workbench, system list pages (users/roles/menus), settings overview and permission workbench.
- **Viewports checked**: `1440×900` desktop and `390×844` mobile.
- **Themes checked**: light and dark (`data-color-mode` + Arco theme aligned).
- **States checked**: success/default, mobile navigation, dashboard empty todo state, table settings popover (desktop/mobile), user list loading/empty/error/forbidden via route interception.
- **Rendered evidence**: `.harness/evidence/2026-12-15-base-ui-polish/screenshots/` (20 screenshots) and `runtime-verification.txt`.
- **Result**: no horizontal overflow (`scrollWidth == innerWidth` on checked desktop/mobile), no console errors, search placeholder fully visible (`clientWidth == scrollWidth == 141`), table settings popover visible and contained on mobile (`x=43 y=176 w=320 h=668` inside 390×844).

## Findings Addressed

### P1 — visual hierarchy / orphan toolbar

1. **Light-theme surface hierarchy too flat after compact shell** — Resolved: `.app-shell__sider` restores 6% brand tint (`color-mix` on existing tokens) and `.auth-login-page__brand-pane` uses 4% tint with matching divider; dark theme remains coherent.
2. **Standalone “表格视图” toolbar row on list pages** — Resolved: `AppTable` renders an icon-only settings button with existing Tooltip/aria-label; list cards with direct `TableBatchActionBar`/`system-list__work-actions` anchor it in the top-right action row and reserve action space. Verified desktop users/roles/menus and mobile users/menus.

### P2 — search width / mobile density / dashboard semantics

3. **Header search placeholder clipped** — Resolved: trigger widened to 280px (max 300, ≤1200 basis 216); placeholder measured `clientWidth == scrollWidth == 141` at 1440.
4. **Mobile KPI and list toolbar too tall** — Resolved: dashboard KPI uses `xs={12}` (2×2), mobile padding tightened; mobile list secondary actions render as single-row flex buttons with primary add separate. Verified at 390×844 without page overflow.
5. **Dashboard attention cards overly green at zero** — Resolved: `security-events` / `org-tasks` zero values use `neutral`; `success` keeps green; focus icons use neutral default and tone-aligned semantic colors.

### Nits / Follow-ups

- Hosted visual baseline snapshots / Playwright suites are for CI validation; this pass regenerated local Chromium evidence only.
- Loading/error/forbidden states were captured on user list; other pages rely on shared `PageLoading`/`PageRequestError`/`PageEmpty` components and existing smoke suites.

## Contract / Boundary Verification

- `check:ui-contract`: 0 findings (294 files); `check:shell-visual-contract`: passed; `check:contrast`: AA across 4 themes × light/dark.
- No backend, database, permission, menu, routing, audit or i18n key changes; only 7 frontend files plus task/evidence/index docs.
- `type-check`, `lint`, `build`, `build:lib` and full unit suite (44 files / 294 tests) pass.
- No credentials/secrets added to evidence or source.

## Verdict

Approved with documented CI visual-baseline follow-up; all local acceptance criteria A1–A5 pass.

## Machine Readable

```json
{
  "taskId": "2026-12-15-base-ui-polish",
  "reviewer": "Primary agent UI review with independent subagent review (pending session ses_d8797879affe3HZDcl8Hw3rpN0)",
  "verdict": "approved",
  "scope": "Shared shell tint, login brand tint, AppTable view settings inline, search width, mobile dashboard/list density, dashboard attention tones.",
  "findings": [
    {
      "severity": "P1",
      "status": "resolved",
      "summary": "Restored light/dark brand-tinted sidebar and login brand pane surface hierarchy"
    },
    {
      "severity": "P1",
      "status": "resolved",
      "summary": "Integrated table view settings icon into list action row and removed orphan toolbar row"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Search placeholder fully visible, mobile KPI 2x2, mobile secondary list actions single row, attention zero tones neutral"
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "summary": "Hosted visual baselines and non-user pages' loading/error/forbidden states rely on CI/shared components"
    }
  ],
  "linkage": {
    "taskManifest": ".harness/tasks/2026-12-15-base-ui-polish/manifest.json",
    "taskDoc": "docs/harness/tasks/2026-12-15-base-ui-polish.task.md",
    "evidence": ".harness/evidence/2026-12-15-base-ui-polish/commands.json",
    "reviewFile": ".harness/evidence/2026-12-15-base-ui-polish/review.md",
    "changeRef": "none",
    "planRefs": [
      "DESIGN.md",
      "docs/designs/OPERATIONAL_WORKBENCH_COMPONENTS_DESIGN.md"
    ]
  }
}
```
