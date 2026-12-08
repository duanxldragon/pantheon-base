---
title: Compact platform shell, single-line governance bar, WCAG AA contrast, and ChartBox graph extensions
doc_type: Acceptance
layer: platform
status: Archived
updated_at: 2026-12-08
linked_contracts:
  - docs/contracts/PLATFORM_CONTRACT.md
  - docs/designs/FOUNDATION_RELEASE_MODEL.md
  - docs/designs/THEME_TOKENS_REFERENCE.md
  - docs/designs/DARK_MODE_DESIGN.md
---

# Task Packet: 2026-12-08-base-compact-shell-and-ui-contracts

## Goal

Reclaim above-the-fold operational workspace height across `platform` and `system/*` by unifying the brand/top-bar/tabs shell rhythm and compacting `GovernanceSummaryBar` into a single-line header, enforce WCAG AA contrast across all 4 themes × light/dark, split heavy Vite chunks, throttle post-login API prefetch bursts, and extend `<ChartBox />` for downstream `pantheon-ops` v0.21.0 consumption while keeping `auth/login` untouched.

## Primary Layer

platform

## Workspace Context

- Target Repository: `pantheon-base`
- Repository Role: `foundation-source`
- Upstream Dependencies: `pantheon-harness`
- Downstream Consumers: `pantheon-ops`
- Sync Expectation: `required`
- Release Requirement: `foundation-release`

## Dependency Layers

- `platform`
- `system/auth`
- `system/iam`
- `system/org`
- `system/config`

## Harness Profile

- Template: admin-platform
- Overlay: pantheon-base
- Quality Profile: ui-runtime
- Portable Failure Class: architecture-drift
- Owner Layer: consumer-repository
- Coverage Dimensions:
  - behaviour
  - maintainability
  - architecture-fitness
  - runtime-quality

## Contract Anchors

- `AGENTS.md`
- `DESIGN.md`
- `docs/contracts/PLATFORM_CONTRACT.md`
- `docs/designs/THEME_TOKENS_REFERENCE.md`
- `docs/designs/DARK_MODE_DESIGN.md`
- `docs/designs/FOUNDATION_RELEASE_MODEL.md`

## Scope

### In

- **Shell, left navigation & top toolbar (`platform`)**: flush `52px` neutral `.app-shell__brand` and `.app-shell__header`, `224px`/`64px` sider with independent `.app-shell__menu-scroll` and single leaf visual focus, Ghost borderless right toolbar actions without dark-mode white borders, `36px` `.app-shell__tabs` with horizontal `ArrowLeft`/`ArrowRight` roving focus and unnested close `<button>`, and optional `VITE_DEFAULT_SITE_NAME` build fallback.
- **Single-line `GovernanceSummaryBar` & stacked page flattening (`platform` + `system/*`)**: `36~38px` borderless workspace header (`<h1>` + inline `tabular-nums` metric pills + secondary drawer button) without `eyebrow`; flattened `PermissionList`/`PermissionWorkbenchTab`, `SettingOverviewPage`/`SettingGroupPage`, `DictItemTab`, `SecurityCenter`, `GovernanceCleanupBar`, `Dashboard`, and lowcode templates/generators.
- **Tokens, WCAG AA contrast, bundle splitting & prefetch throttling**: `--brand-on-primary` and `--font-mono`, light `emerald` `#007f56` and dark `violet`/`slate` tuning with 56-pair `check:contrast` wired into `prebuild`, tree-shaken `echartsRuntime.ts` + `<ChartBox />` `GraphChart`/`TreeChart`/`onNodeClick`, `platform-builder` & `codemirror-vendor` chunking, `includeData: false` on post-login idle warmup, and `no-transition-all` / `no-undefined-legacy-token` in `check:ui-contract`.
- **Official Foundation Release `pantheon-base-v0.21.0`**: publish immutable release assets for `pantheon-ops` consumption.

### Out

- Login page (`frontend/src/modules/auth/login/*`) visual or layout changes (0 diff enforced).
- Business-domain (`business/*`) pages and APIs (owned by `pantheon-ops`).

## Expected Files

### Create

- `frontend/src/components/data-display/echartsRuntime.ts`
- `docs/harness/tasks/2026-12-08-base-compact-shell-and-ui-contracts.task.md`
- `.harness/tasks/2026-12-08-base-compact-shell-and-ui-contracts/manifest.json`
- `.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/summary.md`
- `.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/review.md`
- `.harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/commands.json`

### Modify

- `VERSION`
- `CHANGELOG.md`
- `frontend/package.json`
- `frontend/vite.config.ts`
- `frontend/src/index.css`
- `frontend/src/assets/list-page.css`
- `frontend/src/core/layout/AppLayout.tsx`
- `frontend/src/core/layout/LayoutSideMenu.tsx`
- `frontend/src/core/layout/LayoutOpenedTabs.tsx`
- `frontend/src/core/layout/index.css`
- `frontend/src/components/governance/GovernanceSummaryBar.tsx`
- `frontend/src/components/data-display/ChartBox.tsx`
- `frontend/scripts/check-contrast.mjs`
- `frontend/scripts/check-ui-contract.mjs`

### Do Not Touch

- `frontend/src/modules/auth/login/*`
- Published historical release tags and database migrations.

## Implementation Notes

- Preserve all Playwright smoke and shell-visual-contract selectors while reclaiming ~182px of vertical above-the-fold space (`tableTopOffsetPx: 223` on `1440×900`).
- Keep `echartsRuntime.ts` dynamically imported so initial `index-*.js` entry bundle remains `~7.4 kB`.

## Verification Plan

### Backend

- Existing backend Go packages unchanged; hosted CI `Backend Tests` (`go test -race ./...` against MySQL 8.0 & Redis) verifies zero regressions.

### Frontend

- `npm run --prefix frontend lint && npm run --prefix frontend type-check && npm run --prefix frontend build && npm run --prefix frontend test:unit && npm run --prefix frontend audit:i18n-locales`

### Browser / Smoke

- Playwright Chromium `1440×900` light/dark and `390×844` mobile rendered shell verification + hosted `Smoke Sanity`, `PR Smoke Modules`, and `Full Smoke`.

### Runtime Evidence

- Rendered metrics (`brandHeight: 52`, `headerHeight: 52`, `tabsHeight: 37`, `governanceHeight: 38`, `tableTopOffsetPx: 223`, `horizontalOverflow: false`, `consoleErrors: []`) and bundle chunk inventory.

## Linkage

- Task ID: 2026-12-08-base-compact-shell-and-ui-contracts
- Task Manifest: .harness/tasks/2026-12-08-base-compact-shell-and-ui-contracts/manifest.json
- OpenSpec Change: none
- Superpowers Plan: none
- Plan References: none
- Evidence Directory: .harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/
- Review File: .harness/evidence/2026-12-08-base-compact-shell-and-ui-contracts/review.md

## Evidence Required

- Command summary, rendered shell geometry metrics, light/dark/mobile screenshots, contrast & UI contract check receipts, and Foundation Release `pantheon-base-v0.21.0` asset checksums.

## Human Gates

- Maintainer scope & release confirmation received (`pantheon-base-v0.21.0` publication + downstream `pantheon-ops` upgrade).

## Sync expectation

- Required `base -> ops` sync via official Foundation release `pantheon-base-v0.21.0`.

## Foundation Release Handoff

- Shared change owner: `pantheon-base`
- Foundation release required: `yes`
- Consumer sync status: `in-progress`
- Downstream validation command: `npm run fetch:base-release -- --release pantheon-base-v0.21.0 && npm run rebuild:from-base -- --target .tmp/clean-base-overlay && npm run check:business-foundation && npm run check:shared-drift`
- Release/lock stop point: immutable Foundation tag `pantheon-base-v0.21.0` and `pantheon-ops` consumer lock update

## Completion Checklist

- [x] Layer and boundary declared
- [x] Contract anchors read
- [x] Verification run or exception recorded
- [x] Evidence saved or summarized
- [x] Review completed
