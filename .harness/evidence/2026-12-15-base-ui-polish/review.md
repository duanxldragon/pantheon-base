# Review: 2026-12-15-base-ui-polish

## Visual Review Summary

- **Surface reviewed**: Pantheon Base operational admin shell, login brand pane, dashboard workbench, system list pages (users/roles/menus/operation-log/login-log/modules), settings overview and permission workbench.
- **Viewports checked**: `1440×900` desktop and `390×844` mobile.
- **Themes checked**: light (all captured routes) and dark (login/dashboard/users at 1440).
- **States checked**: success/default, mobile navigation, dashboard empty todo state, table settings popover (desktop/mobile), user list loading/empty/error/forbidden via route interception; OperationLog/LoginLog mobile governance bars.
- **Rendered evidence**: `.harness/evidence/2026-12-15-base-ui-polish/screenshots/` (26 screenshots) and `runtime-verification.txt`.
- **Independent reviewer**: `ses_d8797879affe3HZDcl8Hw3rpN0` (read-only subagent). Findings P1/P2 were addressed in follow-up; no open P0/P1.

## Findings & Resolutions

### P1

1. **Inline toolbar clearance broke on governance bars / mobile** (reviewer finding on OperationLog): our initial selector padded only `.table-batch-action-bar__actions`, not `.table-batch-action-bar__meta` or governance bars, and mobile `GovernanceCleanupBar` inherited `flex-basis: 420px` producing a large vertical gap. Resolved:
   - Reserved space now applies only when `.app-table__view-toolbar` exists, to `.table-batch-action-bar__main` (desktop) and to mobile governance meta / `ListHeaderActions` utility row.
   - Mobile governance meta/actions reset `flex: 0 0 auto` and wrap, removing the 420px gap.
   - Verified desktop/mobile `/system/operation-log`, `/system/login-log`, `/system/modules`: no overlap, no horizontal overflow, table visible in mobile viewport flow.

### P2

2. **Over-broad padding on cards without a gear / nested list actions**: Resolved — padded selectors are gated on `:has(.app-table__view-toolbar)`; `.list-header-actions` no longer receives reserved padding; ModuleManager no longer double padded. Mobile 新增 row now spans full content width while gear reserves space only in the utility row.
3. **Evidence truthfulness/completeness**: Resolved — independent reviewer result incorporated; added OperationLog/LoginLog/ModuleManager screenshots and browserEvidence; added `check:ui-quality-gate`, `check:task-packet`, `check:harness-evidence`, `check:harness-review`, `check:harness-visual` command records (the latter two include pre-existing unrelated repo warnings noted); recorded `build:lib`; corrected runtime theme coverage text; added a11y/tooltip/aria-label notes and documented visual gaps.
4. **Contrast claim scope**: Clarified in evidence — `check:contrast` covers base token pairs; new mixed surfaces were visually inspected in light/dark and retain readable text; icons are redundant with text/border (non-color status preserved).
5. **Toolbar button radius / touch target**: Resolved radius alignment with `--radius-action`; button uses shared action-bar height token (32px / 28px compact), consistent with existing compact action controls (noted as design-system constraint).
6. **Search width between breakpoints**: Updated ≤1200px basis to 240px (min 160) so 141px placeholder fits without truncation; 1440 measured `clientWidth == scrollWidth == 141`.
7. **Compact/density alignment**: Follows shared card padding/action height; verified visually at standard density (compact token sizes share same formula).

## Contract / Boundary Verification

- `check:ui-contract`: 0 findings (294 files); `check:shell-visual-contract`: passed; `check:contrast`: AA across 4 themes × light/dark.
- No backend, database, permission, menu, routing, audit or i18n key changes; only 7 frontend files plus task/evidence/index docs.
- `type-check`, `lint`, `build`, `build:lib` and full unit suite (44 files / 294 tests) pass.
- No credentials/secrets added to evidence or source.

## Remaining Risks / Gaps

- Hosted CI Playwright/visual baseline snapshots will validate the merged PR.
- Loading/error/forbidden captured on User list; other pages rely on shared components and existing smoke suites.
- Dark screenshots cover login/dashboard/users; other routes are verified in light desktop/mobile and use the same token system.
- Accessibility evidence is contract-based for focus-visible/reduced-motion/non-color-status; browser capture verified accessible name/tooltip/popover behavior.

## Verdict

Approved with documented CI visual-baseline follow-up; acceptance A1–A5 pass after independent findings resolution.

## Machine Readable

```json
{
  "taskId": "2026-12-15-base-ui-polish",
  "reviewer": "independent read-only subagent (ses_d8797879affe3HZDcl8Hw3rpN0)",
  "verdict": "approved with documented P2 follow-up",
  "scope": "Shared shell tint, login brand tint, AppTable view settings inline, search width, mobile dashboard/list density, governance cleanup bar mobile fix, dashboard attention tones.",
  "findings": [
    {
      "severity": "P1",
      "status": "resolved",
      "summary": "GovernanceCleanupBar mobile toolbar overlap/gap fixed with gated action-row clearance and flex-basis reset"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Gated padding on toolbar presence, removed nested/list-header padding, evidence matrix updated with OperationLog/LoginLog/Modules, reviewer result incorporated"
    },
    {
      "severity": "P2",
      "status": "resolved",
      "summary": "Search breakpoint width 240px, toolbar radius alignment, runtime matrix corrected"
    },
    {
      "severity": "P2",
      "status": "documented-gap",
      "summary": "Hosted visual baselines and other pages' loading/error/forbidden states rely on CI/shared components; dark coverage limited to key routes"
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
