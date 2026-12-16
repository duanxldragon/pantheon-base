# Frontend Directory Convergence & Design System Governance (Base PR-0/1/2)

Date: 2026-12-16
Repository: `pantheon-base`
Task: `2026-12-16-base-frontend-directory-governance`
Branch: `feat/frontend-directory-governance` (base main `cc1b1540`, v0.25.0)

## PR-0 Read-only Audit

- Added `docs/architecture/frontend-directory-governance/{current-structure,dependency-analysis,token-inventory,theme-loading,migration-mapping,risk-assessment,acceptance-baseline,token-legacy-inventory}.md`.
- Audited Base + Ops layout: 19 files under `frontend/src/design-system`, 3 theme runtime files under `core/theme`, shared components/layout patterns; located all old-path references in CSS entry, scripts, unit test, Foundation release manifest/structure contract and docs.
- Pre-migration baseline recorded in `acceptance-baseline.md`: tokens:check PASS; `check:design-tokens` report mode had 0 integrity errors with legacy debt (133 legacy token names / 1572 uses, 2 CSS files / 11 `#hex` hits, 1 module file / 1 hit, 10 non-standard spacing literals); contrast PASS with documented status advisories; `check:ui-contract` 0 findings over 336 files; structure/docs/UI-quality gates green at v0.25.0.

## PR-1 Directory Convergence

- Moved `frontend/src/design-system/tokens/**` → `frontend/src/core/theme/tokens/**`, `utilities.css` → `core/theme/utilities.css`, `index.ts` → `core/theme/index.ts`; deleted `frontend/src/design-system` and `tests/unit/design-system`.
- Split the token barrel to satisfy the structure contract: `core/theme/tokens/index.ts` re-exports `./tokenSource.ts`; `tokenSource.ts` is byte-identical to the old `tokens/index.ts`.
- Updated `core/theme/tokens/semantic/brands.ts` relative type import, `frontend/src/index.css` imports (`./core/theme/tokens/tokens.generated.css`, `./core/theme/utilities.css`), `generate-design-tokens.mjs`, `check-design-tokens.mjs`, `check-contrast.mjs`, `.prettierignore`, token unit test (`tests/unit/core/theme/tokens.test.ts`), Foundation release manifest/ownership (`frontend/src/core`, plus new shared ownership for `frontend/config/design-token-baseline.json` and `frontend/scripts/check-frontend-architecture.mjs`), structure contract whitelist and Foundation release test fixtures.
- Regenerated `tokens.generated.css`; equality check proved generated CSS is identical to v0.25.0 after updating only the source-path comment, `utilities.css` is byte-identical, `tokenSource.ts` is identical to old `tokens/index.ts`, and `core/theme/index.ts` is unchanged from old `design-system/index.ts`. Token values/theme runtime/public component APIs are unchanged except the authorized `frontend/src/components/graph/graph-stage.css` canonical variable rename `--graph-stage-height`/`--graph-node-width` → `--ds-graph-stage-height`/`--ds-graph-node-width` (same computed defaults; explains legacy baseline delta 133/1572 → 131/1570).
- Post-review SonarCloud new-code duplication failure (moved `semantic/light.ts` and `semantic/dark.ts` had identical structural token layout counted as 7.9% duplication) was resolved by extracting the shared section layout to `semantic/semanticMode.ts`; token names, order and values are unchanged and `tokens:check` proves generated CSS remains byte-identical.

## PR-2 Governance Gates & Docs

- `check-design-tokens.mjs` now enforces Token Definition / Theme Coverage / Semantic Mapping / Duplicate Token / generated CSS integrity as hard integrity errors, and strict usage ratchet backed by `frontend/config/design-token-baseline.json` (schema v2 stores per-token total + per-file counts; expiry 2027-03-31 enforced through end-of-day UTC; `--write-baseline` supports explicit `--expires-at YYYY-MM-DD`). `check:design-tokens` runs `--strict` and is wired into frontend `prebuild` (CI `Quality Gates → Frontend Contract` runs `npm run build`, so new violations block PR merges).
- Strict and integrity failures emit `file:line [violation-type] content — Fix: recommendation` for token integrity, legacy token refs, undefined CSS vars, hardcoded CSS/module colors (`#hex` + numeric `rgb()/rgba()/hsl()/hsla()` literals) and non-standard spacing (count-based ratchet so repeated identical declarations cannot bypass). Negative probe tests confirmed both new token violations and module global `--ds-*` declarations fail with exit 1 and actionable location output.
- Added `frontend/scripts/check-frontend-architecture.mjs` (`check:frontend-architecture`): verifies canonical `core/theme` files, absence of legacy `src/design-system` directory and active references across source/scripts/tests/config/root package config, Core/Shared Components must not import `modules/business/**` (sanctioned Ops overlay seam `core/router/businessOverlayComponentRegistry.ts` allowed), only `src/core/theme/**` may declare canonical `--ds-*` / `--p-*` tokens, no duplicate/relocated `tokens.generated.css`, and `index.css` imports tokens before utilities before other CSS. Wired into `prebuild`.
- `check-contrast.mjs` now composites translucent status soft backgrounds over panel surfaces and checks 15 pairs × 4 brands × Light/Dark (alpha-aware). Hard AA pairs remain green; 36 advisory warnings are explicitly documented as pre-existing exception in `docs/architecture/ui-accessibility.md` with policy (no color redesign inside migration PR; fix by 2027-03-31 via accessibility semantic mapping).
- Added architecture/governance docs under `docs/architecture/` (`frontend-architecture`, `frontend-directory-structure`, `design-token-governance`, `theme-governance`, `shared-component-governance`, `page-pattern-governance`, `ui-accessibility`, `ui-regression-testing`), full legacy token mapping inventory (`token-legacy-inventory.md`: 76 direct aliases, 16 fine-tuned spacing, 17 Graph aliases, 7 container aliases, 11 Arco bridge tokens, 2 component-local Status vars, 1 font alias, 1 inline `--z-popover`), and explicit AI UI rules in `AGENTS.md`/`CLAUDE.md`.
- Release preparation: `VERSION=0.26.0`, CHANGELOG v0.26.0 entry, `docs/release-notes/RELEASE_NOTES_v0.26.0.md`, release-note indexes, README/docs index pre-publication wording and Foundation Release Cut notes (`notes/{release-notes,upgrade-notes,consumer-impact}.md`).

## Verification Results

- `frontend npm run tokens:check`: PASS (post-refactor generated CSS still in sync/byte-identical)
- `frontend npm run check:design-tokens` (strict ratchet): PASS
- `frontend npm run check:frontend-architecture`: PASS — 672 files checked, 305 TS/TSX modules scanned
- `frontend npm run check:contrast`: PASS — 4 themes × Light/Dark, hard AA pairs green, 36 documented advisory warnings
- `frontend npm run check:ui-contract`: PASS — 0 findings / 337 files
- `frontend npm run check:shell-visual-contract`: PASS
- `frontend npm run type-check` / `lint`: PASS
- `frontend npm run build` (includes full prebuild gates): PASS — exit 0
- `frontend npx vitest run tests/unit/core/theme/tokens.test.ts`: PASS — 1 file / 6 tests
- `npm run test:foundation-release`: PASS — 126 pass / 3 skipped (Windows leaf-symlink capability) / 0 fail (after adding the new shared paths to manifest/ownership fixtures)
- `npm run check:structure`: PASS — 0 findings across 5221 tracked files
- `npm run check:docs-frontmatter`: PASS — 561 docs checked
- `npm run check:ui-tokens`: PASS (exit 0, advisory warnings)
- `npm run check:harness-encoding` / `check:harness-inventory` / `check:harness-docs` / `check:checker-wiring`: PASS (encoding 0 findings across 3895 files; inventory/docs links 0 findings; checker-wiring 32/31/1/0)
- Negative gate probes: injected temp CSS/TS/CSS files produced exit 1 with `src/...:line [type] ... — Fix:` for hardcoded `#hex`/`rgb()` color literals, legacy token, non-standard spacing and global `--ds-*` declaration; temporarily appending a third identical `margin-bottom: -1px;` to `src/index.css` failed with `non-standard-spacing` even though the same content existed twice in baseline; architecture seam probe allowed `core/router/businessOverlayComponentRegistry.ts` and blocked another Core→business import; all temp files cleaned up and gates returned to PASS.
- Rendered visual evidence (`.harness/evidence/2026-12-16-base-frontend-directory-governance/visual/`):
  - 32 fresh Playwright Chromium screenshots + `manifest.json`: login page 4 brand themes × Light/Dark (1440×900); design-system layout fixture Light/Dark × 1440/1280/768/390; modal/drawer Light/Dark × 1440/390; workbench Light/Dark × 1440/1280/768/390. All 32 records: resolved theme/mode matched request, `overflowX = 0`, 0 page errors, 0 non-network console errors.
  - 16 operational fixture screenshots (light/dark desktop/mobile) for dashboard partial-failure isolation/retry and condition editor/step-themed states from existing `operational-dashboard.spec.ts` and `operational-editor.spec.ts`; those Playwright specs passed 4/4 tests; fixture files are listed in `visual/fixtures/manifest.json`.
  - Existing `theme-baseline.spec.ts` snapshot suite failed 4/4 with ~3% pixel diff because its committed snapshots are stale from 2026-09-24 while login copy/layout changed in 2026-10-26 commit `c1b1d702` (pre-existing repository drift, unrelated to this migration). Snapshots were not blindly updated; fresh captures are used as rendered evidence.
- Stale visual baseline note and contrast exception are recorded as explicit gaps below, not claimed as green.

## Boundary & Known Follow-ups

- No token values, theme provider/runtime behavior, layout system, public component APIs, module pages, backend, API, permission, menu, audit or i18n resources changed.
- Ops migration intentionally deferred until Base v0.26.0 stable release publication.
- Legacy token/hardcoded/spacing debt remains recorded in `frontend/config/design-token-baseline.json` (schema v2, expires 2027-03-31; current baseline 131 legacy names / 1570 refs, 3 CSS files / 27 hardcoded-color hits, 1 module hit, 10 spacing entries) and must be burned down incrementally with `--write-baseline --expires-at YYYY-MM-DD` review after each batch.
- Existing Base Core→`modules/system|auth|platform|lowcode` assembly coupling (router/layout/bootstrap) is preserved as inherited exception; gate blocks new Core→`modules/business/**` imports except the sanctioned Ops overlay registry seam.
- Light/Dark status contrast advisory exception (36 warnings: Light status `success 2.78:1`, `warning 2.57:1` on panel; Light soft-bg status texts 2.29–3.16:1; Dark soft-bg `success 4.44:1`, `error 3.68:1`, `info 3.91:1`) requires accessibility semantic color mapping by 2027-03-31; not changed here to keep directory migration visually neutral.
- Historical docs (`CHANGELOG.md`, `docs/release-notes/RELEASE_NOTES_v0.25.0.md`, PR-0 audit docs) retain old path strings as historical facts; active source/scripts/config/active docs point to `core/theme`.
- Release publication completed: governance PR #576 merged as `0845e088589d51a555055302480b9f8f1e220be8`; Release Gate `49838823273` and Full Smoke `49838823339` succeeded; annotated tag `pantheon-base-v0.26.0` (object `821bc6f09afcac8b5fadcaebf3d75dbc9ea6e044`) and Foundation Release Cut `49843636146` published four checksum-valid assets; SonarCloud main QG `OK` / unresolved `0`.
- Ops consumption completed in task `2026-12-17-ops-v0260-foundation-and-design-contract` (PR #278 merged as `a0e6dceb4cb572a322909ce6950963f3b50b5e87`): official `fetch:base-release` lock to v0.26.0, shared core/theme sync, legacy `frontend/src/design-system` removal, 12 business files / 450 legacy token replacements, Ops shared design contract gate/tests/CI/overlay/docs, clean overlay rebuild and independent re-review; final cross-repo reports under `docs/reports/frontend-directory-governance/`.
